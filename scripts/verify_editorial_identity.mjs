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

async function capture(cdp, url, width, height, outputPath) {
  console.log(`Capturing ${url} (${width}x${height}) -> ${outputPath}`);
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 2,
    mobile: width < 600,
  });

  await cdp.send("Page.navigate", { url });
  await sleep(1800); // esperar hidratación y renderizado de Motion

  const { data } = await cdp.send("Page.captureScreenshot", {
    format: "png",
    quality: 100,
  });

  writeFileSync(outputPath, Buffer.from(data, "base64"));
}

async function main() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const remoteDebuggingPort = 9228;
  const profileDir = "C:\\Users\\mauri\\AppData\\Local\\Temp\\nexora_verify_editorial_profile";
  const outDir = "C:\\Users\\mauri\\.gemini\\antigravity\\brain\\bbdc84ff-b921-4882-8673-9ae86cab8f9d";

  mkdirSync(profileDir, { recursive: true });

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
    ],
    { stdio: "ignore" }
  );

  await sleep(1500);

  try {
    const listRes = await fetch(`http://127.0.0.1:${remoteDebuggingPort}/json/list`);
    const pages = await listRes.json();
    const wsUrl = pages[0]?.webSocketDebuggerUrl;
    if (!wsUrl) throw new Error("No target WebSocket URL found");

    const cdp = new SimpleCDP(wsUrl);
    await cdp.connect();
    await cdp.send("Page.enable");

    // 1. Home Desktop
    await capture(cdp, "http://localhost:3000/", 1440, 900, resolve(outDir, "v34_editorial_home_1440x900.png"));

    // 2. Home Mobile
    await capture(cdp, "http://localhost:3000/", 390, 844, resolve(outDir, "v34_editorial_home_mobile_390x844.png"));

    // 3. Login Desktop
    await capture(cdp, "http://localhost:3000/login", 1440, 900, resolve(outDir, "v34_editorial_login_1440x900.png"));

    // 4. Docs Desktop
    await capture(cdp, "http://localhost:3000/docs", 1440, 900, resolve(outDir, "v34_editorial_docs_1440x900.png"));

    // 5. Brand Desktop
    await capture(cdp, "http://localhost:3000/brand", 1440, 900, resolve(outDir, "v34_editorial_brand_1440x900.png"));

    cdp.close();
    console.log("ALL_CAPTURES_SUCCESS");
  } catch (err) {
    console.error("Capture Error:", err);
  } finally {
    try {
      chromeProcess.kill();
    } catch {}
  }
}

main();
