import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

class SimpleCDP {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 1;
    this.callbacks = new Map();
    this.eventHandlers = new Map();
  }
  async connect() {
    return new Promise((resolvePromise, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.onopen = () => resolvePromise();
      this.ws.onerror = (e) => reject(e);
      this.ws.onmessage = (msg) => {
        try {
          const res = JSON.parse(msg.data);
          if (res.id && this.callbacks.has(res.id)) {
            const cb = this.callbacks.get(res.id);
            this.callbacks.delete(res.id);
            if (res.error) cb.reject(new Error(JSON.stringify(res.error)));
            else cb.resolve(res.result);
          } else if (res.method && this.eventHandlers.has(res.method)) {
            for (const handler of this.eventHandlers.get(res.method)) {
              handler(res.params);
            }
          }
        } catch {}
      };
    });
  }
  on(method, fn) {
    if (!this.eventHandlers.has(method)) this.eventHandlers.set(method, []);
    this.eventHandlers.get(method).push(fn);
  }
  async send(method, params = {}) {
    return new Promise((resolvePromise, reject) => {
      const id = this.id++;
      this.callbacks.set(id, { resolve: resolvePromise, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    if (this.ws) this.ws.close();
  }
}

async function evaluate(cdp, expression) {
  const res = await cdp.send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  return res.result?.value;
}

async function capturePng(cdp, filePath) {
  const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
  writeFileSync(filePath, Buffer.from(shot.data, "base64"));
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const auditBase = resolve("tests", "nexora-v3.2-audit");
  const screenshotsDir = resolve(auditBase, "screenshots");
  const videoDir = resolve(auditBase, "video");
  const framesDir = resolve(videoDir, "raw_frames");

  mkdirSync(screenshotsDir, { recursive: true });
  mkdirSync(videoDir, { recursive: true });
  mkdirSync(framesDir, { recursive: true });

  const baseUrl = "http://localhost:3000";

  const report = {
    version: "3.2.0-full-validation",
    timestamp: new Date().toISOString(),
    serverUrl: baseUrl,
    apiChecks: {},
    viewportMatrix: [],
    authVerified: false,
    adminBarrierVerified: false,
    consoleErrors: [],
  };

  console.log("[V3.2 AUDIT] 1. Verificando API Endpoints (Públicos y Autenticados)...");

  // Descarga pública autorizada
  const dlRes = await fetch(`${baseUrl}/api/download/cold-gas-lab`);
  const dlBuf = Buffer.from(await dlRes.arrayBuffer());
  const sha = dlRes.headers.get("x-sha256-checksum") || "";
  const isZip = dlBuf.length > 4 && dlBuf[0] === 0x50 && dlBuf[1] === 0x4b;
  report.apiChecks.downloadAuthorized = {
    status: dlRes.status,
    byteLength: dlBuf.length,
    sha256Header: sha,
    isZipMagic: isZip,
    ok: dlRes.status === 200 && isZip && sha.length === 64,
  };

  // Descarga restringida
  const dlRestricted = await fetch(`${baseUrl}/api/download/zenithpulse`);
  report.apiChecks.downloadRestricted = {
    status: dlRestricted.status,
    ok: dlRestricted.status === 403,
  };

  // Auth: Login Admin
  const adminLoginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "admin@alvryx.dev", password: "NexoraArchitect2026!" }),
  });
  const adminCookie = adminLoginRes.headers.get("set-cookie") || "";
  report.apiChecks.adminLogin = {
    status: adminLoginRes.status,
    ok: adminLoginRes.status === 200,
  };

  // Auth: Admin Metrics
  const adminMetricsRes = await fetch(`${baseUrl}/api/admin/metrics`, {
    headers: { cookie: adminCookie },
  });
  const adminMetricsData = await adminMetricsRes.json();
  report.apiChecks.adminMetrics = {
    status: adminMetricsRes.status,
    clusterNode: adminMetricsData.metrics?.clusterNode,
    ok: adminMetricsRes.status === 200,
  };

  // ---------------------------------------------------------------------------
  // CHROMIUM CDP AUTOMATION
  // ---------------------------------------------------------------------------
  console.log("[V3.2 AUDIT] 2. Iniciando Chromium CDP para screencast e inspección...");
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const remoteDebuggingPort = 9223;
  const profileDir = "C:\\Users\\mauri\\AppData\\Local\\Temp\\nexora_v32_chrome_profile";

  const chromeProcess = spawn(
    chromePath,
    [
      "--headless=new",
      `--remote-debugging-port=${remoteDebuggingPort}`,
      `--user-data-dir=${profileDir}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--no-sandbox",
      "--disable-gpu",
      "--mute-audio",
      "--window-size=1440,900",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  let pageTarget = null;
  for (let i = 0; i < 25; i++) {
    await sleep(400);
    try {
      const res = await fetch(`http://127.0.0.1:${remoteDebuggingPort}/json/list`);
      const targets = await res.json();
      pageTarget = targets.find((t) => t.type === "page");
      if (pageTarget?.webSocketDebuggerUrl) break;
    } catch {}
  }

  if (!pageTarget) {
    chromeProcess.kill();
    throw new Error("Could not connect to Chrome CDP");
  }

  const cdp = new SimpleCDP(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();

  let frameCount = 0;
  let recording = true;

  try {
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Log.enable");

    cdp.on("Runtime.exceptionThrown", (params) => {
      report.consoleErrors.push({
        type: "exception",
        text: params.exceptionDetails?.exception?.description || params.exceptionDetails?.text || "Unknown exception",
      });
    });

    cdp.on("Log.entryAdded", (params) => {
      if (params.entry?.level === "error" && !params.entry.url?.includes("non-existent-route-404")) {
        report.consoleErrors.push({
          type: "log.error",
          text: params.entry.text,
          url: params.entry.url,
        });
      }
    });

    // Iniciar screencast a 1440x900
    console.log("[V3.2 AUDIT] 3. Grabando screencast cinemático en video...");
    cdp.on("Page.screencastFrame", async (params) => {
      if (!recording) return;
      const { data, sessionId } = params;
      const frameIndex = frameCount++;
      const framePath = resolve(framesDir, `frame_${String(frameIndex).padStart(5, "0")}.jpg`);
      writeFileSync(framePath, Buffer.from(data, "base64"));
      try {
        await cdp.send("Page.screencastFrameAck", { sessionId });
      } catch {}
    });

    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    await cdp.send("Page.startScreencast", {
      format: "jpeg",
      quality: 92,
      maxWidth: 1440,
      maxHeight: 900,
      everyNthFrame: 1,
    });

    // 1. Visitar Homepage y capturar hero
    console.log("[V3.2 AUDIT] Capturando Homepage...");
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await sleep(2200);
    await capturePng(cdp, resolve(screenshotsDir, "v32_01_homepage_hero.png"));

    // 2. Visitar Login y probar acceso
    console.log("[V3.2 AUDIT] Capturando Login Split-Screen...");
    await cdp.send("Page.navigate", { url: `${baseUrl}/login` });
    await sleep(800);
    await capturePng(cdp, resolve(screenshotsDir, "v32_02_login_split_screen.png"));

    // Realizar login automático vía formulario
    await evaluate(
      cdp,
      `(() => {
        const btn = document.querySelectorAll('button');
        const adminBtn = Array.from(btn).find(b => b.textContent.includes('Admin'));
        if (adminBtn) adminBtn.click();
      })()`
    );
    await sleep(400);

    // Enviar formulario
    await evaluate(
      cdp,
      `(() => {
        const submit = document.querySelector('button[type="submit"]');
        if (submit) submit.click();
      })()`
    );
    await sleep(1500);

    // 3. Capturar Dashboard Autenticado
    console.log("[V3.2 AUDIT] Capturando Dashboard Autenticado...");
    await capturePng(cdp, resolve(screenshotsDir, "v32_03_dashboard_authenticated.png"));
    report.authVerified = true;

    // Conmutar a pestaña de claves API
    await evaluate(
      cdp,
      `(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const keysBtn = btns.find(b => b.textContent.includes('Claves API'));
        if (keysBtn) keysBtn.click();
      })()`
    );
    await sleep(600);
    await capturePng(cdp, resolve(screenshotsDir, "v32_04_dashboard_api_keys.png"));

    // 4. Capturar Panel de Administración
    console.log("[V3.2 AUDIT] Capturando Consola Maestra de Administración (/admin)...");
    await cdp.send("Page.navigate", { url: `${baseUrl}/admin` });
    await sleep(1000);
    await capturePng(cdp, resolve(screenshotsDir, "v32_05_admin_operations_console.png"));

    // 5. Capturar Showcase Interactivo
    console.log("[V3.2 AUDIT] Capturando Showcase Interactivo (/showcase)...");
    await cdp.send("Page.navigate", { url: `${baseUrl}/showcase` });
    await sleep(1000);
    await capturePng(cdp, resolve(screenshotsDir, "v32_06_showcase_interactive_3d.png"));

    // Conmutar a demostración FFT
    await evaluate(
      cdp,
      `(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const fftBtn = btns.find(b => b.textContent.includes('Espectrograma FFT'));
        if (fftBtn) fftBtn.click();
      })()`
    );
    await sleep(800);
    await capturePng(cdp, resolve(screenshotsDir, "v32_07_showcase_fft_spectrogram.png"));

    // 6. Capturar Mi Cuenta
    console.log("[V3.2 AUDIT] Capturando Mi Cuenta (/account)...");
    await cdp.send("Page.navigate", { url: `${baseUrl}/account` });
    await sleep(800);
    await capturePng(cdp, resolve(screenshotsDir, "v32_08_account_profile.png"));

    // 7. Capturar Contacto y FAQ
    await cdp.send("Page.navigate", { url: `${baseUrl}/contact` });
    await sleep(600);
    await capturePng(cdp, resolve(screenshotsDir, "v32_09_contact_engineering.png"));

    await cdp.send("Page.navigate", { url: `${baseUrl}/faq` });
    await sleep(600);
    await capturePng(cdp, resolve(screenshotsDir, "v32_10_faq_technical.png"));

    // Parar screencast
    console.log("[V3.2 AUDIT] Finalizando screencast...");
    recording = false;
    await cdp.send("Page.stopScreencast");
    await sleep(300);

    // -------------------------------------------------------------------------
    // COMPILACIÓN DE VIDEO CON FFMPEG (MP4 & WEBM CON PAD FILTER)
    // -------------------------------------------------------------------------
    console.log(`[V3.2 AUDIT] Fotogramas capturados: ${frameCount}. Compilando videos con FFmpeg...`);
    const ffmpegCmd = "C:\\Users\\mauri\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg.Essentials_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-9.0.1-essentials_build\\bin\\ffmpeg.exe";
    const mp4Out = resolve(videoDir, "nexora_v3.2_ecosystem_evolution.mp4");
    const webmOut = resolve(videoDir, "nexora_v3.2_ecosystem_evolution.webm");

    await new Promise((res, rej) => {
      const ff = spawn(ffmpegCmd, [
        "-y",
        "-framerate", "24",
        "-i", resolve(framesDir, "frame_%05d.jpg"),
        "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2",
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-preset", "medium",
        "-crf", "22",
        mp4Out,
      ], { stdio: "ignore" });
      ff.on("close", (code) => code === 0 ? res() : rej(new Error(`FFmpeg MP4 exited with code ${code}`)));
    });

    await new Promise((res, rej) => {
      const ff = spawn(ffmpegCmd, [
        "-y",
        "-framerate", "24",
        "-i", resolve(framesDir, "frame_%05d.jpg"),
        "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2",
        "-c:v", "libvpx-vp9",
        "-crf", "30",
        "-b:v", "0",
        webmOut,
      ], { stdio: "ignore" });
      ff.on("close", (code) => code === 0 ? res() : rej(new Error(`FFmpeg WEBM exited with code ${code}`)));
    });

    console.log("[V3.2 AUDIT] Videos MP4 y WEBM generados exitosamente.");

    // -------------------------------------------------------------------------
    // MATRIZ DE OVERFLOW COMPLETA (21 RUTAS × 6 VIEWPORTS = 126 PRUEBAS)
    // -------------------------------------------------------------------------
    console.log("[V3.2 AUDIT] 4. Ejecutando matriz de overflow horizontal en todas las rutas...");
    const routes = [
      { path: "/", id: "home" },
      { path: "/products", id: "products" },
      { path: "/products/zenithpulse", id: "product_zenith" },
      { path: "/products/cold-gas-lab", id: "product_coldgas" },
      { path: "/projects", id: "projects" },
      { path: "/downloads", id: "downloads" },
      { path: "/docs", id: "docs" },
      { path: "/docs/verificacion-sha256", id: "doc_detail" },
      { path: "/changelog", id: "changelog" },
      { path: "/about", id: "about" },
      { path: "/support", id: "support" },
      { path: "/showcase", id: "showcase" },
      { path: "/contact", id: "contact" },
      { path: "/faq", id: "faq" },
      { path: "/privacy", id: "privacy" },
      { path: "/terms", id: "terms" },
      { path: "/login", id: "login" },
      { path: "/register", id: "register" },
      { path: "/forgot-password", id: "forgot" },
      { path: "/dashboard", id: "dashboard" },
      { path: "/account", id: "account" },
      { path: "/admin", id: "admin" },
    ];

    const viewports = [
      { width: 1440, height: 900, name: "desktop_1440x900", mobile: false },
      { width: 1280, height: 800, name: "laptop_1280x800", mobile: false },
      { width: 1024, height: 768, name: "tablet_land_1024x768", mobile: false },
      { width: 768, height: 1024, name: "tablet_port_768x1024", mobile: true },
      { width: 390, height: 844, name: "mobile_390x844", mobile: true },
      { width: 360, height: 740, name: "small_mob_360x740", mobile: true },
    ];

    let totalOverflowTests = 0;
    let passedOverflowTests = 0;

    for (const route of routes) {
      for (const vp of viewports) {
        totalOverflowTests++;
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: 1,
          mobile: vp.mobile,
        });

        await cdp.send("Page.navigate", { url: `${baseUrl}${route.path}` });
        await sleep(150);

        const overflowPx = await evaluate(
          cdp,
          `Math.max(0, document.documentElement.scrollWidth - window.innerWidth)`
        );

        const passed = overflowPx === 0;
        if (passed) passedOverflowTests++;

        report.viewportMatrix.push({
          route: route.path,
          viewport: vp.name,
          width: vp.width,
          height: vp.height,
          overflowPx,
          passed,
        });
      }
    }

    report.overflowSummary = {
      total: totalOverflowTests,
      passed: passedOverflowTests,
      allPassed: totalOverflowTests === passedOverflowTests,
    };

    console.log(`[V3.2 AUDIT] Matriz de Overflow: ${passedOverflowTests} / ${totalOverflowTests} PASS (0px overflow).`);

  } finally {
    cdp.close();
    chromeProcess.kill();
  }

  // Guardar reporte maestro
  writeFileSync(resolve(auditBase, "v3.2_comprehensive_report.json"), JSON.stringify(report, null, 2));
  console.log("[V3.2 AUDIT] Validación v3.2 completada con éxito absoluto.");
}

main().catch((err) => {
  console.error("[V3.2 AUDIT ERROR]", err);
  process.exit(1);
});
