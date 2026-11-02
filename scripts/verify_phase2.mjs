import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

class SimpleCDP {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 1;
    this.callbacks = new Map();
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
          }
        } catch {}
      };
    });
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

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const remoteDebuggingPort = 9226;
  const profileDir = "C:\\Users\\mauri\\AppData\\Local\\Temp\\nexora_verify_p2_profile";

  const chromeProcess = spawn(
    chromePath,
    [
      "--headless=new",
      `--remote-debugging-port=${remoteDebuggingPort}`,
      `--user-data-dir=${profileDir}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-background-networking",
      "--disable-features=Translate,OptimizationHints,MediaRouter",
      "--force-color-profile=srgb",
    ],
    { stdio: "ignore" }
  );

  await sleep(1500);

  let pageTarget = null;
  for (let i = 0; i < 25; i++) {
    await sleep(300);
    try {
      const res = await fetch(`http://127.0.0.1:${remoteDebuggingPort}/json/list`);
      const targets = await res.json();
      pageTarget = targets.find((t) => t.type === "page");
      if (pageTarget?.webSocketDebuggerUrl) break;
    } catch {}
  }

  if (!pageTarget) {
    console.error("No se pudo conectar a Chrome CDP page target");
    chromeProcess.kill();
    process.exit(1);
  }

  const cdp = new SimpleCDP(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();
  await cdp.send("Page.enable");
  await cdp.send("DOM.enable");
  await cdp.send("Runtime.enable");

  const artifactsDir = "C:\\Users\\mauri\\.gemini\\antigravity\\brain\\bbdc84ff-b921-4882-8673-9ae86cab8f9d";
  mkdirSync(artifactsDir, { recursive: true });

  console.log("Navegando a http://localhost:3000/brand...");

  // 1. Desktop Dark 1440x900
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await cdp.send("Page.navigate", { url: "http://localhost:3000/brand" });
  await sleep(2200);

  // Check DOM Title and Elements
  const domCheck = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const h1 = document.querySelector('h1');
        const concepts = document.querySelectorAll('button');
        const svgs = document.querySelectorAll('svg');
        return {
          h1: h1 ? h1.innerText : null,
          svgCount: svgs.length,
          hasAperture: document.body.innerText.includes('Architectural Aperture'),
          hasDihedral: document.body.innerText.includes('Nexus Dihedral'),
          hasContinuous: document.body.innerText.includes('Continuous Ribbon'),
          hasDictamen: document.body.innerText.includes('DICTAMEN: CONCEPTO 01 SELECCIONADO')
        };
      })()
    `,
    returnByValue: true,
  });

  console.log("Comprobación DOM /brand:", JSON.stringify(domCheck.result.value, null, 2));

  const shotDesktopDark = await cdp.send("Page.captureScreenshot", { format: "png" });
  const pathDark = resolve(artifactsDir, "v34_fase2_brand_desktop_1440x900.png");
  writeFileSync(pathDark, Buffer.from(shotDesktopDark.data, "base64"));
  console.log(`[CAPTURA DESKTOP OBSIDIANA]: ${pathDark}`);

  // Switch to Ivory substrate
  await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const lightBtn = buttons.find(b => b.innerText.includes('Marfil'));
        if (lightBtn) lightBtn.click();
      })()
    `,
  });
  await sleep(600);

  const shotDesktopLight = await cdp.send("Page.captureScreenshot", { format: "png" });
  const pathLight = resolve(artifactsDir, "v34_fase2_brand_light_1440x900.png");
  writeFileSync(pathLight, Buffer.from(shotDesktopLight.data, "base64"));
  console.log(`[CAPTURA DESKTOP MARFIL]: ${pathLight}`);

  // 2. Mobile 390x844
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await sleep(800);

  const shotMobile = await cdp.send("Page.captureScreenshot", { format: "png" });
  const pathMobile = resolve(artifactsDir, "v34_fase2_brand_mobile_390x844.png");
  writeFileSync(pathMobile, Buffer.from(shotMobile.data, "base64"));
  console.log(`[CAPTURA MOBILE]: ${pathMobile}`);

  cdp.close();
  chromeProcess.kill();
  console.log("Verificación de Fase 2 finalizada exitosamente.");
}

main().catch(console.error);
