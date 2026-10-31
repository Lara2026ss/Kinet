import { spawn } from "node:child_process";
import { writeFileSync, readFileSync } from "node:fs";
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

async function main() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const port = 9244;
  const profileDir = "C:\\Users\\mauri\\.gemini\\antigravity\\scratch\\chrome-brand-proof";

  const boardSvg = readFileSync(resolve("public/brand/nexora-five-concepts-board.svg"), "utf8");
  const icon512Svg = readFileSync(resolve("public/brand/nexora-app-icon-512.svg"), "utf8");
  const horizSvg = readFileSync(resolve("public/brand/nexora-logo-horizontal.svg"), "utf8");
  const lightSvg = readFileSync(resolve("public/brand/nexora-variant-light.svg"), "utf8");

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <style>
    body { margin: 0; background: #08090B; color: #F4F3EF; font-family: system-ui, sans-serif; padding: 32px; }
    .row { display: flex; gap: 32px; align-items: center; margin-top: 24px; padding: 24px; border: 1px solid #1E2026; background: #0D0F13; border-radius: 6px; }
    .light-box { background: #FAF9F5; color: #0A0B0E; padding: 24px 32px; border-radius: 4px; }
    .label { font-family: monospace; font-size: 11px; color: #8E9299; margin-bottom: 8px; }
  </style>
</head>
<body>
  ${boardSvg}
  <div class="row">
    <div>
      <div class="label">512PX PRODUCTION APP ICON (SCALED TO 180PX IN PROOF)</div>
      <div style="width:180px;height:180px;">${icon512Svg.replace('width="512" height="512"', 'width="180" height="180"')}</div>
    </div>
    <div>
      <div class="label">PRIMARY HORIZONTAL LOCKUP (DARK SUBSTRATE)</div>
      <div style="padding:24px;background:#08090B;border:1px solid #1E2026;border-radius:4px;">${horizSvg}</div>
      <div style="margin-top:8px;font-family:monospace;font-size:10px;color:#C86D51;letter-spacing:0.16em;">NEXORA — YOUR DIGITAL ECOSYSTEM BY ALVRYX</div>
    </div>
    <div>
      <div class="label">LIGHT SUBSTRATE LOCKUP (#FAF9F5)</div>
      <div class="light-box">${lightSvg}</div>
    </div>
  </div>
</body>
</html>`;

  const tempHtmlPath = resolve("tests", "temp_brand_proof.html");
  writeFileSync(tempHtmlPath, html, "utf8");

  const chromeProcess = spawn(chromePath, [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profileDir}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--no-sandbox",
    "--disable-gpu",
    "about:blank",
  ], { stdio: "ignore" });

  let pageTarget = null;
  for (let i = 0; i < 20; i++) {
    await new Promise((r) => setTimeout(r, 350));
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await res.json();
      pageTarget = targets.find((t) => t.type === "page");
      if (pageTarget?.webSocketDebuggerUrl) break;
    } catch {}
  }

  const cdp = new SimpleCDP(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();

  try {
    await cdp.send("Page.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1520,
      height: 1360,
      deviceScaleFactor: 1,
      mobile: false,
    });
    const fileUrl = "file:///" + tempHtmlPath.replace(/\\/g, "/");
    await cdp.send("Page.navigate", { url: fileUrl });
    await new Promise((r) => setTimeout(r, 600));
    const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
    writeFileSync(resolve("public/brand/brand_proof_certified.png"), Buffer.from(shot.data, "base64"));
    console.log("Rendered public/brand/brand_proof_certified.png");
  } finally {
    cdp.close();
    chromeProcess.kill();
  }
}

main().catch(console.error);
