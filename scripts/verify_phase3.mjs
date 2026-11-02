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
  const remoteDebuggingPort = 9227;
  const profileDir = "C:\\Users\\mauri\\AppData\\Local\\Temp\\nexora_verify_p3_profile";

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

  const auditReport = {
    timestamp: new Date().toISOString(),
    desktop: {},
    mobile: {},
    accessibility: {},
  };

  console.log("=== INICIANDO AUDITORÍA FASE 3: NAVEGACIÓN DESKTOP + MOBILE ===");

  // 1. DESKTOP 1440x900
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await cdp.send("Page.navigate", { url: "http://localhost:3000/products" });
  await sleep(2000);

  // Evaluar estilos de Header Desktop
  const headerAudit = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const header = document.querySelector('header');
        if (!header) return { error: 'No header found' };
        const cs = window.getComputedStyle(header);
        const nav = header.querySelector('nav[aria-label="Navegación Principal Desktop"]');
        const links = nav ? Array.from(nav.querySelectorAll('a')).map(a => ({
          href: a.getAttribute('href'),
          text: a.innerText.replace(/\\n/g, ' ').trim(),
          ariaCurrent: a.getAttribute('aria-current'),
          isCurrent: a.getAttribute('aria-current') === 'page'
        })) : [];

        return {
          position: cs.position,
          backdropFilter: cs.backdropFilter || cs.webkitBackdropFilter,
          backgroundColor: cs.backgroundColor,
          borderBottomWidth: cs.borderBottomWidth,
          borderBottomColor: cs.borderBottomColor,
          zIndex: cs.zIndex,
          hasGlassClass: header.classList.contains('glass-ios-dark'),
          desktopLinksCount: links.length,
          links: links,
          hasActivePill: !!header.querySelector('nav span.bg-surface-ivory')
        };
      })()
    `,
    returnByValue: true,
  });

  auditReport.desktop.header = headerAudit.result.value;
  console.log("Auditoría Desktop Header:", JSON.stringify(auditReport.desktop.header, null, 2));

  // Captura Desktop Normal
  const shotDesktop = await cdp.send("Page.captureScreenshot", { format: "png" });
  const pathDesktop = resolve(artifactsDir, "v34_fase3_desktop_navbar_1440x900.png");
  writeFileSync(pathDesktop, Buffer.from(shotDesktop.data, "base64"));
  console.log(`[CAPTURA DESKTOP NAVBAR]: ${pathDesktop}`);

  // Simular scroll para verificar estado comprimido y sombra
  await cdp.send("Runtime.evaluate", {
    expression: `window.scrollTo({ top: 300, behavior: 'instant' });`,
  });
  await sleep(400);

  const shotDesktopScrolled = await cdp.send("Page.captureScreenshot", { format: "png" });
  const pathDesktopScrolled = resolve(artifactsDir, "v34_fase3_desktop_scrolled_1440x900.png");
  writeFileSync(pathDesktopScrolled, Buffer.from(shotDesktopScrolled.data, "base64"));
  console.log(`[CAPTURA DESKTOP SCROLLED]: ${pathDesktopScrolled}`);

  // Desplegar Flyout Sistemas
  await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const btn = document.querySelector('button[aria-label="Desplegar nodos activos del ecosistema"]');
        if (btn) btn.click();
      })()
    `,
  });
  await sleep(600);

  const shotDropdown = await cdp.send("Page.captureScreenshot", { format: "png" });
  const pathDropdown = resolve(artifactsDir, "v34_fase3_desktop_ecosystem_dropdown_1440x900.png");
  writeFileSync(pathDropdown, Buffer.from(shotDropdown.data, "base64"));
  console.log(`[CAPTURA DESKTOP DROPDOWN]: ${pathDropdown}`);

  // 2. MOBILE 390x844
  console.log("Configurando viewport móvil 390x844...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });

  await cdp.send("Page.navigate", { url: "http://localhost:3000/products" });
  await sleep(2000);

  // Evaluar Bottom Navigation Bar
  const mobileAudit = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const bottomNav = document.querySelector('nav[aria-label="Navegación inferior móvil"]');
        if (!bottomNav) return { error: 'No bottom nav found' };
        const cs = window.getComputedStyle(bottomNav);
        const rect = bottomNav.getBoundingClientRect();
        
        // Evaluar todas las áreas de toque (targets)
        const interactiveElements = Array.from(bottomNav.querySelectorAll('a, button'));
        const touchTargets = interactiveElements.map(el => {
          const r = el.getBoundingClientRect();
          return {
            tag: el.tagName.toLowerCase(),
            text: el.innerText.trim(),
            href: el.getAttribute('href') || null,
            ariaLabel: el.getAttribute('aria-label') || null,
            ariaCurrent: el.getAttribute('aria-current') || null,
            width: Math.round(r.width),
            height: Math.round(r.height),
            satisfiesMinTarget44px: r.height >= 44 && r.width >= 44
          };
        });

        // Verificar que el body tenga padding inferior para evitar solapamiento
        const bodyCs = window.getComputedStyle(document.body);

        return {
          position: cs.position,
          bottom: cs.bottom,
          hasGlassClass: bottomNav.classList.contains('glass-ios-dark'),
          backdropFilter: cs.backdropFilter || cs.webkitBackdropFilter,
          rect: {
            top: Math.round(rect.top),
            bottom: Math.round(rect.bottom),
            height: Math.round(rect.height),
            width: Math.round(rect.width)
          },
          bodyPaddingBottom: bodyCs.paddingBottom,
          touchTargetsCount: touchTargets.length,
          touchTargets: touchTargets,
          allTargetsPassWCAG44px: touchTargets.every(t => t.satisfiesMinTarget44px)
        };
      })()
    `,
    returnByValue: true,
  });

  auditReport.mobile.dock = mobileAudit.result.value;
  console.log("Auditoría Mobile Dock:", JSON.stringify(auditReport.mobile.dock, null, 2));

  // Captura Mobile con Dock Inferior
  const shotMobile = await cdp.send("Page.captureScreenshot", { format: "png" });
  const pathMobile = resolve(artifactsDir, "v34_fase3_mobile_bottom_dock_390x844.png");
  writeFileSync(pathMobile, Buffer.from(shotMobile.data, "base64"));
  console.log(`[CAPTURA MOBILE DOCK]: ${pathMobile}`);

  // 3. ABRIR PANEL TÁCTIL (TOUCH DRAWER)
  console.log("Abriendo panel táctil móvil...");
  await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const moreBtn = document.querySelector('button[aria-label="Abrir panel táctil del ecosistema"]');
        if (moreBtn) moreBtn.click();
      })()
    `,
  });
  await sleep(700);

  // Evaluar Touch Drawer
  const drawerAudit = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const drawer = document.querySelector('aside[role="dialog"]');
        if (!drawer) return { error: 'No drawer found' };
        const cs = window.getComputedStyle(drawer);
        const rect = drawer.getBoundingClientRect();

        const drawerLinks = Array.from(drawer.querySelectorAll('a, button')).map(el => {
          const r = el.getBoundingClientRect();
          return {
            tag: el.tagName.toLowerCase(),
            text: el.innerText.replace(/\\n/g, ' ').trim().slice(0, 30),
            height: Math.round(r.height),
            width: Math.round(r.width),
            satisfies44px: r.height >= 44
          };
        });

        return {
          isVisible: rect.height > 0 && rect.top < 844,
          rect: {
            top: Math.round(rect.top),
            height: Math.round(rect.height),
            width: Math.round(rect.width)
          },
          backdropFilter: cs.backdropFilter || cs.webkitBackdropFilter,
          hasAriaModal: drawer.getAttribute('aria-modal') === 'true',
          hasAriaLabel: !!drawer.getAttribute('aria-label'),
          drawerElementsCount: drawerLinks.length,
          allLinksSatisfy44px: drawerLinks.every(l => l.satisfies44px),
          sampleElements: drawerLinks.slice(0, 6)
        };
      })()
    `,
    returnByValue: true,
  });

  auditReport.mobile.drawer = drawerAudit.result.value;
  console.log("Auditoría Touch Drawer:", JSON.stringify(auditReport.mobile.drawer, null, 2));

  // Captura Mobile con Touch Drawer Abierto
  const shotDrawer = await cdp.send("Page.captureScreenshot", { format: "png" });
  const pathDrawer = resolve(artifactsDir, "v34_fase3_mobile_touch_drawer_390x844.png");
  writeFileSync(pathDrawer, Buffer.from(shotDrawer.data, "base64"));
  console.log(`[CAPTURA MOBILE TOUCH DRAWER]: ${pathDrawer}`);

  // Guardar reporte de auditoría JSON
  const reportPath = resolve(artifactsDir, "v34_fase3_navigation_audit.json");
  writeFileSync(reportPath, JSON.stringify(auditReport, null, 2));
  console.log(`[REPORTE AUDITORÍA JSON]: ${reportPath}`);

  cdp.close();
  chromeProcess.kill();
  console.log("=== VERIFICACIÓN FASE 3 COMPLETADA CON ÉXITO ===");
}

main().catch((err) => {
  console.error("Error en script de verificación:", err);
  process.exit(1);
});
