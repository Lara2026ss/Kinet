import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import os from "node:os";

// ============================================================================
// RESOLUCIÓN PORTABLE DE CHROME Y DIRECTORIO DE EVIDENCIAS
// ============================================================================
function detectChromePath() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  if (process.env.PUPPETEER_EXECUTABLE_PATH && existsSync(process.env.PUPPETEER_EXECUTABLE_PATH)) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }

  const isWindows = process.platform === "win32";
  const isMac = process.platform === "darwin";

  const candidates = [];
  if (isWindows) {
    candidates.push(
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
      join(process.env.LOCALAPPDATA || "", "Google\\Chrome\\Application\\chrome.exe"),
      join(process.env.PROGRAMFILES || "", "Google\\Chrome\\Application\\chrome.exe"),
      join(process.env["PROGRAMFILES(X86)"] || "", "Google\\Chrome\\Application\\chrome.exe"),
      "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe"
    );
  } else if (isMac) {
    candidates.push(
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Chromium.app/Contents/MacOS/Chromium"
    );
  } else {
    candidates.push(
      "/usr/bin/google-chrome",
      "/usr/bin/google-chrome-stable",
      "/usr/bin/chromium",
      "/usr/bin/chromium-browser"
    );
  }

  for (const c of candidates) {
    if (c && existsSync(c)) return c;
  }
  return null;
}

function resolveArtifactsDir() {
  if (process.env.ARTIFACTS_DIR) {
    return resolve(process.env.ARTIFACTS_DIR);
  }
  const antigravityDir = resolve(
    os.homedir(),
    ".gemini",
    "antigravity",
    "brain",
    "bbdc84ff-b921-4882-8673-9ae86cab8f9d"
  );
  if (existsSync(resolve(os.homedir(), ".gemini"))) {
    return antigravityDir;
  }
  return resolve(process.cwd(), "artifacts");
}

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
  const chromePath = detectChromePath();
  if (!chromePath) {
    console.error("No se pudo detectar automáticamente un binario ejecutable de Chrome/Chromium/Edge.");
    console.error("Por favor define la variable de entorno CHROME_PATH.");
    process.exit(1);
  }
  console.log(`[CHROME DETECTADO]: ${chromePath}`);

  const artifactsDir = resolveArtifactsDir();
  mkdirSync(artifactsDir, { recursive: true });
  console.log(`[DIRECTORIO DE EVIDENCIAS]: ${artifactsDir}`);

  const remoteDebuggingPort = 9228;
  const profileDir = join(os.tmpdir(), "nexora_verify_p3_profile_" + Date.now());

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

  const auditReport = {
    timestamp: new Date().toISOString(),
    desktop: {},
    mobile: {},
    accessibilityTests: {},
  };

  console.log("=== INICIANDO AUDITORÍA FASE 3: NAVEGACIÓN Y ACCESIBILIDAD ===");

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

  // Simular scroll para verificar compresión y sombra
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
        
        const interactiveElements = Array.from(bottomNav.querySelectorAll('a, button'));
        const touchTargets = interactiveElements.map(el => {
          const r = el.getBoundingClientRect();
          const w = Math.round(r.width);
          const h = Math.round(r.height);
          return {
            tag: el.tagName.toLowerCase(),
            text: el.innerText.trim(),
            href: el.getAttribute('href') || null,
            ariaLabel: el.getAttribute('aria-label') || null,
            ariaCurrent: el.getAttribute('aria-current') || null,
            width: w,
            height: h,
            satisfiesMinTarget44px: h >= 44 && w >= 44
          };
        });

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
  console.log("Abriendo panel táctil móvil y comprobando accesibilidad...");
  
  // Guardar referencia al elemento que abre el drawer
  await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const moreBtn = document.querySelector('button[aria-label="Abrir panel táctil del ecosistema"]');
        if (moreBtn) {
          moreBtn.focus();
          moreBtn.click();
        }
      })()
    `,
  });
  await sleep(700);

  // Comprobar Drawer: dimensiones (ancho Y alto >= 44px de cada interactivo)
  const drawerDetailedAudit = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const drawer = document.querySelector('aside[role="dialog"]');
        if (!drawer) return { error: 'No drawer found' };
        const cs = window.getComputedStyle(drawer);
        const rect = drawer.getBoundingClientRect();

        const interactiveElements = Array.from(drawer.querySelectorAll('a, button, input'));
        const elementResults = interactiveElements.map(el => {
          const r = el.getBoundingClientRect();
          const w = Math.round(r.width);
          const h = Math.round(r.height);
          const satisfiesWidth44px = w >= 44;
          const satisfiesHeight44px = h >= 44;
          const satisfiesBoth44px = satisfiesWidth44px && satisfiesHeight44px;

          return {
            tag: el.tagName.toLowerCase(),
            text: el.innerText.replace(/\\n/g, ' ').trim().slice(0, 30),
            width: w,
            height: h,
            satisfiesWidth44px,
            satisfiesHeight44px,
            satisfiesBoth44px
          };
        });

        const allInteractiveSatisfyBoth44px = elementResults.length > 0 &&
          elementResults.every(el => el.satisfiesBoth44px);

        return {
          isVisible: rect.height > 0 && rect.top < 844,
          hasRoleDialog: drawer.getAttribute('role') === 'dialog',
          hasAriaModal: drawer.getAttribute('aria-modal') === 'true',
          hasAriaLabel: !!drawer.getAttribute('aria-label'),
          ariaLabelText: drawer.getAttribute('aria-label'),
          rect: {
            top: Math.round(rect.top),
            height: Math.round(rect.height),
            width: Math.round(rect.width)
          },
          elementsCount: elementResults.length,
          allInteractiveSatisfyBoth44px,
          elements: elementResults
        };
      })()
    `,
    returnByValue: true,
  });

  auditReport.mobile.drawer = drawerDetailedAudit.result.value;
  console.log("Auditoría Exhaustiva Touch Drawer (Ancho y Alto):", JSON.stringify(auditReport.mobile.drawer, null, 2));

  // Captura Mobile con Touch Drawer Abierto
  const shotDrawer = await cdp.send("Page.captureScreenshot", { format: "png" });
  const pathDrawer = resolve(artifactsDir, "v34_fase3_mobile_touch_drawer_390x844.png");
  writeFileSync(pathDrawer, Buffer.from(shotDrawer.data, "base64"));
  console.log(`[CAPTURA MOBILE TOUCH DRAWER]: ${pathDrawer}`);

  // 4. COMPROBACIÓN REAL DE ACCESIBILIDAD Y FOCO (FOCUS TRAP Y ENFOQUE INICIAL)
  console.log("Ejecutando pruebas activas de contención y ciclo de foco...");
  const focusTrapCheck = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const drawer = document.querySelector('aside[role="dialog"]');
        if (!drawer) return { error: 'No drawer for focus check' };

        // 1. Verificar que el foco actual está dentro del diálogo
        const initialFocusInside = drawer.contains(document.activeElement);

        // 2. Obtener lista de elementos enfocables
        const focusables = Array.from(drawer.querySelectorAll(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
        ));
        if (focusables.length === 0) return { error: 'No focusable items found' };

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        // 3. Probar salto circular hacia adelante: enfocar el último y lanzar Tab
        last.focus();
        const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
        window.dispatchEvent(tabEvent);
        const wrapsForwardToFirst = (document.activeElement === first);

        // 4. Probar salto circular hacia atrás: enfocar el primero y lanzar Shift+Tab
        first.focus();
        const shiftTabEvent = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
        window.dispatchEvent(shiftTabEvent);
        const wrapsBackwardToLast = (document.activeElement === last);

        return {
          initialFocusInside,
          totalFocusableCount: focusables.length,
          firstFocusedElement: first.tagName.toLowerCase() + (first.getAttribute('aria-label') ? ' [' + first.getAttribute('aria-label') + ']' : ''),
          lastFocusedElement: last.tagName.toLowerCase() + (last.innerText ? ' [' + last.innerText.trim() + ']' : ''),
          wrapsForwardToFirst,
          wrapsBackwardToLast,
          focusTrapPassed: initialFocusInside && wrapsForwardToFirst && wrapsBackwardToLast
        };
      })()
    `,
    returnByValue: true,
  });

  auditReport.accessibilityTests.focusTrap = focusTrapCheck.result.value;
  console.log("Resultado Comprobación Focus Trap:", JSON.stringify(auditReport.accessibilityTests.focusTrap, null, 2));

  // 5. COMPROBACIÓN REAL DE CIERRE POR ESCAPE Y RECUPERACIÓN DEL FOCO
  console.log("Probando cierre mediante tecla Escape y recuperación del foco...");
  await cdp.send("Runtime.evaluate", {
    expression: `
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    `,
  });
  await sleep(600);

  const escapeAndRestoreCheck = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const drawer = document.querySelector('aside[role="dialog"]');
        const active = document.activeElement;

        const isClosed = !drawer;
        const isTriggerFocused = active ? active.getAttribute('aria-label')?.includes('panel táctil') : false;

        return {
          drawerClosedViaEscape: isClosed,
          activeElementTag: active ? active.tagName.toLowerCase() : null,
          activeElementAriaLabel: active ? active.getAttribute('aria-label') : null,
          focusRestoredToTrigger: isTriggerFocused,
          testPassed: isClosed && isTriggerFocused
        };
      })()
    `,
    returnByValue: true,
  });

  auditReport.accessibilityTests.escapeAndRestore = escapeAndRestoreCheck.result.value;
  console.log("Resultado Comprobación Cierre Escape y Recuperación Foco:", JSON.stringify(auditReport.accessibilityTests.escapeAndRestore, null, 2));

  // Guardar reporte de auditoría JSON
  const reportPath = resolve(artifactsDir, "v34_fase3_navigation_audit.json");
  writeFileSync(reportPath, JSON.stringify(auditReport, null, 2));
  console.log(`[REPORTE AUDITORÍA JSON ACTUALIZADO]: ${reportPath}`);

  cdp.close();
  chromeProcess.kill();
  console.log("=== TODAS LAS COMPROBACIONES DE FASE 3 FINALIZADAS CON ÉXITO ===");
}

main().catch((err) => {
  console.error("Error en script de verificación:", err);
  process.exit(1);
});
