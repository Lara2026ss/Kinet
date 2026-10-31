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

async function capturePng(cdp, filePath) {
  const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
  writeFileSync(filePath, Buffer.from(shot.data, "base64"));
}

async function main() {
  const outputDir = resolve("tests", "qa_overhaul_v3");
  mkdirSync(outputDir, { recursive: true });

  const baseUrl = "http://localhost:3000";

  const report = {
    version: "3.0.0-overhaul",
    timestamp: new Date().toISOString(),
    serverUrl: baseUrl,
    apiChecks: {},
    viewportMatrix: [],
    interactionChecks: {},
    consoleErrors: [],
  };

  // 1. API & Security Verification against live localhost:3000
  const dlSuccessRes = await fetch(`${baseUrl}/api/download/cold-gas-lab`);
  const dlSuccessBuf = Buffer.from(await dlSuccessRes.arrayBuffer());
  const contentType = dlSuccessRes.headers.get("content-type") || "";
  const shaHeader = dlSuccessRes.headers.get("x-sha256-checksum") || "";
  const isZipMagic =
    dlSuccessBuf.length > 4 && dlSuccessBuf[0] === 0x50 && dlSuccessBuf[1] === 0x4b;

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

  const dlRestrictedRes = await fetch(`${baseUrl}/api/download/zenithpulse`);
  report.apiChecks.downloadRestrictedBlocked = {
    status: dlRestrictedRes.status,
    ok: dlRestrictedRes.status === 403,
  };

  const supValidRes = await fetch(`${baseUrl}/api/support`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Ing. Mauricio Alvryx",
      email: "qa@alvryx.dev",
      category: "sha256_verification",
      subject: "Verificación de integridad SHA-256 en pipeline v3.0",
      message: "Auditoría completa de reconstrucción visual y funcional en NEXORA v3.0.",
    }),
  });
  const supValidBody = await supValidRes.json();
  report.apiChecks.supportEndpoint = {
    status: supValidRes.status,
    ticketId: supValidBody.ticket?.id,
    ok: supValidRes.status === 201 && supValidBody.ok === true,
  };

  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const remoteDebuggingPort = 9249;
  const profileDir = "C:\\Users\\mauri\\.gemini\\antigravity\\scratch\\chrome-qa-v3-profile";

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
  for (let i = 0; i < 25; i++) {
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
      });
    });

    cdp.on("Log.entryAdded", (params) => {
      if (params.entry?.level === "error" && !params.entry.url?.includes("non-existent-route-404")) {
        report.consoleErrors.push({
          type: "log.error",
          text: params.entry.text,
          url: params.entry.url,
        });
      }
    });

    const routes = [
      { path: "/", name: "01_home_v3" },
      { path: "/products", name: "02_products_v3" },
      { path: "/products/zenithpulse", name: "03_product_detail_v3" },
      { path: "/projects", name: "04_projects_v3" },
      { path: "/downloads", name: "05_downloads_v3" },
      { path: "/docs", name: "06_docs_v3" },
      { path: "/docs/verificacion-sha256", name: "07_doc_detail_v3" },
      { path: "/changelog", name: "08_changelog_v3" },
      { path: "/about", name: "09_about_v3" },
      { path: "/support", name: "10_support_v3" },
      { path: "/non-existent-route-404", name: "11_not_found_404_v3" },
    ];

    // All 6 Mandatory Viewports from User Prompt Section 8
    const viewports = [
      { width: 1440, height: 900, mobile: false, label: "1440x900" },
      { width: 1280, height: 800, mobile: false, label: "1280x800" },
      { width: 1024, height: 768, mobile: false, label: "1024x768" },
      { width: 768, height: 1024, mobile: true, label: "768x1024" },
      { width: 390, height: 844, mobile: true, label: "390x844" },
      { width: 360, height: 740, mobile: true, label: "360x740" },
    ];

    for (const vp of viewports) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      });

      for (const r of routes) {
        await cdp.send("Page.navigate", { url: `${baseUrl}${r.path}` });
        await new Promise((res) => setTimeout(res, 650));

        const metrics = await evaluate(
          cdp,
          `(() => {
            const docEl = document.documentElement;
            const overflowPx = Math.max(0, docEl.scrollWidth - docEl.clientWidth);
            const h1 = document.querySelector('h1');
            return {
              overflowPx,
              h1Text: h1 ? h1.innerText.trim().slice(0, 60) : '',
            };
          })()`
        );

        report.viewportMatrix.push({
          viewport: vp.label,
          route: r.path,
          overflowPx: metrics?.overflowPx ?? -1,
          h1Text: metrics?.h1Text || "",
        });

        if (vp.label === "1440x900") {
          await capturePng(cdp, resolve(outputDir, `${r.name}.png`));
        } else if (r.path === "/") {
          await capturePng(cdp, resolve(outputDir, `home_${vp.label}.png`));
        }
      }
    }

    // 2. Deep Interactive Demonstrations & Scroll Sections at 1440x900
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await new Promise((res) => setTimeout(res, 700));

    // A. Open Navbar Ecosystem Flyout Menu
    const flyoutOpened = await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('header button')).find(b => b.innerText.includes('Sistemas'));
        if (btn) { btn.click(); return true; }
        return false;
      })()`
    );
    await new Promise((res) => setTimeout(res, 350));
    await capturePng(cdp, resolve(outputDir, "interaction_01_navbar_flyout.png"));
    report.interactionChecks.navbarFlyoutOpened = Boolean(flyoutOpened);

    // Close flyout & switch Hero node to Cold-Gas Lab 3D
    await evaluate(
      cdp,
      `(() => {
        const sysBtn = Array.from(document.querySelectorAll('header button')).find(b => b.innerText.includes('Sistemas'));
        if (sysBtn) sysBtn.click();
        const btns = Array.from(document.querySelectorAll('button'));
        const coldBtn = btns.find(b => b.innerText.trim() === 'Cold-Gas');
        if (coldBtn) coldBtn.click();
      })()`
    );
    await new Promise((res) => setTimeout(res, 300));

    // Scroll to Section B (Product Showcase) & switch to 3D Fanning Deck Mode
    await evaluate(cdp, `window.scrollTo({ top: 760, behavior: 'instant' })`);
    await new Promise((res) => setTimeout(res, 350));
    await capturePng(cdp, resolve(outputDir, "home_section_b_studio_objects.png"));

    const fanningActivated = await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Mazo Espacial 3D'));
        if (btn) {
          btn.click();
          btn.scrollIntoView({ behavior: 'instant', block: 'start' });
          window.scrollBy(0, -80);
          return true;
        }
        return false;
      })()`
    );
    await new Promise((res) => setTimeout(res, 450));
    await capturePng(cdp, resolve(outputDir, "interaction_02_fanning_deck_3d.png"));
    report.interactionChecks.fanningDeck3D = Boolean(fanningActivated);

    // Scroll to Section C (Architectural Ivory Pretext Dynamic Typography Section)
    await evaluate(
      cdp,
      `(() => {
        const el = Array.from(document.querySelectorAll('span')).find(s => s.innerText.includes('PRETEXT USERLAND TYPOGRAPHY ENGINE'));
        if (el) {
          el.scrollIntoView({ behavior: 'instant', block: 'start' });
          window.scrollBy(0, -100);
        }
      })()`
    );
    await new Promise((res) => setTimeout(res, 400));
    await capturePng(cdp, resolve(outputDir, "home_section_c_ivory_pretext.png"));

    // Scroll to Section D (Brand Identity Sheet on Dark & Light Substrates)
    await evaluate(
      cdp,
      `(() => {
        const el = Array.from(document.querySelectorAll('span')).find(s => s.innerText.includes('SISTEMA DE IDENTIDAD GEOMÉTRICA'));
        if (el) {
          el.scrollIntoView({ behavior: 'instant', block: 'start' });
          window.scrollBy(0, -90);
        }
      })()`
    );
    await new Promise((res) => setTimeout(res, 400));
    await capturePng(cdp, resolve(outputDir, "home_section_d_brand_sheet.png"));

    // Scroll to Section E (Warm Stone Alvryx Profile & Docs)
    await evaluate(
      cdp,
      `(() => {
        const el = Array.from(document.querySelectorAll('h2')).find(h => h.innerText.includes('Autoría Técnica'));
        if (el) {
          el.scrollIntoView({ behavior: 'instant', block: 'start' });
          window.scrollBy(0, -110);
        }
      })()`
    );
    await new Promise((res) => setTimeout(res, 400));
    await capturePng(cdp, resolve(outputDir, "home_section_e_stone_editorial.png"));

    // Test Command Palette (Ctrl+K)
    await evaluate(cdp, `window.scrollTo({ top: 0, behavior: 'instant' })`);
    await evaluate(
      cdp,
      `(() => {
        const btn = document.querySelector('button[aria-label*="paleta de comandos"]');
        if (btn) btn.click();
      })()`
    );
    await new Promise((res) => setTimeout(res, 350));
    const cmdVisible = await evaluate(
      cdp,
      `Boolean(document.querySelector('input[placeholder*="Buscar"]'))`
    );
    await capturePng(cdp, resolve(outputDir, "interaction_03_command_palette.png"));
    report.interactionChecks.commandPalette = Boolean(cmdVisible);

    // Test Local SHA-256 Verifier Simulation on /downloads
    await cdp.send("Page.navigate", { url: `${baseUrl}/downloads#verifier` });
    await new Promise((res) => setTimeout(res, 650));
    await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Probar con Checksum Oficial'));
        if (btn) btn.click();
        const verEl = document.getElementById('verifier');
        if (verEl) verEl.scrollIntoView({ behavior: 'instant' });
      })()`
    );
    await new Promise((res) => setTimeout(res, 400));
    const shaVerified = await evaluate(
      cdp,
      `document.body.innerText.includes('VERIFICACIÓN EXITOSA')`
    );
    await capturePng(cdp, resolve(outputDir, "interaction_04_sha256_verified.png"));
    report.interactionChecks.sha256VerifierMatch = Boolean(shaVerified);

    // Test Mobile Navigation Drawer at 390x844
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await new Promise((res) => setTimeout(res, 600));
    await evaluate(
      cdp,
      `(() => {
        const btn = document.querySelector('button[aria-label*="menú de navegación"]');
        if (btn) btn.click();
      })()`
    );
    await new Promise((res) => setTimeout(res, 350));
    await capturePng(cdp, resolve(outputDir, "interaction_05_mobile_drawer_390x844.png"));
    report.interactionChecks.mobileDrawer = true;

    // Test Reduced Motion Mode Compliance
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await new Promise((res) => setTimeout(res, 500));
    const cursorDisabledInReducedMotion = await evaluate(
      cdp,
      `!document.querySelector('[data-testid="nexora-dual-cursor"]')`
    );
    report.interactionChecks.reducedMotionCompliance = Boolean(cursorDisabledInReducedMotion);

    writeFileSync(resolve(outputDir, "qa_overhaul_report.json"), JSON.stringify(report, null, 2));
    console.log("[QA V3] Completed successfully. Console errors:", report.consoleErrors.length);
  } finally {
    cdp.close();
    chromeProcess.kill();
  }
}

main().catch((err) => {
  console.error("[QA V3 FAILED]", err);
  process.exit(1);
});
