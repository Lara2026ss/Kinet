---
name: nexora-visual-experience
description: "Directivas de excelencia visual, física de movimiento, diseño multidispositivo e identidad corporativa para el ecosistema NEXORA de Alvryx Systems."
---

# NEXORA Visual Experience & Web Craft Skill
## Ecosistema Digital por Alvryx Systems

Esta skill gobierna la identidad visual, arquitectura de interacción, diseño de componentes y física de movimiento en todo el ecosistema NEXORA (v3.4+).

---

## 1. IDENTIDAD DE MARCA Y REGLAS DE ARTE

### 1.1. Fundamentos de Marca
- **Nombre Canónico:** NEXORA — Your Digital Ecosystem by Alvryx Systems.
- **Símbolo Heráldico:** Monograma geométrico `N×A` (Apertura Arquitectónica). Prohibido sustituirlo por iconos genéricos.
- **Color Clave (Keystone Copper):** `#C86D51` (primario cálido) y `#E0562B` (acento vibrante). Debe usarse con moderación arquitectónica, guiando el foco del usuario hacia los puntos de acción cruciales.
- **Sustratos Principales:**
  - *Obsidiana:* `#0A0D12` (fondo primario), `#12161F` (superficie de tarjeta elevada).
  - *Piedra Editorial:* `#181D26` (bordes y separadores sutiles con luz direccional).
  - *Modo Marfil:* `#F8F9FA` con texto en gris pizarra `#1A1D20` para documentación y lectura editorial extendida.

### 1.2. Tipografía y Micro-Jerarquía
- **Títulos y Encabezados:** Sans-serif técnica de alta precisión con espaciado entre letras equilibrado (`tracking-tight` o `-0.02em`).
- **Cuerpo Editorial:** Prosa limpia con contraste medido (`text-white/80` y `text-white/60`).
- **Metadatos y Telemetría:** Fuente monoespaciada (`font-mono`) en tamaño compacto (`text-xs` o `text-[11px]`) para hashes SHA-256, latencias, bytes y versiones.

---

## 2. ARQUITECTURA DE INTERACCIÓN MULTIDISPOSITIVO

### 2.1. Experiencia de Escritorio (Puntero Fino & Ratón)
- **Spotlight Perimetral:** Seguimiento suave del cursor sobre bordes y superficies en tiempo real mediante variables CSS calculadas.
- **Magnetic Buttons:** Desplazamiento elástico ponderado en botones principales al acercar el puntero (máximo 6-8px de traslación).
- **Mega-Menú Cinemático:** Despliegue con desenfoque de fondo multicapa (`backdrop-blur-2xl`) y transiciones de altura animada.

### 2.2. Experiencia Táctil y Móvil (< 768px)
- **Área Táctil Mínima:** Todos los controles interactivos deben tener un área táctil mínima de `44×44px` (o `48×48px` en controles primarios).
- **Desactivación de Efectos Puntero:** Desactivar magnéticos y spotlights dependientes de cursor en dispositivos táctiles (`@media (hover: none)` o comprobación de capacidades táctiles) para optimizar batería y fluidez de renderizado.
- **Cajones y Navegación Inferior (Drawers):** Menús y filtros accesibles desde el tercio inferior de la pantalla para máxima ergonomía con una sola mano.
- **Cero Desbordamiento Horizontal:** La propiedad `overflow-x: hidden` debe estar garantizada en el contenedor raíz sin sacrificar elementos interactivos.

---

## 3. FÍSICA DE MOVIMIENTO ("CALM MOTION")

Se adoptan los perfiles de resorte inspirados en UIArc:
- **Resorte Snap:** `mass: 0.6, stiffness: 380, damping: 26` (selectores, interruptores).
- **Resorte Gentle:** `mass: 1.0, stiffness: 220, damping: 24` (modales, drawers).
- **Resorte Lively:** `mass: 0.8, stiffness: 280, damping: 20` (tarjetas interactivas).
- **Accesibilidad:** Todo efecto cinético debe contar con fallback directo en caso de `prefers-reduced-motion: reduce`.

---

## 4. INTEGRIDAD FUNCIONAL IRRENUNCIABLE

Bajo ninguna circunstancia una mejora visual debe comprometer:
1. Autenticación con contraseña PBKDF2 y sesiones seguras en cookies HttpOnly.
2. Control de acceso por roles (`admin` vs `developer`) en `/dashboard` y `/admin`.
3. Descargas binarias seguras con cabecera `x-sha256-checksum` y verificación de integridad.
4. Generación, copiado y revocación de API keys con persistencia en SQLite.
5. Envío y registro de tickets de soporte con validación Zod.
