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

async function waitForServer(url, timeoutMs = 25000) {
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

async function evaluate(cdp, expression) {
  const res = await cdp.send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  return res.result?.value;
}

async function main() {
  const iterTag = process.argv[2] || "iter1";
  const outputDir = resolve("tests", "qa_after");
  mkdirSync(outputDir, { recursive: true });

  const port = 3015;
  console.log(`[QA] Starting Next production server on port ${port}...`);
  const nextBin = resolve("node_modules", "next", "dist", "bin", "next");
  const nextProc = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
    stdio: "ignore",
  });

  const ready = await waitForServer(`http://127.0.0.1:${port}/`);
  if (!ready) {
    nextProc.kill();
    throw new Error("Next server failed to start on port " + port);
  }

  const report = {
    iteration: iterTag,
    timestamp: new Date().toISOString(),
    apiChecks: {},
    viewportMatrix: [],
    interactionChecks: {},
    consoleErrors: [],
  };

  // 1. API Functional Regression Checks
  const dlSuccessRes = await fetch(`http://127.0.0.1:${port}/api/download/cold-gas-lab`);
  const dlSuccessBuf = Buffer.from(await dlSuccessRes.arrayBuffer());
  const contentType = dlSuccessRes.headers.get("content-type") || "";
  const shaHeader = dlSuccessRes.headers.get("x-sha256-checksum") || "";
  const isZipMagic = dlSuccessBuf.length > 4 && dlSuccessBuf[0] === 0x50 && dlSuccessBuf[1] === 0x4b;
  report.apiChecks.downloadAuthorized = {
    status: dlSuccessRes.status,
    contentType,
    sha256Header: shaHeader,
    byteLength: dlSuccessBuf.length,
    isZipMagic,
    ok:
      dlSuccessRes.status === 200 &&
      contentType.includes("application/zip") &&
      shaHeader.length === 64 &&
      isZipMagic,
  };

  const dlRestrictedRes = await fetch(`http://127.0.0.1:${port}/api/download/zenithpulse`);
  report.apiChecks.downloadRestrictedBlocked = {
    status: dlRestrictedRes.status,
    ok: dlRestrictedRes.status === 403,
  };

  const supInvalidRes = await fetch(`http://127.0.0.1:${port}/api/support`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "A", email: "bad", message: "short" }),
  });
  const supValidRes = await fetch(`http://127.0.0.1:${port}/api/support`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Ing. Mauricio Alvryx",
      email: "qa@alvryx.dev",
      category: "sha256_verification",
      subject: "Verificación de integridad SHA-256 en pipeline",
      message: "Verificación de integridad SHA-256 en pipeline de distribución firmada GCS V4.",
    }),
  });
  const supValidBody = await supValidRes.json();
  report.apiChecks.supportEndpoint = {
    invalidRejectedStatus: supInvalidRes.status,
    validAcceptedStatus: supValidRes.status,
    ticketId: supValidBody.ticket?.id,
    ok:
      supInvalidRes.status === 400 &&
      supValidRes.status === 201 &&
      typeof supValidBody.ticket?.id === "string" &&
      supValidBody.ticket.id.startsWith("NX-"),
  };

  console.log("[QA] API checks:", JSON.stringify(report.apiChecks));

  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const remoteDebuggingPort = 9245;
  const profileDir = "C:\\Users\\mauri\\.gemini\\antigravity\\scratch\\chrome-qa-profile";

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
      "about:blank",
    ],
    { stdio: "ignore" }
  );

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
    spawn("taskkill", ["/pid", String(nextProc.pid), "/f", "/t"]);
    throw new Error("Could not connect to Chrome CDP");
  }

  const cdp = new SimpleCDP(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();

  try {
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Log.enable");

    cdp.on("Runtime.exceptionThrown", (params) => {
      report.consoleErrors.push({
        type: "exception",
        text:
          params.exceptionDetails?.exception?.description ||
          params.exceptionDetails?.text ||
          "Unknown exception",
        url: params.exceptionDetails?.url,
      });
    });

    cdp.on("Log.entryAdded", (params) => {
      if (params.entry?.level === "error") {
        report.consoleErrors.push({
          type: "log.error",
          text: params.entry.text,
          url: params.entry.url,
        });
      }
    });

    const routes = [
      { path: "/", name: "01_home_after" },
      { path: "/products", name: "02_products_after" },
      { path: "/products/zenithpulse", name: "03_product_detail_after" },
      { path: "/projects", name: "04_projects_after" },
      { path: "/downloads", name: "05_downloads_after" },
      { path: "/docs", name: "06_docs_after" },
      { path: "/docs/cold-gas-lab-guia", name: "07_doc_detail_after" },
      { path: "/changelog", name: "08_changelog_after" },
      { path: "/about", name: "09_about_after" },
      { path: "/support", name: "10_support_after" },
    ];

    const viewports = [
      { width: 1440, height: 900, mobile: false, label: "1440x900" },
      { width: 1280, height: 800, mobile: false, label: "1280x800" },
      { width: 768, height: 1024, mobile: true, label: "768x1024" },
      { width: 390, height: 844, mobile: true, label: "390x844" },
      { width: 360, height: 740, mobile: true, label: "360x740" },
    ];

    // Capture full 1440x900 route suite + homepage iterations + responsive matrix
    for (const vp of viewports) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      });

      for (const r of routes) {
        await cdp.send("Page.navigate", { url: `http://127.0.0.1:${port}${r.path}` });
        await new Promise((res) => setTimeout(res, 750));

        const metrics = await evaluate(
          cdp,
          `(() => {
            const docEl = document.documentElement;
            const logoSvg = document.querySelector('header svg');
            const logoRect = logoSvg ? logoSvg.getBoundingClientRect() : null;
            const h1 = document.querySelector('h1');
            const h1Font = h1 ? window.getComputedStyle(h1).fontFamily : '';
            return {
              scrollWidth: docEl.scrollWidth,
              clientWidth: docEl.clientWidth,
              overflowPx: Math.max(0, docEl.scrollWidth - docEl.clientWidth),
              fontsStatus: document.fonts ? document.fonts.status : 'unknown',
              h1Font,
              logoRendered: Boolean(logoRect && logoRect.width >= 20 && logoRect.height >= 20),
            };
          })()`
        );

        report.viewportMatrix.push({
          route: r.path,
          viewport: vp.label,
          ...metrics,
        });

        // Save 1440x900 shots for all routes, plus all 5 viewports for homepage
        if (vp.label === "1440x900") {
          const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
          writeFileSync(resolve(outputDir, `${r.name}.png`), Buffer.from(shot.data, "base64"));
          if (r.path === "/") {
            writeFileSync(
              resolve(outputDir, `home_${iterTag}_hero_1440x900.png`),
              Buffer.from(shot.data, "base64")
            );
            // Also capture mid-page (Architecture & Flagship) and lower-page (RevealLens & Verification)
            await evaluate(cdp, `window.scrollTo({ top: 920, behavior: 'instant' })`);
            await new Promise((res) => setTimeout(res, 350));
            const midShot = await cdp.send("Page.captureScreenshot", { format: "png" });
            writeFileSync(
              resolve(outputDir, `home_${iterTag}_mid_1440x900.png`),
              Buffer.from(midShot.data, "base64")
            );

            await evaluate(cdp, `window.scrollTo({ top: 2450, behavior: 'instant' })`);
            await new Promise((res) => setTimeout(res, 350));
            const lensShot = await cdp.send("Page.captureScreenshot", { format: "png" });
            writeFileSync(
              resolve(outputDir, `home_${iterTag}_lens_1440x900.png`),
              Buffer.from(lensShot.data, "base64")
            );

            await evaluate(cdp, `window.scrollTo({ top: 3800, behavior: 'instant' })`);
            await new Promise((res) => setTimeout(res, 350));
            const lowerShot = await cdp.send("Page.captureScreenshot", { format: "png" });
            writeFileSync(
              resolve(outputDir, `home_${iterTag}_lower_1440x900.png`),
              Buffer.from(lowerShot.data, "base64")
            );
            await evaluate(cdp, `window.scrollTo({ top: 0, behavior: 'instant' })`);
          }
        } else if (r.path === "/") {
          const vpShot = await cdp.send("Page.captureScreenshot", { format: "png" });
          writeFileSync(
            resolve(outputDir, `home_${ vp.label }.png`),
            Buffer.from(vpShot.data, "base64")
          );
        }
      }
    }

    // 4. Interaction Mode Verification on "/" at 1440x900
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send("Page.navigate", { url: `http://127.0.0.1:${port}/` });
    await new Promise((res) => setTimeout(res, 800));

    // Mode A: Mouse move & cursor activation
    await evaluate(
      cdp,
      `(() => {
        window.dispatchEvent(new PointerEvent('pointermove', { clientX: 620, clientY: 340, pointerType: 'mouse', bubbles: true }));
      })()`
    );
    await new Promise((res) => setTimeout(res, 200));
    const mouseState = await evaluate(
      cdp,
      `(() => {
        const cursor = document.querySelector('[data-testid="nexora-dual-cursor"]');
        return {
          dualCursorMounted: Boolean(cursor),
          context: cursor ? cursor.getAttribute('data-context') : null,
        };
      })()`
    );
    report.interactionChecks.mouseMode = mouseState;

    // Mode B: Keyboard Ctrl+K Command Palette
    await evaluate(
      cdp,
      `(() => {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }));
      })()`
    );
    await new Promise((res) => setTimeout(res, 400));
    const cmdPaletteOpen = await evaluate(
      cdp,
      `Boolean(document.querySelector('[role="dialog"][aria-label*="Comandos"]'))`
    );
    const cmdShot = await cdp.send("Page.captureScreenshot", { format: "png" });
    writeFileSync(
      resolve(outputDir, `qa_interaction_command_palette.png`),
      Buffer.from(cmdShot.data, "base64")
    );
    // Close Command Palette with Escape
    await evaluate(
      cdp,
      `(() => {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      })()`
    );
    await new Promise((res) => setTimeout(res, 300));
    report.interactionChecks.keyboardCommandPalette = { opened: cmdPaletteOpen };

    // Mode C: Touch Emulation Fallback (RevealLens tabs & no custom cursor interference)
    await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true });
    await evaluate(
      cdp,
      `(() => {
        const toggleBtn = document.querySelector('[data-testid="reveal-lens-toggle"]');
        if (toggleBtn) toggleBtn.click();
      })()`
    );
    await new Promise((res) => setTimeout(res, 150));
    const touchLensCheck = await evaluate(
      cdp,
      `(() => {
        const toggleBtn = document.querySelector('[data-testid="reveal-lens-toggle"]');
        return {
          accessibleModeSwitchFound: Boolean(toggleBtn),
          ariaPressedAfterClick: toggleBtn ? toggleBtn.getAttribute('aria-pressed') : null,
        };
      })()`
    );
    report.interactionChecks.touchMode = touchLensCheck;
    await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: false });

    // Pass 5: Performance & Layout Stability Metrics on "/"
    const perfMetrics = await evaluate(
      cdp,
      `(() => {
        const nav = performance.getEntriesByType('navigation')[0];
        const clsEntries = performance.getEntriesByType('layout-shift') || [];
        const clsScore = clsEntries
          .filter((e) => !e.hadRecentInput)
          .reduce((acc, e) => acc + (e.value || 0), 0);
        return {
          domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
          loadCompleteMs: nav ? Math.round(nav.loadEventEnd) : null,
          clsScore: Number(clsScore.toFixed(4)),
          clsWithinBudget: clsScore <= 0.05,
        };
      })()`
    );
    report.performanceMetrics = perfMetrics;

    // Mode D: prefers-reduced-motion: reduce
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    await cdp.send("Page.navigate", { url: `http://127.0.0.1:${port}/` });
    await new Promise((res) => setTimeout(res, 500));
    const reducedMotionCheck = await evaluate(
      cdp,
      `(() => {
        return {
          mediaMatches: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          heroHeadingVisible: Boolean(document.querySelector('h1') && getComputedStyle(document.querySelector('h1')).opacity === '1'),
        };
      })()`
    );
    report.interactionChecks.reducedMotionMode = reducedMotionCheck;

    writeFileSync(resolve(outputDir, "qa_report.json"), JSON.stringify(report, null, 2));
    console.log(`[QA] Complete! Console errors: ${report.consoleErrors.length}`);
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
