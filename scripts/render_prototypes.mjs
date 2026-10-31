import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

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
  const remoteDebuggingPort = 9224;
  const profileDir = "C:\\Users\\mauri\\AppData\\Local\\Temp\\nexora_proto_chrome_profile";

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

  const viewports = [
    { name: "desktop_1440x900", width: 1440, height: 900, mobile: false },
    { name: "laptop_1280x800", width: 1280, height: 800, mobile: false },
    { name: "mobile_390x844", width: 390, height: 844, mobile: true },
    { name: "compact_360x740", width: 360, height: 740, mobile: true },
  ];

  const prototypes = [
    {
      id: "direction-1-monolith",
      path: resolve("research/v3.4/design-directions/direction-1-monolith/index.html"),
    },
    {
      id: "direction-2-editorial",
      path: resolve("research/v3.4/design-directions/direction-2-editorial/index.html"),
    },
    {
      id: "direction-3-neotechnic",
      path: resolve("research/v3.4/design-directions/direction-3-neotechnic/index.html"),
    },
  ];

  console.log("Iniciando renderizado de prototipos...");

  for (const proto of prototypes) {
    const fileUrl = pathToFileURL(proto.path).href;
    console.log(`\nPrototipo: ${proto.id} -> ${fileUrl}`);

    for (const vp of viewports) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      });

      await cdp.send("Page.navigate", { url: fileUrl });
      await sleep(1800); // Esperar Tailwind CDN y Google Fonts

      const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
      const outPath = resolve(
        `research/v3.4/design-directions/${proto.id}/${proto.id}_${vp.name}.png`
      );
      writeFileSync(outPath, Buffer.from(shot.data, "base64"));
      console.log(`  [OK] ${vp.name} -> ${outPath}`);
    }
  }

  cdp.close();
  chromeProcess.kill();
  console.log("\nTodos los prototipos renderizados con éxito.");
}

main().catch(console.error);
