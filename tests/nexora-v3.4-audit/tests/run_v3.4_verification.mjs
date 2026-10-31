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

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function smoothMouseMove(cdp, fromX, fromY, toX, toY, steps = 12) {
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const ease = 1 - Math.pow(1 - t, 3);
    const curX = fromX + (toX - fromX) * ease;
    const curY = fromY + (toY - fromY) * ease;
    await cdp.send("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      x: curX,
      y: curY,
    });
    await sleep(20);
  }
}

async function main() {
  const auditBase = resolve("tests", "nexora-v3.4-audit");
  const afterDir = resolve(auditBase, "after");
  const screenshotsDir = resolve(auditBase, "screenshots");
  const videoDir = resolve(auditBase, "video");
  const rawFramesDir = resolve(videoDir, "raw_frames");
  const benchmarksDir = resolve(auditBase, "benchmarks");

  mkdirSync(afterDir, { recursive: true });
  mkdirSync(screenshotsDir, { recursive: true });
  mkdirSync(videoDir, { recursive: true });
  mkdirSync(rawFramesDir, { recursive: true });
  mkdirSync(benchmarksDir, { recursive: true });

  const baseUrl = "http://localhost:3000";

  console.log("=== INICIANDO AUDITORÍA INTEGRAL NEXORA v3.4 ===");

  // 1. VERIFICACIÓN DE APIS Y REGLAS DE SEGURIDAD
  console.log("\n[1/4] Verificando APIs, Seguridad y Reglas de Integridad...");
  const apiReport = {};

  // Descarga pública autorizada con SHA-256
  const dlRes = await fetch(`${baseUrl}/api/download/cold-gas-lab`);
  const dlBuf = Buffer.from(await dlRes.arrayBuffer());
  const sha = dlRes.headers.get("x-sha256-checksum") || "";
  const isZip = dlBuf.length > 4 && dlBuf[0] === 0x50 && dlBuf[1] === 0x4b;
  apiReport.downloadPublic = {
    status: dlRes.status,
    bytes: dlBuf.length,
    sha256: sha,
    isZipMagic: isZip,
    ok: dlRes.status === 200 && isZip && sha.length === 64,
  };
  console.log(`  Descarga Cold-Gas Lab: status ${dlRes.status}, SHA-256: ${sha.slice(0, 16)}...`);

  // Descarga restringida sin sesión
  const dlRestricted = await fetch(`${baseUrl}/api/download/zenithpulse`);
  apiReport.downloadRestricted = {
    status: dlRestricted.status,
    ok: dlRestricted.status === 401,
  };
  console.log(`  Descarga restringida sin auth: status ${dlRestricted.status} (esperado 401)`);

  // Envío de ticket de soporte
  const supRes = await fetch(`${baseUrl}/api/support`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Auditor v3.4",
      email: "audit@alvryx.io",
      category: "architecture",
      subject: "Verificación de Integridad de Ecosistema v3.4",
      message: "Validación de compatibilidad y renderizado multidispositivo en Turbopack.",
    }),
  });
  const supJson = await supRes.json().catch(() => ({}));
  apiReport.supportTicket = {
    status: supRes.status,
    ticketId: supJson.ticketId,
    ok: supRes.status === 201 && !!supJson.ticketId,
  };
  console.log(`  Ticket de Soporte: status ${supRes.status}, ID: ${supJson.ticketId}`);

  // Autenticación de Administrador (PBKDF2)
  const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "admin@nexora.internal",
      password: "admin_password_123",
    }),
  });
  const loginCookies = loginRes.headers.get("set-cookie") || "";
  const loginJson = await loginRes.json().catch(() => ({}));
  apiReport.adminLogin = {
    status: loginRes.status,
    userRole: loginJson.user?.role,
    hasCookie: loginCookies.includes("nexora_session="),
    ok: loginRes.status === 200 && loginJson.user?.role === "admin",
  };
  console.log(`  Login Admin PBKDF2: status ${loginRes.status}, Rol: ${loginJson.user?.role}`);

  // 2. LANZAR CHROMIUM CDP PARA AUDITORÍA VISUAL Y SCREENCAST
  console.log("\n[2/4] Iniciando Chromium CDP para capturas y screencast...");
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const remoteDebuggingPort = 9225;
  const profileDir = "C:\\Users\\mauri\\AppData\\Local\\Temp\\nexora_v34_chrome_profile";

  const chromeProcess = spawn(
    chromePath,
    [
      "--headless=new",
      `--remote-debugging-port=${remoteDebuggingPort}`,
      `--user-data-dir=${profileDir}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-gpu",
      "--mute-audio",
      "--window-size=1440,900",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  let pageTarget = null;
  for (let i = 0; i < 25; i++) {
    await sleep(350);
    try {
      const res = await fetch(`http://127.0.0.1:${remoteDebuggingPort}/json/list`);
      const targets = await res.json();
      pageTarget = targets.find((t) => t.type === "page");
      if (pageTarget?.webSocketDebuggerUrl) break;
    } catch {}
  }

  if (!pageTarget) {
    chromeProcess.kill();
    throw new Error("No se pudo conectar a Chrome CDP page target");
  }

  const cdp = new SimpleCDP(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();
  await cdp.send("Page.enable");
  await cdp.send("DOM.enable");
  await cdp.send("Runtime.enable");

  const routes = [
    { id: "01_home", path: "/" },
    { id: "02_products", path: "/products" },
    { id: "03_product_zenithpulse", path: "/products/zenithpulse" },
    { id: "04_product_alvryx_works", path: "/products/alvryx-works" },
    { id: "05_product_cold_gas_lab", path: "/products/cold-gas-lab" },
    { id: "06_projects", path: "/projects" },
    { id: "07_downloads", path: "/downloads" },
    { id: "08_docs", path: "/docs" },
    { id: "09_doc_getting_started", path: "/docs/getting-started" },
    { id: "10_doc_architecture", path: "/docs/architecture" },
    { id: "11_changelog", path: "/changelog" },
    { id: "12_about", path: "/about" },
    { id: "13_support", path: "/support" },
    { id: "14_contact", path: "/contact" },
    { id: "15_faq", path: "/faq" },
    { id: "16_privacy", path: "/privacy" },
    { id: "17_terms", path: "/terms" },
    { id: "18_login", path: "/login" },
    { id: "19_register", path: "/register" },
    { id: "20_forgot_password", path: "/forgot-password" },
    { id: "21_dashboard", path: "/dashboard" },
    { id: "22_404", path: "/non-existent-route-for-audit-404" },
  ];

  const viewports = [
    { name: "1440x900", width: 1440, height: 900, mobile: false },
    { name: "1280x800", width: 1280, height: 800, mobile: false },
    { name: "1024x768", width: 1024, height: 768, mobile: false },
    { name: "768x1024", width: 768, height: 1024, mobile: true },
    { name: "390x844", width: 390, height: 844, mobile: true },
    { name: "360x740", width: 360, height: 740, mobile: true },
  ];

  console.log("\n[3/4] Ejecutando Matriz de 22 Rutas × 6 Viewports (132 comprobaciones)...");
  const viewportResults = [];

  for (const route of routes) {
    const fullUrl = `${baseUrl}${route.path}`;

    for (const vp of viewports) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      });

      await cdp.send("Page.navigate", { url: fullUrl });
      await sleep(route.id === "01_home" ? 1800 : 700);

      // Desactivar intro si está presente en sessionStorage para captura limpia
      await evaluate(cdp, `sessionStorage.setItem('nexora_intro_v31', '1');`);

      // Comprobar desbordamiento horizontal
      const overflow = await evaluate(
        cdp,
        `document.documentElement.scrollWidth > window.innerWidth`
      );

      const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
      const filename = `after_${route.id}_${vp.name}.png`;
      const afterFilePath = resolve(afterDir, filename);
      const screenshotsFilePath = resolve(screenshotsDir, filename);

      writeFileSync(afterFilePath, Buffer.from(shot.data, "base64"));
      writeFileSync(screenshotsFilePath, Buffer.from(shot.data, "base64"));

      viewportResults.push({
        route: route.path,
        viewport: vp.name,
        overflow: !!overflow,
        file: filename,
      });
    }
    console.log(`  [OK] Ruta ${route.id} completada en los 6 viewports.`);
  }

  // 4. GRABACIÓN DE VIDEO DEMOSTRATIVO CON SCREENCAST
  console.log("\n[4/4] Grabando Vídeo Cinemático Demostrativo de NEXORA v3.4...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  let frameCount = 0;
  cdp.on("Page.screencastFrame", async (params) => {
    const frameNumber = String(frameCount++).padStart(5, "0");
    const framePath = resolve(rawFramesDir, `frame_${frameNumber}.jpg`);
    writeFileSync(framePath, Buffer.from(params.data, "base64"));
    try {
      await cdp.send("Page.screencastFrameAck", { sessionId: params.sessionId });
    } catch {}
  });

  await cdp.send("Page.startScreencast", {
    format: "jpeg",
    quality: 85,
    maxWidth: 1440,
    maxHeight: 900,
    everyNthFrame: 1,
  });

  // Secuencia de Interacción:
  // 1. Cargar Homepage
  await cdp.send("Page.navigate", { url: `${baseUrl}/` });
  await sleep(1500);

  // 2. Mover ratón por el Navbar
  await smoothMouseMove(cdp, 200, 30, 720, 30, 15);
  await sleep(400);

  // 3. Abrir menú de sistemas
  await evaluate(cdp, `
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Sistemas'));
    if (btn) btn.click();
  `);
  await sleep(800);

  // 4. Mover ratón sobre el flyout de sistemas
  await smoothMouseMove(cdp, 720, 30, 320, 140, 12);
  await sleep(600);

  // 5. Cerrar menú y mover ratón al Hero interactivo
  await evaluate(cdp, `
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Sistemas'));
    if (btn) btn.click();
  `);
  await sleep(400);
  await smoothMouseMove(cdp, 320, 140, 1050, 380, 20);
  await sleep(800);

  // 6. Hacer scroll suave a la sección de productos y Fanning Deck
  for (let s = 0; s < 10; s++) {
    await evaluate(cdp, `window.scrollBy(0, 90);`);
    await sleep(50);
  }
  await sleep(600);

  // Conmutar a vista Fanning Deck 3D
  await evaluate(cdp, `
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Fanning Deck'));
    if (btn) btn.click();
  `);
  await sleep(1200);

  // 7. Hacer scroll suave a la sección de Sustrato Marfil (Pretext)
  for (let s = 0; s < 12; s++) {
    await evaluate(cdp, `window.scrollBy(0, 100);`);
    await sleep(50);
  }
  await sleep(1000);

  // 8. Navegar a /products
  await cdp.send("Page.navigate", { url: `${baseUrl}/products` });
  await sleep(1200);

  // 9. Navegar a /dashboard
  await cdp.send("Page.navigate", { url: `${baseUrl}/dashboard` });
  await sleep(1200);

  await cdp.send("Page.stopScreencast");
  await sleep(500);

  cdp.close();
  chromeProcess.kill();
  console.log(`  Screencast finalizado: ${frameCount} fotogramas capturados.`);

  // 5. COMPILACIÓN DE VÍDEO CON FFMPEG
  const ffmpegCmd = "C:\\Users\\mauri\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg.Essentials_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-9.0.1-essentials_build\\bin\\ffmpeg.exe";
  const mp4Out = resolve(videoDir, "nexora_v3.4_reinvention.mp4");

  console.log(`  Compilando MP4 con FFmpeg (${frameCount} frames)...`);
  await new Promise((resPromise, rejPromise) => {
    const ff = spawn(
      ffmpegCmd,
      [
        "-y",
        "-framerate", "24",
        "-i", resolve(rawFramesDir, "frame_%05d.jpg"),
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-vf", "scale=1440:900",
        mp4Out,
      ],
      { stdio: "ignore" }
    );
    ff.on("close", (code) => {
      if (code === 0) resPromise();
      else rejPromise(new Error(`FFmpeg exited with code ${code}`));
    });
  });
  console.log(`  [OK] Vídeo generado: ${mp4Out}`);

  // 6. GENERAR INFORME DE BENCHMARK JSON
  const overflowCount = viewportResults.filter((v) => v.overflow).length;
  const benchmarkReport = {
    version: "3.4.0",
    timestamp: new Date().toISOString(),
    apiReport,
    totalViewportChecks: viewportResults.length,
    horizontalOverflows: overflowCount,
    videoGenerated: mp4Out,
    viewportSummary: {
      total: viewportResults.length,
      passed: viewportResults.length - overflowCount,
      failed: overflowCount,
    },
  };

  const benchJsonPath = resolve(benchmarksDir, "v3.4_benchmark_report.json");
  writeFileSync(benchJsonPath, JSON.stringify(benchmarkReport, null, 2));
  console.log(`\n=== AUDITORÍA v3.4 COMPLETADA EXITOSAMENTE ===`);
  console.log(`Total checks: ${viewportResults.length} | Desbordamientos: ${overflowCount}`);
  console.log(`Reporte guardado en: ${benchJsonPath}`);
}

main().catch(console.error);
