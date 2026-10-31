# Análisis Comparativo Visual Antes / Después (v3.3 vs v3.4)
## Proyecto: NEXORA — Your Digital Ecosystem by Alvryx Systems
**Fecha:** 2026-10-31  
**Línea Base Evaluada:** NEXORA v3.3 (92 capturas en `tests/nexora-v3.4-audit/before/`)  
**Resultado Evaluado:** NEXORA v3.4 (132 capturas en `tests/nexora-v3.4-audit/after/`)  

---

## 1. Comparativa Estructural y de Experiencia

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ CARACTERÍSTICA         │ NEXORA v3.3 (LÍNEA BASE)          │ NEXORA v3.4 (REINVENCIÓN)      │
├────────────────────────┼───────────────────────────────────┼────────────────────────────────┤
│ Dirección de Arte      │ Oscuro SaaS convencional con      │ Architectural Kinetic          │
│                        │ acentos naranjas planos           │ Precision (Síntesis Maestra)   │
├────────────────────────┼───────────────────────────────────┼────────────────────────────────┤
│ Sustrato y Superficie  │ Fondo #050608 liso sin textura    │ Sustrato táctil con micro-     │
│                        │                                   │ gradientes y luz cenital       │
├────────────────────────┼───────────────────────────────────┼────────────────────────────────┤
│ Bordes de Contenedores │ Bordes homogéneos monótonos       │ Biselado milimétrico direccional│
│                        │                                   │ (border-directional-light)     │
├────────────────────────┼───────────────────────────────────┼────────────────────────────────┤
│ Física de Movimiento   │ Animaciones CSS estándar con      │ UIArc Calm Motion con resortes │
│                        │ duraciones fijas                  │ interrumpibles (Snap, Gentle)  │
├────────────────────────┼───────────────────────────────────┼────────────────────────────────┤
│ Pieza Central          │ Fanning deck funcional sin        │ Simuladores en vivo activos:   │
│ de la Homepage         │ simulaciones analíticas activas   │ FFT de audio, De Laval y Nube  │
├────────────────────────┼───────────────────────────────────┼────────────────────────────────┤
│ Ergonomía Táctil Móvil │ Botón de menú en 38×38px          │ Botón táctil estricto ≥ 44×44px │
│                        │ (infracción potencial WCAG 2.1)   │ con área segura certificada    │
├────────────────────────┼───────────────────────────────────┼────────────────────────────────┤
│ Unificación de Marca   │ Ciertas rutas mantenían cadenas   │ Unificación absoluta a v3.4.0  │
│                        │ heterogéneas v3.1 / v3.2 / v3.3   │ en las 22 rutas y changelog    │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Inspección Detallada por Secciones Clave

### 2.1. Hero y Cabecera de la Homepage
- **Antes (v3.3):** La cabecera mostraba una línea de telemetría rígida y el botón de llamada a la acción tenía una apariencia estándar.
- **Después (v3.4):** Se incorporó el sustrato táctil procedural y el borde con luz direccional superior. La barra de metadatos comunica telemetría real del ecosistema v3.4 con pines de color diferenciados por dominio (ZenithPulse ámbar, Alvryx Works esmeralda, Cold-Gas Lab cian).

### 2.2. Showcase Interactivo de Productos
- **Antes (v3.3):** Las tarjetas presentaban datos estáticos o interactividad limitada al hover.
- **Después (v3.4):** Se integró el selector conmutador tipo UIArc (`layoutId="showcase-mode-pill"`), permitiendo alternar instantáneamente entre la vista de estudio y el mazo tridimensional (Fanning Deck). En la vista de estudio, el usuario puede manipular activamente las ventanas de FFT de audio (Blackman, Hann, FlatTop) y calibrar las toberas de gas frío con cálculo isentrópico en tiempo real.

### 2.3. Transición de Sustrato Marfil (Pretext)
- **Antes (v3.3):** La sección de tipografía marfil tenía un contraste algo abrupto respecto al fondo superior.
- **Después (v3.4):** Se optimizó la transición mediante bordes con gradiente de luz y ritmo asimétrico de 12 columnas (7 columnas para el proyecto ancla con ficha técnica completa y 5 columnas para satélites apilados con métricas de arquitectura interna).

### 2.4. Plataforma Autenticada y Dimensiones Internas
- **Dashboard (/dashboard):** Presenta la bienvenida a la versión v3.4, visualización de claves API con ciclo de vida completo (crear, copiar, revocar) y estado del clúster.
- **Admin (/admin):** Control de acceso por roles certificado, donde los usuarios con rol de desarrollador son rechazados con 403 Forbidden y los administradores acceden a la telemetría operativa en vivo.
