import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

class SimpleCDP {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 1;
    this.callbacks = new Map();
    this.eventHandlers = [];
  }

  onEvent(handler) {
    this.eventHandlers.push(handler);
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
          } else if (res.method) {
            for (const handler of this.eventHandlers) {
              handler(res);
            }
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
  const outputDir = resolve("tests", "qa_captures_v3");
  mkdirSync(outputDir, { recursive: true });

  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const remoteDebuggingPort = 9239;
  const profileDir = "C:\\Users\\mauri\\.gemini\\antigravity\\scratch\\chrome-temp-qa";

  console.log("Iniciando Chrome Headless en puerto", remoteDebuggingPort);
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
      if (pageTarget && pageTarget.webSocketDebuggerUrl) break;
    } catch {}
  }

  if (!pageTarget) {
    chromeProcess.kill();
    throw new Error("No se pudo obtener target de página de Chrome");
  }

  console.log("Conectado a página CDP:", pageTarget.webSocketDebuggerUrl);
  const pageCdp = new SimpleCDP(pageTarget.webSocketDebuggerUrl);
  await pageCdp.connect();

  try {
    await pageCdp.send("Page.enable");
    await pageCdp.send("DOM.enable");
    await pageCdp.send("CSS.enable");
    await pageCdp.send("Runtime.enable");

    // Track console errors
    const consoleErrors = [];
    pageCdp.onEvent((msg) => {
      if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
        consoleErrors.push(msg.params.args.map((a) => a.value || a.description).join(" "));
      }
    });

    const viewports = [
      { name: "1440x900_desktop", width: 1440, height: 900, dpr: 1 },
      { name: "1280x800_laptop", width: 1280, height: 800, dpr: 1 },
      { name: "768x1024_tablet", width: 768, height: 1024, dpr: 2 },
      { name: "390x844_mobile", width: 390, height: 844, dpr: 3 },
      { name: "360x740_compact", width: 360, height: 740, dpr: 2 },
    ];

    const pages = [
      { url: "http://localhost:3000/", label: "home_v3" },
      { url: "http://localhost:3000/products", label: "products_v3" },
      { url: "http://localhost:3000/downloads", label: "downloads_v3" },
      { url: "http://localhost:3000/about", label: "about_v3" },
    ];

    const results = [];

    for (const p of pages) {
      console.log(`\n=== Navegando a ${p.url} ===`);
      await pageCdp.send("Page.navigate", { url: p.url });
      await new Promise((r) => setTimeout(r, 1200));

      for (const vp of viewports) {
        await pageCdp.send("Emulation.setDeviceMetricsOverride", {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: vp.dpr,
          mobile: vp.width < 800,
        });

        await new Promise((r) => setTimeout(r, 500));

        // Evaluate overflow or horizontal scroll
        const layoutEval = await pageCdp.send("Runtime.evaluate", {
          expression: "document.documentElement.scrollWidth > window.innerWidth",
          returnByValue: true,
        });

        const hasHorizontalOverflow = layoutEval.result?.value;

        // Capture screenshot
        const screenshot = await pageCdp.send("Page.captureScreenshot", {
          format: "png",
        });

        const filename = `${p.label}_${vp.name}.png`;
        const filepath = resolve(outputDir, filename);
        writeFileSync(filepath, Buffer.from(screenshot.data, "base64"));

        console.log(
          `[QA Pass v3] ${p.label} @ ${vp.width}x${vp.height} -> ${filename} (Overflow: ${hasHorizontalOverflow ? "DETECTADO" : "0"})`
        );

        results.push({
          page: p.label,
          viewport: vp.name,
          overflow: hasHorizontalOverflow,
          file: filename,
        });
      }
    }

    console.log("\n=================================");
    console.log("RESUMEN DE VERIFICACIÓN VISUAL QA v3");
    console.log("=================================");
    console.log(`Total capturas generadas: ${results.length}`);
    const overflows = results.filter((r) => r.overflow);
    console.log(`Desbordamientos horizontales: ${overflows.length}`);
    console.log(`Errores en consola de navegador: ${consoleErrors.length}`);
    if (consoleErrors.length > 0) {
      console.log("Errores:", consoleErrors);
    }
  } catch (err) {
    console.error("Error durante QA v3:", err);
  } finally {
    pageCdp.close();
    chromeProcess.kill();
  }
}

main().catch(console.error);
