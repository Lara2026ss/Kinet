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

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  return false;
}

async function main() {
  const outputDir = resolve("tests", "qa_baseline_before");
  mkdirSync(outputDir, { recursive: true });

  const port = 3010;
  console.log(`Starting Next server on port ${port}...`);
  const nextProc = spawn("npx", ["next", "start", "-p", String(port)], {
    stdio: "ignore",
    shell: true,
  });

  const ready = await waitForServer(`http://127.0.0.1:${port}/`);
  if (!ready) {
    nextProc.kill();
    throw new Error("Next server failed to start on port " + port);
  }

  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const remoteDebuggingPort = 9241;
  const profileDir = "C:\\Users\\mauri\\.gemini\\antigravity\\scratch\\chrome-baseline-profile";

  const chromeProcess = spawn(chromePath, [
    "--headless=new",
    `--remote-debugging-port=${remoteDebuggingPort}`,
    `--user-data-dir=${profileDir}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--no-sandbox",
    "--disable-gpu",
    "--mute-audio",
    "about:blank",
  ], { stdio: "ignore" });

  let pageTarget = null;
  for (let i = 0; i < 20; i++) {
    await new Promise((r) => setTimeout(r, 400));
    try {
      const res = await fetch(`http://127.0.0.1:${remoteDebuggingPort}/json/list`);
      const targets = await res.json();
      pageTarget = targets.find((t) => t.type === "page");
      if (pageTarget?.webSocketDebuggerUrl) break;
    } catch {}
  }

  if (!pageTarget) {
    chromeProcess.kill();
    nextProc.kill();
    throw new Error("Could not connect to Chrome CDP");
  }

  const cdp = new SimpleCDP(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();

  try {
    await cdp.send("Page.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    const routes = [
      { path: "/", name: "01_home_before" },
      { path: "/products", name: "02_products_before" },
      { path: "/products/zenithpulse", name: "03_product_detail_before" },
      { path: "/projects", name: "04_projects_before" },
      { path: "/downloads", name: "05_downloads_before" },
      { path: "/docs", name: "06_docs_before" },
      { path: "/docs/cold-gas-lab-guia", name: "07_doc_detail_before" },
      { path: "/changelog", name: "08_changelog_before" },
      { path: "/about", name: "09_about_before" },
      { path: "/support", name: "10_support_before" },
    ];

    for (const r of routes) {
      await cdp.send("Page.navigate", { url: `http://127.0.0.1:${port}${r.path}` });
      await new Promise((res) => setTimeout(res, 900));
      const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
      const file = resolve(outputDir, `${r.name}.png`);
      writeFileSync(file, Buffer.from(shot.data, "base64"));
      console.log(`Captured baseline: ${r.name}.png`);
    }
  } finally {
    cdp.close();
    chromeProcess.kill();
    spawn("taskkill", ["/pid", String(nextProc.pid), "/f", "/t"]);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
