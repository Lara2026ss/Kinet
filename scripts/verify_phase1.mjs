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
  const remoteDebuggingPort = 9225;
  const profileDir = "C:\\Users\\mauri\\AppData\\Local\\Temp\\nexora_verify_p1_profile";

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

  console.log("Navegando a http://localhost:3000...");

  // 1. Desktop 1440x900
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await cdp.send("Page.navigate", { url: "http://localhost:3000" });
  await sleep(2500); // Esperar hidratación y fin de animación BrandIntro si corre

  // Verificar si hay modal o botón de skip
  await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const btn = document.querySelector('button');
        const h1 = document.querySelector('h1');
        return {
          h1Text: h1 ? h1.innerText : null,
          hasDebugBrackets: document.body.innerText.includes('[620px]') || document.body.innerText.includes('px]'),
          hasNode01: document.body.innerText.includes('NODE 01'),
          hasFftMs: document.body.innerText.includes('0.78ms FFT'),
          hasSparkles: !!document.querySelector('.lucide-sparkles'),
        };
      })()
    `,
    returnByValue: true,
  }).then((res) => {
    console.log("Resultados de Verificación DOM:", JSON.stringify(res.result.value, null, 2));
  });

  const desktopShot = await cdp.send("Page.captureScreenshot", { format: "png" });
  const desktopPath = resolve(artifactsDir, "v34_fase1_desktop_1440x900.png");
  writeFileSync(desktopPath, Buffer.from(desktopShot.data, "base64"));
  console.log(`[CAPTURA DESKTOP]: ${desktopPath}`);

  // 2. Mobile 390x844
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await sleep(800);

  const mobileShot = await cdp.send("Page.captureScreenshot", { format: "png" });
  const mobilePath = resolve(artifactsDir, "v34_fase1_mobile_390x844.png");
  writeFileSync(mobilePath, Buffer.from(mobileShot.data, "base64"));
  console.log(`[CAPTURA MOBILE]: ${mobilePath}`);

  cdp.close();
  chromeProcess.kill();
  console.log("Verificación completada.");
}

main().catch(console.error);
