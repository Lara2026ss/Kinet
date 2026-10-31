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

async function moveMouseSmooth(cdp, fromX, fromY, toX, toY, steps = 15, delayMs = 16) {
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    // Ease out cubic
    const ease = 1 - Math.pow(1 - t, 3);
    const curX = fromX + (toX - fromX) * ease;
    const curY = fromY + (toY - fromY) * ease;
    await cdp.send("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      x: curX,
      y: curY,
    });
    await sleep(delayMs);
  }
}

async function clickAt(cdp, x, y) {
  await cdp.send("Input.dispatchMouseEvent", {
    type: "mousePressed",
    x,
    y,
    button: "left",
    clickCount: 1,
  });
  await sleep(60);
  await cdp.send("Input.dispatchMouseEvent", {
    type: "mouseReleased",
    x,
    y,
    button: "left",
    clickCount: 1,
  });
}

async function main() {
  const baseAuditDir = resolve("tests", "nexora-v3-visual-audit");
  const videoDir = resolve(baseAuditDir, "video");
  const framesDir = resolve(videoDir, "raw_frames");

  mkdirSync(videoDir, { recursive: true });
  mkdirSync(framesDir, { recursive: true });

  const baseUrl = "http://localhost:3000";
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const remoteDebuggingPort = 9254;
  const profileDir = "C:\\Users\\mauri\\.gemini\\antigravity\\scratch\\chrome-video-profile";

  console.log("[VIDEO RECORDER] 1. Iniciando instancia Chromium...");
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

    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    console.log("[VIDEO RECORDER] 2. Configurando screencast...");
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

    await cdp.send("Page.startScreencast", {
      format: "jpeg",
      quality: 92,
      maxWidth: 1440,
      maxHeight: 900,
      everyNthFrame: 1,
    });

    // -------------------------------------------------------------
    // ESCENA 1: Entrada cinemática del Hero en Homepage
    // -------------------------------------------------------------
    console.log("[VIDEO RECORDER] Escena 1: Entrada del Hero...");
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await sleep(1500);

    // -------------------------------------------------------------
    // ESCENA 2: Movimiento de Cursor, Spotlight y Magnetic Buttons
    // -------------------------------------------------------------
    console.log("[VIDEO RECORDER] Escena 2: Movimiento de Cursor, Spotlight y Magnetic Buttons...");
    await moveMouseSmooth(cdp, 200, 200, 480, 320, 20, 16);
    await moveMouseSmooth(cdp, 480, 320, 220, 680, 22, 16); // Sobre botón 'Explorar Ecosistema'
    await sleep(350);
    await moveMouseSmooth(cdp, 220, 680, 360, 680, 18, 16); // Sobre botón 'Centro de Descargas'
    await sleep(350);

    // -------------------------------------------------------------
    // ESCENA 3: Navbar con Mega-Menú "Sistemas" y Cápsulas Morphing
    // -------------------------------------------------------------
    console.log("[VIDEO RECORDER] Escena 3: Mega-Menú 'Sistemas'...");
    await moveMouseSmooth(cdp, 360, 680, 245, 30, 22, 16); // Al botón Sistemas
    await sleep(200);
    await clickAt(cdp, 245, 30); // Abrir Mega-Menú
    await sleep(700);

    // Hover sobre los productos del mega-menú
    await moveMouseSmooth(cdp, 245, 30, 320, 110, 15, 16);
    await sleep(400);
    await moveMouseSmooth(cdp, 320, 110, 320, 170, 15, 16);
    await sleep(400);
    await moveMouseSmooth(cdp, 320, 170, 320, 230, 15, 16);
    await sleep(400);

    // Cerrar mega-menú
    await clickAt(cdp, 245, 30);
    await sleep(350);

    // -------------------------------------------------------------
    // ESCENA 4: Scroll a Showcase de Productos y Fanning Deck 3D
    // -------------------------------------------------------------
    console.log("[VIDEO RECORDER] Escena 4: Conmutación a Fanning Deck 3D...");
    await evaluate(
      cdp,
      `(() => {
        window.scrollBy({ top: 780, behavior: 'smooth' });
      })()`
    );
    await sleep(900);

    // Conmutar a modo Mazo Espacial 3D
    await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Mazo Espacial 3D'));
        if (btn) btn.click();
      })()`
    );
    await sleep(800);

    // Interactuar con las tarjetas del mazo 3D
    console.log("[VIDEO RECORDER] Escena 5: Interacción con el Mazo Espacial 3D...");
    await evaluate(
      cdp,
      `(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const wBtn = btns.find(b => b.innerText.includes('Alvryx Works'));
        if (wBtn) wBtn.click();
      })()`
    );
    await sleep(700);

    await evaluate(
      cdp,
      `(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const cgBtn = btns.find(b => b.innerText.includes('Cold-Gas Lab 3D'));
        if (cgBtn) cgBtn.click();
      })()`
    );
    await sleep(700);

    // -------------------------------------------------------------
    // ESCENA 6: Sección Marfil con Motor Tipográfico Pretext
    // -------------------------------------------------------------
    console.log("[VIDEO RECORDER] Escena 6: Pretext Userland Typography Engine sobre Marfil...");
    await evaluate(
      cdp,
      `(() => {
        const el = Array.from(document.querySelectorAll('span')).find(s => s.innerText.includes('PRETEXT USERLAND TYPOGRAPHY ENGINE'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      })()`
    );
    await sleep(1000);

    // Simular arrastre y movimiento del orbe de exclusión Pretext
    const orbRect = await evaluate(
      cdp,
      `(() => {
        const stage = document.querySelector('[data-cursor="drag"]');
        if (!stage) return null;
        const rect = stage.getBoundingClientRect();
        return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
      })()`
    );

    if (orbRect) {
      const centerX = orbRect.left + orbRect.width * 0.45;
      const centerY = orbRect.top + 120;
      await moveMouseSmooth(cdp, 400, 300, centerX, centerY, 15, 16);
      await sleep(200);

      // Simular pointer drag
      await cdp.send("Input.dispatchMouseEvent", { type: "mousePressed", x: centerX, y: centerY, button: "left" });
      await sleep(50);
      // Mover en trayectoria circular / elíptica
      for (let angle = 0; angle <= Math.PI * 2; angle += Math.PI / 8) {
        const curX = centerX + Math.cos(angle) * 75;
        const curY = centerY + Math.sin(angle) * 35;
        await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: curX, y: curY, button: "left" });
        await sleep(40);
      }
      await cdp.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: centerX, y: centerY, button: "left" });
      await sleep(400);
    }

    // -------------------------------------------------------------
    // ESCENA 7: Docs en Vivo y Conmutación de Sustrato (Marfil -> Obsidiana)
    // -------------------------------------------------------------
    console.log("[VIDEO RECORDER] Escena 7: Docs en vivo y conmutación de sustrato...");
    await cdp.send("Page.navigate", { url: `${baseUrl}/docs/verificacion-sha256` });
    await sleep(1000);

    // Conmutar sustrato de lectura a Modo Obsidiana
    await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Papel Marfil Editorial') || b.innerText.includes('Modo Obsidiana'));
        if (btn) btn.click();
      })()`
    );
    await sleep(800);

    // Conmutar de vuelta a Papel Marfil Editorial
    await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Papel Marfil Editorial') || b.innerText.includes('Modo Obsidiana'));
        if (btn) btn.click();
      })()`
    );
    await sleep(700);

    // -------------------------------------------------------------
    // ESCENA 8: Downloads, Verificador SHA-256 y Pila Isométrica de Toasts 3D
    // -------------------------------------------------------------
    console.log("[VIDEO RECORDER] Escena 8: Downloads y Pila Isométrica de Toasts 3D...");
    await cdp.send("Page.navigate", { url: `${baseUrl}/downloads` });
    await sleep(900);

    // Pulsar "Probar con Checksum Oficial"
    await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Probar con Checksum Oficial'));
        if (btn) {
          btn.click();
          btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      })()`
    );
    await sleep(1000);

    // -------------------------------------------------------------
    // ESCENA 9: Emulación Responsive Táctil (390x844) y Drawer Móvil
    // -------------------------------------------------------------
    console.log("[VIDEO RECORDER] Escena 9: Responsive y Drawer Móvil a 390x844...");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true });
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await sleep(900);

    // Abrir drawer móvil
    await evaluate(
      cdp,
      `(() => {
        const toggleBtn = document.querySelector('button[aria-label*="menú principal"]');
        if (toggleBtn) toggleBtn.click();
      })()`
    );
    await sleep(800);

    // Cerrar drawer móvil
    await evaluate(
      cdp,
      `(() => {
        const closeBtn = document.querySelector('button[aria-label*="Cerrar"]');
        if (closeBtn) closeBtn.click();
      })()`
    );
    await sleep(600);

    console.log("[VIDEO RECORDER] Finalizando captura de screencast...");
    recording = false;
    await cdp.send("Page.stopScreencast");
    await sleep(400);

  } finally {
    cdp.close();
    chromeProcess.kill();
  }

  console.log(`[VIDEO RECORDER] Total fotogramas capturados: ${frameCount}`);
  if (frameCount === 0) {
    throw new Error("No se capturaron fotogramas para generar el vídeo.");
  }

  // -------------------------------------------------------------
  // COMPILACIÓN CON FFMPEG
  // -------------------------------------------------------------
  const ffmpegCmd = "C:\\Users\\mauri\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg.Essentials_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-9.0.1-essentials_build\\bin\\ffmpeg.exe";
  const mp4Out = resolve(videoDir, "nexora_v3_motion_demonstration.mp4");
  const webmOut = resolve(videoDir, "nexora_v3_motion_demonstration.webm");

  console.log(`[FFMPEG] Generando MP4: ${mp4Out}...`);
  await new Promise((res, rej) => {
    const ff = spawn(ffmpegCmd, [
      "-y",
      "-framerate", "24",
      "-i", resolve(framesDir, "frame_%05d.jpg"),
      "-c:v", "libx264",
      "-pix_fmt", "yuv420p",
      "-preset", "medium",
      "-crf", "22",
      mp4Out,
    ], { stdio: "inherit" });
    ff.on("close", (code) => code === 0 ? res() : rej(new Error(`FFmpeg MP4 exited with code ${code}`)));
  });

  console.log(`[FFMPEG] Generando WEBM: ${webmOut}...`);
  await new Promise((res, rej) => {
    const ff = spawn(ffmpegCmd, [
      "-y",
      "-framerate", "24",
      "-i", resolve(framesDir, "frame_%05d.jpg"),
      "-c:v", "libvpx-vp9",
      "-crf", "30",
      "-b:v", "0",
      webmOut,
    ], { stdio: "inherit" });
    ff.on("close", (code) => code === 0 ? res() : rej(new Error(`FFmpeg WEBM exited with code ${code}`)));
  });

  console.log("[VIDEO RECORDER] Vídeos generados exitosamente:");
  console.log(`- MP4: ${mp4Out}`);
  console.log(`- WEBM: ${webmOut}`);
}

main().catch((err) => {
  console.error("[VIDEO RECORDER ERROR]", err);
  process.exit(1);
});
