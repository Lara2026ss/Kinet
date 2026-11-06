# ALVRYX transformation — reference matrix

Research status: 2026-11-05 (updated after Orbit connected to the user's Chrome session). Three X references were inspectable in the browser; six remained unavailable or only partially loaded. Findings below are limited to visible post text and video frames.

| Reference | Finding | Technique | Application to ALVRYX | Priority |
|---|---|---|---|---|
| [Viktor Oddy · 2117959947204092218](https://x.com/viktoroddy/status/2117959947204092218) | Orbit showed a video walkthrough of an AI-generated fashion storefront and the creator's prompt-to-code workflow; the post points to Motion Sites Studio. | Scroll-based 3D fashion presentation and rapid prompt iteration. | Keep the ALVRYX product storytelling interactive but grounded in working product information; avoid copying the fashion scene or flow. | Reviewed |
| [A_omaf · 2118081473551212919](https://x.com/A_omaf/status/2118081473551212919) | X returned its privacy-extension error in the connected browser. | Not confirmed. | No design decision taken. | Deferred |
| [desdivj · 2118290722889908705](https://x.com/desdivj/status/2118290722889908705) | Orbit loaded the post title: “Turned a contribution graph into a skyline.” The post body/media did not finish loading. | Data visualization reframed as an architectural skyline (inferred from title only). | The existing ecosystem diagram remains a clear system map; do not claim this reference informed a specific implementation. | Partial |
| [kvnkld · 2118347789847671127](https://x.com/kvnkld/status/2118347789847671127) | The page shell loaded, but post content did not. | Not confirmed. | No design decision taken. | Deferred |
| [neropursue · 2118227939355426959](https://x.com/neropursue/status/2118227939355426959) | The page shell loaded, but post content did not. | Not confirmed. | No design decision taken. | Deferred |
| [benchodev · 2118443233097425297](https://x.com/benchodev/status/2118443233097425297) | X returned its privacy-extension error in the connected browser. | Not confirmed. | No design decision taken. | Deferred |
| [emilkowalski · 2118332860457197788](https://x.com/emilkowalski/status/2118332860457197788) | The page shell loaded, but post content did not. | Not confirmed. | No design decision taken. | Deferred |
| [Kubai087 · 2118292026756321720](https://x.com/Kubai087/status/2118292026756321720) | X returned its privacy-extension error in the connected browser. | Not confirmed. | No design decision taken. | Deferred |
| [x6sense · 2118180529640264150](https://x.com/x6sense/status/2118180529640264150) | Orbit showed a short UI detail video: a translucent floating progress card with a 65% bar, collaborator avatars and a dark side navigation panel. | Focused status popover over a restrained workspace shell. | Apply layered surfaces only where they clarify navigation or live system state; preserve contrast and compact, readable status labels. | Reviewed |
| [Arc UI introduction](https://uiarc.dev/docs/introduction) | React items are copied into the app as owned TSX/CSS source; docs include keyboard, accessibility, and motion notes. | Reusable components with local source and a shared motion foundation. | Keep the existing Motion 12 stack and implement ALVRYX-native components instead of adding Arc dependencies. | Applied |
| [Arc UI motion](https://uiarc.dev/docs/motion) | Recommends transform/opacity for motion, interruptible transitions, and reduced-motion branches. | Springs and easing tokens; reduced-motion behavior. | The logo entrance uses transform/opacity and is disabled under `prefers-reduced-motion`. | Applied |
| [Arc UI installation](https://uiarc.dev/docs/installation) | Existing React 19 + TypeScript + `@/*` projects are supported; items can be copied or installed through its registry. | Copy-source installation with CSS modules. | No new UI dependency was needed for this transformation. | Applied |
| [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials) | Reader returned a JavaScript-required shell; its Markdown alternative was not readable through this connector. | Not confirmed in this pass. | Existing glass surfaces were retained and limited to navigation/control surfaces; no new Apple-specific behavior is claimed. | Deferred |
| [Apple Liquid Glass overview](https://developer.apple.com/documentation/TechnologyOverviews/liquid-glass) | Reader returned a JavaScript-required shell; its Markdown alternative was not readable through this connector. | Not confirmed in this pass. | No claims about exact Liquid Glass implementation are made from this page. | Deferred |

## Design decisions

- The ALVRYX mark uses the supplied original raster asset; the page wordmark remains vector-rendered for legibility at small sizes.
- A short opacity/transform entrance and restrained blue hover glow are applied to the original mark. Global reduced-motion CSS removes the travel animation.
- The ALVRYX blue palette replaces remaining copper accents in the public interface.
- Orbit enabled direct browser review after the original capture. Viktor Oddy and x6sense were visually inspected; desdivj's post title was visible but its media was not. The other six X posts remain unverified due to X load errors or incomplete content.
- The live Render screenshot after the blue palette update shows the original ALVRYX symbol in the navigation and hero ecosystem diagram, and the hero emphasis now uses blue. The icon entrance animation is present in source and honors reduced-motion preferences; a single post-load screenshot verifies final placement, not frame-by-frame timing.

## Verificación independiente de reconstrucción (2026-11-05, Orbit + fuentes oficiales)

### Resultado del recorrido de referencias

Se reabrieron las nueve URLs de X en Orbit. En esta sesión, X solo mostró el shell de navegación con la publicación sin texto ni medios; el DOM no expuso la demostración. Las observaciones anteriores que se conservan aquí proceden de la pasada Orbit registrada arriba, no se presentan como reproducción exitosa de hoy. La referencia de `desdivj` continúa siendo solo un título parcial. Por tanto, en esta entrega no se hacen afirmaciones sobre las otras seis publicaciones ni sobre el movimiento exacto de sus vídeos.

| Referencia | Qué se pudo verificar | Composición / tipo | Interacción y movimiento | Aplicación / confianza |
|---|---|---|---|---|
| Viktor Oddy | Revisión Orbit previa: video de storefront de moda generado y flujo prompt-a-código; hoy X no cargó el post. | Escena 3D de producto, narrativa de desplazamiento (reporte anterior). | Se reportó presentación ligada al scroll; no se midieron timings ni controles. | Usar narrativa visual de producto solo si mejora su comprensión. Media, basada en revisión anterior. |
| A_omaf | X no cargó contenido en Orbit ni en el fetch web. | No verificable. | No verificable. | Ninguna decisión atribuida. Baja. |
| desdivj | Título parcial “Turned a contribution graph into a skyline”; media ausente. | Traducción de visualización de datos a skyline, inferida del título. | No verificable. | No se adopta como comportamiento de referencia. Baja. |
| kvnkld | Shell X vacío. | No verificable. | No verificable. | Ninguna decisión atribuida. Baja. |
| neropursue | Shell X vacío. | No verificable. | No verificable. | Ninguna decisión atribuida. Baja. |
| benchodev | Extensión de privacidad bloqueó el contenido. | No verificable. | No verificable. | Ninguna decisión atribuida. Baja. |
| emilkowalski | Shell X vacío. | No verificable. | No verificable. | Ninguna decisión atribuida. Baja. |
| Kubai087 | Extensión de privacidad bloqueó el contenido. | No verificable. | No verificable. | Ninguna decisión atribuida. Baja. |
| x6sense | Revisión Orbit previa: video corto con popover translúcido, barra de progreso 65%, avatares y navegación lateral oscura; hoy X no cargó el post. | Detalle de estado sobre shell de workspace. | Se ve una pieza compacta de estado; interacción/timing no se pudieron confirmar. | Usar niveles de superficie solo para navegación/estado, con contraste. Media, revisión anterior. |

**Conclusión técnica de X:** no hay material audiovisual accesible que permita atribuir a todas las referencias una tipografía, paleta, duración, curva de spring o gesto. No se inventan esos datos. Orbit sí permitió observar el sitio local, no el contenido multimedia de X.

### UIArc / Arc UI

Se revisaron sus páginas oficiales de introducción, instalación y página AI (la última expiró por timeout en esta sesión). Arc UI describe componentes React que se instalan como fuente local; la guía de instalación consultada exige React 19, TypeScript y alias `@/*`, ofrece registry compatible con shadcn y foundation CSS con tokens compartidos. Eso encaja con la base Next/React 19 existente, aunque no justifica una dependencia: motion 12 y Lucide ya están instalados, por lo que se prefieren componentes nativos y de marca. Las muestras públicas cubren menús, search, overlays, gestos, tablas, gráficos y motion; la comparación debe considerar calidad de interacción y accesibilidad además de estética.

### Apple materials / Liquid Glass

Las guías oficiales diferencian Liquid Glass (para navegación y controles) de materiales de contenido; el material cambia con el fondo y debe mantener claridad. La Web no recibe el material del sistema de Apple: ALVRYX utiliza una **simulación CSS** con capas de color, borde especular, saturación y `backdrop-filter`; no implementa refracción óptica física ni un shader de desplazamiento.

### Antigravity web

La web oficial se observó con video principal, gran titular, filas de productos con imágenes, casos de uso seleccionables y formulario de suscripción. La documentación oficial describe pruebas con navegador real y artefactos de captura/grabación. La técnica visual del fondo no está documentada de manera verificable en esas fuentes; se toma el principio de narrativa audiovisual y demostración directa, no una técnica de fondo atribuida.

### Tres composiciones evaluadas

1. **Órbita editorial:** titular grande a la izquierda y sello instrumental con tres disciplinas a la derecha; campo radial y trazas orbitales de baja frecuencia. Identidad 5/5, lectura 5/5, interacción 4/5, viabilidad 5/5.
2. **Prisma de producto:** producto individual a pantalla completa con cambio de escenas por scroll. Identidad 4/5, lectura 3/5, interacción 5/5, viabilidad 3/5.
3. **Atlas de ecosistema:** diagrama total como protagonista con secciones ancladas a cada nodo. Identidad 3/5, lectura 3/5, interacción 4/5, viabilidad 4/5.

**Selección:** órbita editorial. Mantiene reconocimiento sin animación, evita que el mapa sea el hero y limita el movimiento al ambiente y las entradas de contenido.

### Evidencia de estado visual

Orbit observó la homepage local a 1280 × 800. La captura previa está guardada junto a esta investigación como `assets/before-local-1280x800.jpg`. La observación confirmó el hero partido con mapa de nodos, cuadrícula y navegación superpuesta al primer plano. La nueva implementación reemplaza esa composición por el hero “Sistemas hechos para pensar más lejos”, un instrumento ALVRYX y campo ambiental Canvas 2D. La captura posterior se añadirá después de comprobar los cambios en Orbit.

### Matriz de auditoría técnica inicial

| Área | Estado encontrado | Problema | Acción ejecutada / pendiente | Prioridad |
|---|---|---|---|---|
| Remoto | ALVRYX canónico, `main` en 3183a897; único remoto `origin` | La copia de `nexora-work` apunta a otro remoto | Trabajar en la copia Antigravity ALVRYX; no trasplantar sus cambios locales | Crítica |
| Rama de trabajo | `codex/alvryx-total-transformation`, cambios anteriores sin confirmar | 20 archivos modificados y scripts de prueba/generación sueltos | Preservar; revisar diff antes de cualquier commit | Alta |
| Rutas y APIs | 24 páginas y 8 endpoints API | La UI depende de auth y datos de servidor existentes | Conservar rutas y revisar comportamientos antes de rediseñar | Crítica |
| Marca | Activos oficiales raster/SVG en `public/brand/` | Se usaban nombres/copy heredados y múltiples assets Nexora | Integrar el logo oficial; no redibujarlo. Limpieza de assets heredados pendiente | Alta |
| Homepage | Hero partido, diagrama como protagonista, cursor personalizado | Direccion visual provisional y elemento que sigue el puntero | Hero y ambiente reconstruidos; cursor retirado del layout | Alta |
| Navegación | Navbar con menú de recursos, palette y drawer móvil | En primer frame el dropdown puede tapar parte del hero si queda abierto | Mantener capacidades y retestar cierre/foco/teclado tras el cambio | Alta |
| Secciones inferiores | Catálogo, proyectos, showcase, Pretext, docs/blog/changelog | Ritmo entre temas oscuro y marfil irregular; falta bloque MCP dedicado | MCP añadido desde datos del catálogo; resto conserva contenido verificado, rediseño integral pendiente | Alta |
| Auth | PBKDF2, cookie HttpOnly, mapa en memoria | No es Firebase; cuentas/sesiones no persisten; contraseñas/API keys de demo incrustadas | Eliminados usuarios y claves de demo; admin requiere variables secretas. Migración Firebase persistente bloqueada por diseño no configurado | Crítica |
| Contacto | `POST /api/support` valida y genera recibo | No envía ni almacena el ticket | Debe configurarse almacenamiento/canal real antes de afirmar envío | Alta |
| Legal | Política y términos existentes | Promesas de privacidad/entrega no están demostradas por el código | Advertencia y detalles pendientes de identidad/jurisdicción por completar | Alta |
| Firebase | Proyecto activo reportado; el MCP solo muestra proyecto/estado | No expone dominios autorizados ni OAuth providers | No se afirma que el dominio esté autorizado; pendiente verificación en consola | Alta |
| Render | Servicio ALVRYX activo, ligado a `main`, URL de subdominio nexora-o6r2.onrender.com | URL heredada; despliega automáticamente desde main | No publicar hasta tener PR y validar qué URL/dominio usar | Crítica |
| Skills | Solo una skill visual anticuada bajo `.agents/skills/` | Sigue prescribiendo NEXORA/cobre/cursor perseguidor | Actualizar a ALVRYX, investigación y motion accesible | Alta |

