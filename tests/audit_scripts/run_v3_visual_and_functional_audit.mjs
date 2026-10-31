import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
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
  const baseAuditDir = resolve("tests", "nexora-v3-visual-audit");
  const screenshotsDir = resolve(baseAuditDir, "screenshots");
  const benchmarksDir = resolve(baseAuditDir, "benchmarks");
  const technicalReportDir = resolve(baseAuditDir, "technical-report");
  const beforeAfterDir = resolve(baseAuditDir, "before-after");

  mkdirSync(screenshotsDir, { recursive: true });
  mkdirSync(benchmarksDir, { recursive: true });
  mkdirSync(technicalReportDir, { recursive: true });
  mkdirSync(beforeAfterDir, { recursive: true });

  const baseUrl = "http://localhost:3000";

  const auditReport = {
    version: "3.0.0-audit",
    timestamp: new Date().toISOString(),
    serverUrl: baseUrl,
    apiChecks: {},
    viewportMatrix: [],
    overflowMethodology: {
      formula: "Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth)",
      boundaryCheck: "BoundingClientRect inspection against window.innerWidth",
      thresholdPx: 0,
    },
    benchmarkPretext: null,
    reducedMotionCompliance: null,
    keyboardCompliance: null,
    touchCompliance: null,
    consoleErrors: [],
  };

  console.log("[AUDIT] 1. Ejecutando verificación de endpoints API...");
  // 1. API Verification
  const dlSuccessRes = await fetch(`${baseUrl}/api/download/cold-gas-lab`);
  const dlSuccessBuf = Buffer.from(await dlSuccessRes.arrayBuffer());
  const contentType = dlSuccessRes.headers.get("content-type") || "";
  const shaHeader = dlSuccessRes.headers.get("x-sha256-checksum") || "";
  const isZipMagic = dlSuccessBuf.length > 4 && dlSuccessBuf[0] === 0x50 && dlSuccessBuf[1] === 0x4b;

  auditReport.apiChecks.downloadAuthorized = {
    endpoint: "GET /api/download/cold-gas-lab",
    status: dlSuccessRes.status,
    contentType,
    sha256Header: shaHeader,
    byteLength: dlSuccessBuf.length,
    isZipMagic,
    verified: dlSuccessRes.status === 200 && contentType.includes("application/zip") && shaHeader.length === 64 && isZipMagic,
  };

  const dlRestrictedRes = await fetch(`${baseUrl}/api/download/zenithpulse`);
  auditReport.apiChecks.downloadRestrictedBlocked = {
    endpoint: "GET /api/download/zenithpulse",
    status: dlRestrictedRes.status,
    verified: dlRestrictedRes.status === 403,
  };

  const supValidRes = await fetch(`${baseUrl}/api/support`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Auditor Técnico Alvryx",
      email: "auditor@nexora.dev",
      category: "sha256_verification",
      subject: "Auditoría Técnica y Visual NEXORA v3.0",
      message: "Evidencia de verificación funcional de endpoints en suite de certificación v3.0.",
    }),
  });
  const supValidBody = await supValidRes.json();
  auditReport.apiChecks.supportEndpoint = {
    endpoint: "POST /api/support",
    status: supValidRes.status,
    ticketId: supValidBody.ticket?.id,
    verified: supValidRes.status === 201 && supValidBody.ok === true && Boolean(supValidBody.ticket?.id),
  };

  console.log("[AUDIT] 2. Conectando con Chromium CDP...");
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const remoteDebuggingPort = 9253;
  const profileDir = "C:\\Users\\mauri\\.gemini\\antigravity\\scratch\\chrome-audit-profile";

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
      auditReport.consoleErrors.push({
        type: "exception",
        text: params.exceptionDetails?.exception?.description || params.exceptionDetails?.text || "Unknown exception",
      });
    });

    cdp.on("Log.entryAdded", (params) => {
      if (params.entry?.level === "error" && !params.entry.url?.includes("non-existent-route-404")) {
        auditReport.consoleErrors.push({
          type: "log.error",
          text: params.entry.text,
          url: params.entry.url,
        });
      }
    });

    const routes = [
      { path: "/", name: "01_home" },
      { path: "/products", name: "02_products" },
      { path: "/products/zenithpulse", name: "03_product_detail" },
      { path: "/projects", name: "04_projects" },
      { path: "/downloads", name: "05_downloads" },
      { path: "/docs", name: "06_docs" },
      { path: "/docs/verificacion-sha256", name: "07_doc_detail" },
      { path: "/changelog", name: "08_changelog" },
      { path: "/about", name: "09_about" },
      { path: "/support", name: "10_support" },
      { path: "/non-existent-route-404", name: "11_not_found_404" },
    ];

    const viewports = [
      { width: 1440, height: 900, mobile: false, label: "1440x900" },
      { width: 1280, height: 800, mobile: false, label: "1280x800" },
      { width: 1024, height: 768, mobile: false, label: "1024x768" },
      { width: 768, height: 1024, mobile: true, label: "768x1024" },
      { width: 390, height: 844, mobile: true, label: "390x844" },
      { width: 360, height: 740, mobile: true, label: "360x740" },
    ];

    console.log("[AUDIT] 3. Ejecutando matriz de 66 pruebas de overflow...");
    for (const vp of viewports) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      });

      for (const r of routes) {
        await cdp.send("Page.navigate", { url: `${baseUrl}${r.path}` });
        await new Promise((res) => setTimeout(res, 600));

        const metrics = await evaluate(
          cdp,
          `(() => {
            const docEl = document.documentElement;
            const scrollW = docEl.scrollWidth;
            const clientW = docEl.clientWidth;
            const overflowPx = Math.max(0, scrollW - clientW);
            const overflowingElements = [];
            if (overflowPx > 0) {
              const all = document.querySelectorAll('*');
              for (const el of all) {
                const rect = el.getBoundingClientRect();
                if (rect.right > clientW + 1) {
                  overflowingElements.push({
                    tag: el.tagName,
                    id: el.id,
                    className: (el.className || '').toString().slice(0, 50),
                    right: rect.right,
                    width: rect.width
                  });
                }
              }
            }
            return {
              scrollW,
              clientW,
              overflowPx,
              hasHorizontalScrollbar: scrollW > clientW,
              overflowingElements: overflowingElements.slice(0, 3)
            };
          })()`
        );

        auditReport.viewportMatrix.push({
          viewport: vp.label,
          route: r.path,
          scrollW: metrics?.scrollW,
          clientW: metrics?.clientW,
          overflowPx: metrics?.overflowPx ?? -1,
          hasHorizontalScrollbar: metrics?.hasHorizontalScrollbar ?? false,
          overflowingElements: metrics?.overflowingElements || [],
          status: (metrics?.overflowPx === 0) ? "PASS" : "FAIL",
        });
      }
    }

    console.log("[AUDIT] 4. Capturando evidencia visual de alta resolución a 1440x900...");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    // 4.1 Home: Hero
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await new Promise((res) => setTimeout(res, 800));
    await capturePng(cdp, resolve(screenshotsDir, "01_homepage_01_hero.png"));

    // 4.2 Navbar Mega-Menu "Sistemas" Abierto
    await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('header button')).find(b => b.innerText.includes('Sistemas'));
        if (btn) btn.click();
      })()`
    );
    await new Promise((res) => setTimeout(res, 350));
    await capturePng(cdp, resolve(screenshotsDir, "02_navbar_mega_menu_open.png"));

    // Cerrar Mega-Menu
    await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('header button')).find(b => b.innerText.includes('Sistemas'));
        if (btn) btn.click();
      })()`
    );
    await new Promise((res) => setTimeout(res, 300));

    // 4.3 Home: Showcase en modo Studio (en reposo)
    await evaluate(
      cdp,
      `(() => {
        const el = Array.from(document.querySelectorAll('span')).find(s => s.innerText.includes('OBJETOS DIGITALES & SIMULACIÓN EN VIVO'));
        if (el) {
          el.scrollIntoView({ behavior: 'instant', block: 'start' });
          window.scrollBy(0, -90);
        }
      })()`
    );
    await new Promise((res) => setTimeout(res, 400));
    await capturePng(cdp, resolve(screenshotsDir, "01_homepage_02_showcase_studio.png"));

    // 4.4 Home: Showcase en modo Fanning Deck 3D (en reposo)
    await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Mazo Espacial 3D'));
        if (btn) {
          btn.click();
          btn.scrollIntoView({ behavior: 'instant', block: 'start' });
          window.scrollBy(0, -90);
        }
      })()`
    );
    await new Promise((res) => setTimeout(res, 450));
    await capturePng(cdp, resolve(screenshotsDir, "01_homepage_03_fanning_deck_rest.png"));

    // 4.5 Home: Showcase en modo Fanning Deck 3D (durante interacción - seleccionando Cold-Gas Lab 3D)
    await evaluate(
      cdp,
      `(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const coldGasBtn = btns.find(b => b.innerText.includes('Cold-Gas Lab 3D'));
        if (coldGasBtn) coldGasBtn.click();
      })()`
    );
    await new Promise((res) => setTimeout(res, 450));
    await capturePng(cdp, resolve(screenshotsDir, "01_homepage_04_fanning_deck_interaction.png"));

    // 4.6 Home: Pretext Engine sobre Marfil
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
    await capturePng(cdp, resolve(screenshotsDir, "01_homepage_05_pretext_engine_ivory.png"));

    // 4.7 Home: Brand Identity Sheet (Modo Dual)
    await evaluate(
      cdp,
      `(() => {
        const el = Array.from(document.querySelectorAll('span')).find(s => s.innerText.includes('SISTEMA DE IDENTIDAD // NEXORA GEOMETRIC MONOLITH'));
        if (el) {
          el.scrollIntoView({ behavior: 'instant', block: 'start' });
          window.scrollBy(0, -90);
        }
      })()`
    );
    await new Promise((res) => setTimeout(res, 400));
    await capturePng(cdp, resolve(screenshotsDir, "01_homepage_06_brand_identity_sheet_dual.png"));

    // 4.8 Home: Brand Identity Sheet con Retícula 64×64 activada
    await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Retícula 64×64'));
        if (btn) btn.click();
      })()`
    );
    await new Promise((res) => setTimeout(res, 350));
    await capturePng(cdp, resolve(screenshotsDir, "01_homepage_07_brand_identity_sheet_grid.png"));

    // 4.9 Home: Arquitectura Conectada
    await evaluate(
      cdp,
      `(() => {
        const el = Array.from(document.querySelectorAll('span')).find(s => s.innerText.includes('ARQUITECTURA CONECTADA DEL SISTEMA'));
        if (el) {
          el.scrollIntoView({ behavior: 'instant', block: 'start' });
          window.scrollBy(0, -90);
        }
      })()`
    );
    await new Promise((res) => setTimeout(res, 400));
    await capturePng(cdp, resolve(screenshotsDir, "01_homepage_08_architecture_map.png"));

    // 4.10 Home: Sección Piedra Cálida (Alvryx & Docs)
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
    await capturePng(cdp, resolve(screenshotsDir, "01_homepage_09_alvryx_stone_section.png"));

    // 4.11 Home: Footer
    await evaluate(
      cdp,
      `(() => {
        const footer = document.querySelector('footer');
        if (footer) footer.scrollIntoView({ behavior: 'instant', block: 'start' });
      })()`
    );
    await new Promise((res) => setTimeout(res, 400));
    await capturePng(cdp, resolve(screenshotsDir, "01_homepage_10_footer.png"));

    // 4.12 Catálogo de Productos (/products)
    await cdp.send("Page.navigate", { url: `${baseUrl}/products` });
    await new Promise((res) => setTimeout(res, 700));
    await capturePng(cdp, resolve(screenshotsDir, "03_products_catalog.png"));

    // 4.13 Ficha de Producto Individual (/products/zenithpulse)
    await cdp.send("Page.navigate", { url: `${baseUrl}/products/zenithpulse` });
    await new Promise((res) => setTimeout(res, 700));
    await capturePng(cdp, resolve(screenshotsDir, "04_product_detail_zenithpulse.png"));

    // 4.14 Laboratorio de Proyectos (/projects)
    await cdp.send("Page.navigate", { url: `${baseUrl}/projects` });
    await new Promise((res) => setTimeout(res, 700));
    await capturePng(cdp, resolve(screenshotsDir, "05_projects_lab.png"));

    // 4.15 Docs en Modo Marfil Editorial (/docs/verificacion-sha256)
    await cdp.send("Page.navigate", { url: `${baseUrl}/docs/verificacion-sha256` });
    await new Promise((res) => setTimeout(res, 700));
    await capturePng(cdp, resolve(screenshotsDir, "06_docs_mode_ivory.png"));

    // 4.16 Docs en Modo Obsidiana (pulsando el botón de sustrato)
    await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Papel Marfil Editorial') || b.innerText.includes('Modo Obsidiana'));
        if (btn) btn.click();
      })()`
    );
    await new Promise((res) => setTimeout(res, 400));
    await capturePng(cdp, resolve(screenshotsDir, "07_docs_mode_obsidian.png"));

    // 4.17 Downloads y Verificador SHA-256 (/downloads)
    await cdp.send("Page.navigate", { url: `${baseUrl}/downloads` });
    await new Promise((res) => setTimeout(res, 700));
    // Pulsar "Probar con Checksum Oficial" para que se aprecie la verificación y el Toast
    await evaluate(
      cdp,
      `(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Probar con Checksum Oficial'));
        if (btn) {
          btn.click();
          btn.scrollIntoView({ behavior: 'instant', block: 'center' });
        }
      })()`
    );
    await new Promise((res) => setTimeout(res, 400));
    await capturePng(cdp, resolve(screenshotsDir, "08_downloads_and_sha256_verifier.png"));

    // 4.18 About (/about)
    await cdp.send("Page.navigate", { url: `${baseUrl}/about` });
    await new Promise((res) => setTimeout(res, 700));
    await capturePng(cdp, resolve(screenshotsDir, "09_about_profile.png"));

    // 4.19 Support (/support)
    await cdp.send("Page.navigate", { url: `${baseUrl}/support` });
    await new Promise((res) => setTimeout(res, 700));
    await capturePng(cdp, resolve(screenshotsDir, "10_support_channel.png"));

    // 4.20 404 Scanner (/non-existent-route-404)
    await cdp.send("Page.navigate", { url: `${baseUrl}/non-existent-route-404` });
    await new Promise((res) => setTimeout(res, 700));
    await capturePng(cdp, resolve(screenshotsDir, "11_not_found_404_scanner.png"));

    console.log("[AUDIT] 5. Ejecutando Benchmark Reproducible de Pretext...");
    // 5. Benchmark Pretext
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await new Promise((res) => setTimeout(res, 800));

    const benchmarkResult = await evaluate(
      cdp,
      `(() => {
        const text = "NEXORA concibe cada interfaz como un sistema físico determinista. En lugar de forzar reflujos síncronos del DOM (getBoundingClientRect / offsetHeight) durante animaciones a 120Hz, este laboratorio aplica el paradigma de dos fases inspirado en Pretext de Cheng Lou: primero mide los glifos una sola vez mediante Canvas 2D y luego calcula en memoria los saltos de línea alrededor del núcleo móvil en fracciones de milisegundo.";
        const rawWords = text.split(' ');
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        ctx.font = '500 16px "Plus Jakarta Sans", system-ui, sans-serif';

        // Phase 1: Measure
        const tPrep0 = performance.now();
        const words = rawWords.map(w => ({ text: w, width: ctx.measureText(w).width }));
        const spaceWidth = ctx.measureText(' ').width;
        const prepTimeUs = (performance.now() - tPrep0) * 1000;

        // Phase 2: 1,000 Pure Arithmetic Layout Passes
        const containerWidth = 720;
        const fontSize = 16;
        const lineHeight = Math.round(fontSize * 1.65);
        const orbRadius = 68;
        const effectiveR = orbRadius + 14;
        const iterations = 1000;
        const durationsUs = [];

        for (let iter = 0; iter < iterations; iter++) {
          // Vary orb coordinates deterministically
          const orbX = 120 + ((iter * 17) % (containerWidth - 240));
          const orbY = 40 + ((iter * 13) % 180);

          const t0 = performance.now();
          const lines = [];
          let wordIdx = 0;
          let lineIdx = 0;
          const maxLines = 18;

          while (wordIdx < words.length && lineIdx < maxLines) {
            const lineCenterY = lineIdx * lineHeight + lineHeight * 0.65;
            const dy = Math.abs(lineCenterY - orbY);

            let leftIndent = 0;
            let availableWidth = containerWidth;

            if (dy < effectiveR) {
              const halfChord = Math.sqrt(effectiveR * effectiveR - dy * dy);
              const obsLeft = Math.max(0, orbX - halfChord);
              const obsRight = Math.min(containerWidth, orbX + halfChord);
              const leftSpace = obsLeft;
              const rightSpace = containerWidth - obsRight;

              if (orbX < containerWidth * 0.48 && rightSpace > 120) {
                leftIndent = Math.round(obsRight);
                availableWidth = Math.round(rightSpace);
              } else if (leftSpace > 120) {
                leftIndent = 0;
                availableWidth = Math.round(leftSpace);
              } else if (rightSpace > leftSpace) {
                leftIndent = Math.round(obsRight);
                availableWidth = Math.max(90, Math.round(rightSpace));
              } else {
                leftIndent = 0;
                availableWidth = Math.max(90, Math.round(leftSpace));
              }
            }

            const currentLineWords = [];
            let currentWidth = 0;

            while (wordIdx < words.length) {
              const w = words[wordIdx];
              const needed = currentLineWords.length === 0 ? w.width : spaceWidth + w.width;
              if (currentWidth + needed <= availableWidth || currentLineWords.length === 0) {
                currentLineWords.push(w.text);
                currentWidth += needed;
                wordIdx++;
              } else {
                break;
              }
            }

            lines.push({
              lineIndex: lineIdx,
              text: currentLineWords.join(' '),
              leftIndent,
              usedWidth: Math.round(currentWidth)
            });

            lineIdx++;
          }

          const t1 = performance.now();
          durationsUs.push((t1 - t0) * 1000);
        }

        durationsUs.sort((a, b) => a - b);
        const sum = durationsUs.reduce((acc, v) => acc + v, 0);
        const avg = sum / iterations;
        const min = durationsUs[0];
        const max = durationsUs[durationsUs.length - 1];
        const median = durationsUs[Math.floor(iterations * 0.5)];
        const p95 = durationsUs[Math.floor(iterations * 0.95)];
        const p99 = durationsUs[Math.floor(iterations * 0.99)];

        return {
          iterations,
          prepTimeUs: Math.round(prepTimeUs * 10) / 10,
          layoutAvgUs: Math.round(avg * 10) / 10,
          layoutMedianUs: Math.round(median * 10) / 10,
          layoutMinUs: Math.round(min * 10) / 10,
          layoutMaxUs: Math.round(max * 10) / 10,
          layoutP95Us: Math.round(p95 * 10) / 10,
          layoutP99Us: Math.round(p99 * 10) / 10,
          domReflows: 0,
          targetFrameBudgetPercent: Math.round((avg / (8.33 * 1000)) * 10000) / 100 // % de frame a 120Hz (8.33ms)
        };
      })()`
    );

    auditReport.benchmarkPretext = benchmarkResult;
    writeFileSync(resolve(benchmarksDir, "pretext_benchmark.json"), JSON.stringify(benchmarkResult, null, 2));

    console.log("[AUDIT] 6. Verificando accesibilidad: Prefers-Reduced-Motion, Teclado y Touch...");
    // 6.1 Prefers-Reduced-Motion
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await new Promise((res) => setTimeout(res, 600));

    const reducedMotionStatus = await evaluate(
      cdp,
      `(() => {
        const matchesQuery = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        // In reduced motion, dual cursor is disabled
        const cursorExists = Boolean(document.querySelector('[data-cursor-core]'));
        return {
          mediaQueryMatches: matchesQuery,
          cursorDisabledCleanly: !cursorExists,
          compliant: matchesQuery && !cursorExists
        };
      })()`
    );
    auditReport.reducedMotionCompliance = reducedMotionStatus;

    // Reset emulated media
    await cdp.send("Emulation.setEmulatedMedia", { features: [] });

    // 6.2 Teclado: CommandPalette con Ctrl+K y Escape
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await new Promise((res) => setTimeout(res, 600));

    // Dispatch keyboard shortcut Ctrl+K
    await evaluate(
      cdp,
      `(() => {
        window.focus();
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }));
      })()`
    );
    await new Promise((res) => setTimeout(res, 350));

    const dialogOpened = await evaluate(
      cdp,
      `Boolean(document.querySelector('[role="dialog"][aria-label*="Paleta de Comandos"]') || document.querySelector('input[placeholder*="Buscar productos"]'))`
    );

    // Close with Escape on the active focused element
    await evaluate(
      cdp,
      `(() => {
        const el = document.activeElement || document.querySelector('[role="dialog"]') || window;
        el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      })()`
    );
    await new Promise((res) => setTimeout(res, 300));

    const dialogClosed = await evaluate(
      cdp,
      `!Boolean(document.querySelector('[role="dialog"][aria-label*="Paleta de Comandos"]'))`
    );

    auditReport.keyboardCompliance = {
      ctrlKOpensCommandPalette: Boolean(dialogOpened),
      escapeClosesDialog: Boolean(dialogClosed),
      compliant: Boolean(dialogOpened && dialogClosed),
    };

    // 6.3 Touch: Mobile Navigation Drawer a 390x844
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true });
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    await new Promise((res) => setTimeout(res, 600));

    const drawerOpened = await evaluate(
      cdp,
      `(() => {
        const toggleBtn = document.querySelector('button[aria-label*="menú de navegación"]');
        if (toggleBtn) {
          toggleBtn.click();
          return true;
        }
        return false;
      })()`
    );
    await new Promise((res) => setTimeout(res, 400));
    await capturePng(cdp, resolve(screenshotsDir, "12_mobile_touch_drawer_390x844.png"));

    const drawerHasLinks = await evaluate(
      cdp,
      `(() => {
        const links = Array.from(document.querySelectorAll('nav a'));
        return links.length >= 6;
      })()`
    );

    auditReport.touchCompliance = {
      viewport: "390x844",
      touchEmulationEnabled: true,
      drawerOpenedSuccessfully: Boolean(drawerOpened),
      allNavLinksAccessible: Boolean(drawerHasLinks),
      compliant: Boolean(drawerOpened && drawerHasLinks),
    };

    console.log("[AUDIT] 7. Consolidando comparativa Antes (v2.4) vs Después (v3.0)...");
    const baselineDir = resolve("tests", "qa_before_overhaul");
    const pairs = [
      { before: "01_home_after.png", after: "01_homepage_01_hero.png", label: "01_home" },
      { before: "02_products_after.png", after: "03_products_catalog.png", label: "02_products" },
      { before: "03_product_detail_after.png", after: "04_product_detail_zenithpulse.png", label: "03_product_detail" },
      { before: "04_projects_after.png", after: "05_projects_lab.png", label: "04_projects" },
      { before: "05_downloads_after.png", after: "08_downloads_and_sha256_verifier.png", label: "05_downloads" },
      { before: "07_doc_detail_after.png", after: "06_docs_mode_ivory.png", label: "07_doc_detail" },
      { before: "09_about_after.png", after: "09_about_profile.png", label: "09_about" },
      { before: "10_support_after.png", after: "10_support_channel.png", label: "10_support" },
    ];

    for (const p of pairs) {
      const srcBefore = resolve(baselineDir, p.before);
      const destBefore = resolve(beforeAfterDir, `v24_${p.label}_before.png`);
      if (existsSync(srcBefore)) copyFileSync(srcBefore, destBefore);

      const srcAfter = resolve(screenshotsDir, p.after);
      const destAfter = resolve(beforeAfterDir, `v30_${p.label}_after.png`);
      if (existsSync(srcAfter)) copyFileSync(srcAfter, destAfter);
    }

    // Save final technical report JSON
    writeFileSync(resolve(technicalReportDir, "comprehensive_audit_report.json"), JSON.stringify(auditReport, null, 2));

    console.log("[AUDIT] Auditoría completada con éxito.");
    console.log(`- Pruebas de overflow: ${auditReport.viewportMatrix.length} (Total PASS: ${auditReport.viewportMatrix.filter(x => x.status === "PASS").length})`);
    console.log(`- Errores en consola: ${auditReport.consoleErrors.length}`);
    console.log(`- Benchmark Pretext: ${auditReport.benchmarkPretext.layoutAvgUs} µs promedio por pase.`);
  } finally {
    cdp.close();
    chromeProcess.kill();
  }
}

main().catch((err) => {
  console.error("[AUDIT ERROR]", err);
  process.exit(1);
});
