# Especificación del Sistema de Diseño v3.4 — Architectural Kinetic Precision
## Proyecto: NEXORA — Your Digital Ecosystem by Alvryx Systems
**Versión:** 3.4.0  
**Fecha:** 2026-10-31  
**Directiva:** Antigravity Engineering / Alvryx Standards

---

## 1. Fundamentos Arquitectónicos y Filosofía Visual

NEXORA v3.4 adopta la síntesis **Architectural Kinetic Precision**, unificando la precisión industrial del hardware de misión crítica con la fluidez editorial contemporánea y la reactividad táctil.

### 1.1. Principios Rectores:
- **Autenticidad de Sustrato:** Las interfaces no flotan en un vacío negro genérico. Se asientan sobre capas físicas estructuradas: Obsidiana (`#0A0D12`), Piedra Editorial (`#121620`) y Marfil Diáfano (`#F8F9FA`).
- **Luz Direccional y Biselado Milimétrico:** Todo contenedor relevante incorpora bordes biselados con luz cenital sutil (`border-t-white/12`, `border-b-black/40`), simulando mecanizado de precisión.
- **Keystone Copper:** El cobre arquitectónico (`#C86D51` primario, `#E0562B` vivo) opera como pasador estructural y señal de energía en la interfaz, guiando la atención del usuario sin saturar la composición.

---

## 2. Paleta Cromática y Tokens Semánticos

### 2.1. Sustratos (Fondos)
- `--nexora-bg-obsidian: #0A0D12` (Fondo raíz de la aplicación)
- `--nexora-bg-surface: #10141D` (Superficie de tarjetas y módulos)
- `--nexora-bg-elevated: #161C28` (Superficie de elementos emergentes y modales)
- `--nexora-bg-stone: #1E2536` (Contenedores de telemetría y código)
- `--nexora-bg-ivory: #F8F9FA` (Sustrato editorial diáfano para lectura)

### 2.2. Acentos Keystone (Alvryx Systems)
- `--nexora-copper-primary: #C86D51` (Cobre noble primario)
- `--nexora-copper-vivid: #E0562B` (Cobre cinético de alta energía)
- `--nexora-copper-glow: rgba(224, 86, 43, 0.25)` (Halo volumétrico perimetral)
- `--nexora-copper-deep: #7A321D` (Sombra de cobre en estados presionados)

### 2.3. Señales y Estados Técnicos
- `--nexora-status-deterministic: #10B981` (Esmeralda determinista / SHA256 verificado)
- `--nexora-status-latency: #38BDF8` (Cian de telemetría / tiempo real)
- `--nexora-status-warning: #F59E0B` (Ámbar de advertencia / cuota aproximada)
- `--nexora-status-error: #EF4444` (Rojo de error criptográfico / acceso denegado)

---

## 3. Escala Tipográfica y Roles Semánticos

| Rol | Familia | Peso | Tamaño / Leading | Tracking | Caso de Uso |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | Plus Jakarta Sans / Sans Tech | 800 | `4.5rem` / `0.98` | `-0.03em` | Títulos principales de homepage |
| **Section Title** | Plus Jakarta Sans | 700 | `2.25rem` / `1.15` | `-0.02em` | Cabeceras de sección |
| **Editorial Quote** | Instrument Serif / Humanist | 400 Italic | `1.75rem` / `1.3` | `0` | Citas de diseño y manifiesto marfil |
| **Body Primary** | Plus Jakarta Sans / Inter | 400 | `1rem` / `1.6` | `-0.01em` | Prosa y explicaciones de producto |
| **Technical Telemetry** | Geist Mono / JetBrains Mono | 500-600 | `0.75rem` / `1.4` | `+0.05em` | Hashes SHA256, latencias, bytes y cuotas |

---

## 4. Escala Métrica y Ritmo de Espaciado (Sistema 4px/8px)

- **`4px`:** Separación entre iconos y microetiquetas.
- **`8px`:** Padding interno de badges e indicadores de telemetría.
- **`12px`:** Padding de inputs compactos y botones secundarios.
- **`16px`:** Padding estándar de inputs, botones primarios y tabs.
- **`24px`:** Separación de cuadrícula interna en tarjetas Bento.
- **`32px`:** Gap entre módulos de sección.
- **`48px` - `64px`:** Relleno de contenedores principales y paddings de sección.
- **`80px` - `120px`:** Separación cenital entre bloques temáticos mayores.

---

## 5. Matriz de Componentes y Reglas de Accesibilidad

1. **Botones y Acciones:** Mínimo `44×44px` en área táctil móvil. Efecto magnético sutil en desktop (máx 6px). Anillo de foco `focus-visible:ring-2 focus-visible:ring-[#E0562B]`.
2. **Navegación:** Cápsula flotante superior con indicador deslizante en desktop; menú desplegable con ergonomía táctil en móvil.
3. **Contraste:** Todo texto sobre sustrato oscuro debe superar `4.5:1` de contraste WCAG 2.1 AA (garantizado con `text-white`, `text-white/80` y `text-white/60`).
