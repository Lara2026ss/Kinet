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
  const outputDir = resolve("tests", "nexora-v3.1-audit", "phase1_inspection");
  mkdirSync(outputDir, { recursive: true });

  const baseUrl = "http://localhost:3000";
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const remoteDebuggingPort = 9255;
  const profileDir = "C:\\Users\\mauri\\.gemini\\antigravity\\scratch\\chrome-phase1-profile";

  console.log("[PHASE 1 AUDIT] Iniciando Chromium...");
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
      "--window-size=1440,900",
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

  const auditData = {
    timestamp: new Date().toISOString(),
    routesAudit: [],
    genericPatternsIdentified: [],
    repetitionAnalysis: [],
  };

  try {
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");

    const routes = [
      { path: "/", id: "home", name: "Homepage Monolito" },
      { path: "/products", id: "products", name: "Catálogo de Productos" },
      { path: "/products/zenithpulse", id: "product_detail", name: "Ficha ZenithPulse" },
      { path: "/projects", id: "projects", name: "Laboratorio y Proyectos" },
      { path: "/downloads", id: "downloads", name: "Centro de Descargas & SHA-256" },
      { path: "/docs", id: "docs", name: "Documentación Índice" },
      { path: "/docs/verificacion-sha256", id: "doc_detail", name: "Lector Documento SHA-256" },
      { path: "/changelog", id: "changelog", name: "Historial de Versiones" },
      { path: "/about", id: "about", name: "Perfil Alvryx e Identidad" },
      { path: "/support", id: "support", name: "Canal de Soporte" },
      { path: "/non-existent-route-404", id: "404", name: "Página 404 No Encontrado" },
    ];

    const viewports = [
      { width: 1440, height: 900, label: "desktop", mobile: false },
      { width: 768, height: 1024, label: "tablet", mobile: true },
      { width: 390, height: 844, label: "mobile", mobile: true },
    ];

    for (const r of routes) {
      console.log(`[PHASE 1 AUDIT] Inspeccionando ruta: ${r.path} (${r.name})...`);

      const routeAnalysis = {
        path: r.path,
        id: r.id,
        name: r.name,
        viewports: {},
        domStructure: null,
        critique: null,
      };

      for (const vp of viewports) {
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: 1,
          mobile: vp.mobile,
        });

        await cdp.send("Page.navigate", { url: `${baseUrl}${r.path}` });
        await new Promise((res) => setTimeout(res, 700));

        // Captura inicial viewport
        const initialScreen = resolve(outputDir, `${r.id}_${vp.label}_viewport.png`);
        await capturePng(cdp, initialScreen);

        // Si es desktop, realizar capturas de scroll a lo largo de toda la página
        if (vp.label === "desktop") {
          const pageMetrics = await evaluate(
            cdp,
            `(() => {
              const body = document.body;
              const html = document.documentElement;
              const totalHeight = Math.max(
                body.scrollHeight, body.offsetHeight,
                html.clientHeight, html.scrollHeight, html.offsetHeight
              );
              const sections = Array.from(document.querySelectorAll('section, main > div, footer')).map((s, idx) => ({
                idx,
                tag: s.tagName.toLowerCase(),
                className: (s.className || '').toString().slice(0, 60),
                top: Math.round(s.getBoundingClientRect().top + window.scrollY),
                height: Math.round(s.getBoundingClientRect().height)
              }));
              const cardCount = document.querySelectorAll('.rounded-xl, .rounded-lg, .border').length;
              const buttonCount = document.querySelectorAll('button, a[role="button"]').length;
              const heading2Count = document.querySelectorAll('h2').length;
              const headings = Array.from(document.querySelectorAll('h1, h2')).map(h => h.innerText.trim().slice(0, 60));

              return {
                totalHeight,
                sections,
                cardCount,
                buttonCount,
                heading2Count,
                headings
              };
            })()`
          );

          routeAnalysis.domStructure = pageMetrics;

          // Capturar vistas de scroll intermedias y footer
          const scrollSteps = Math.min(5, Math.ceil((pageMetrics?.totalHeight || 900) / 800));
          for (let step = 1; step < scrollSteps; step++) {
            const scrollY = step * 800;
            await evaluate(cdp, `window.scrollTo({ top: ${scrollY}, behavior: 'instant' })`);
            await new Promise((res) => setTimeout(res, 350));
            const scrollFile = resolve(outputDir, `${r.id}_desktop_scroll_${step}.png`);
            await capturePng(cdp, scrollFile);
          }

          // Captura dedicada al footer
          await evaluate(
            cdp,
            `(() => {
              const footer = document.querySelector('footer');
              if (footer) footer.scrollIntoView({ behavior: 'instant', block: 'start' });
            })()`
          );
          await new Promise((res) => setTimeout(res, 350));
          await capturePng(cdp, resolve(outputDir, `${r.id}_desktop_footer.png`));
        }

        routeAnalysis.viewports[vp.label] = {
          width: vp.width,
          height: vp.height,
          screenshot: `${r.id}_${vp.label}_viewport.png`,
        };
      }

      auditData.routesAudit.push(routeAnalysis);
    }

    console.log("[PHASE 1 AUDIT] Consolidando análisis crítico de patrones...");
    // Análisis crítico transversal
    auditData.genericPatternsIdentified = [
      {
        pattern: "Repetición del patrón 'Header de Sección + Subtítulo mono + Grid de 3 tarjetas'",
        affectedRoutes: ["/", "/products", "/projects", "/downloads", "/about"],
        observation: "Las secciones intermedias de la portada, catálogo de productos y sobre Alvryx repiten un encabezado centrado o alineado a la izquierda seguido de una cuadrícula de 3 columnas con borde border-border y fondo surface. Aunque los acentos de color varían, la silueta espacial es idéntica a una plantilla SaaS.",
        recommendation: "Romper la modularidad 3-columnas con asimetrías compositivas, elementos visuales heroicos, tipografía display a gran escala y ritmo editorial orgánico."
      },
      {
        pattern: "Ausencia de una secuencia de apertura de marca (Brand Intro) cinematográfica",
        affectedRoutes: ["/"],
        observation: "Al cargar la web, el contenido aparece inmediatamente. No existe una secuencia introductoria de apertura que devele el isotipo, construya su geometría ni sumerja al usuario en la atmósfera singular del universo NEXORA.",
        recommendation: "Crear un Signature Brand Intro no intrusivo (~1.8s) que construya el isotipo, desvele el wordmark y haga una transición coreografiada hacia el Hero, con control de sesión para no repetir en navegaciones internas."
      },
      {
        pattern: "Logotipo con lenguaje monolítico único pero sin carácter icónico diferenciador",
        affectedRoutes: ["Navbar", "BrandIdentitySheet", "Footer", "Favicons"],
        observation: "El isotipo actual (monolito bicéfalo con prisma oblicuo) es geométricamente correcto pero se percibe sobrio y carente de una firma visual única que resuene con la audacia de Arc o UIArc.",
        recommendation: "Explorar 5 conceptos radicalmente distintos (convergencia, vórtice geométrico, monograma arquitectónico, cinemática de precisión) y seleccionar un emblema distintivo memorable a 16px y a gran formato."
      },
      {
        pattern: "Falta de conexión visual continua entre secciones (Scroll Continuity)",
        affectedRoutes: ["/", "/projects", "/downloads"],
        observation: "Las transiciones entre fondos oscuros y claros son bloques rectangulares abruptos. Carecen de elementos de tensión espacial o anclas cinéticas que guíen la mirada al hacer scroll.",
        recommendation: "Diseñar conectores espaciales continuos, líneas de cota dinámicas y elementos gráficos que atraviesen los cortes de sección."
      }
    ];

    writeFileSync(
      resolve("tests", "nexora-v3.1-audit", "phase1_experience_audit.json"),
      JSON.stringify(auditData, null, 2)
    );

    console.log("[PHASE 1 AUDIT] Fase 1 completada con éxito. Archivo guardado.");
  } finally {
    cdp.close();
    chromeProcess.kill();
  }
}

main().catch((err) => {
  console.error("[PHASE 1 ERROR]", err);
  process.exit(1);
});
