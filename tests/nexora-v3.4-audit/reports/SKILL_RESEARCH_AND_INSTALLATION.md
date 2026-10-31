# Informe de Investigación, Evaluación e Instalación de Skills
## Proyecto: NEXORA v3.4 — Reference-Driven Visual Reinvention
**Fecha:** 2026-10-31  
**Autor:** Antigravity Engineering / Alvryx Systems

---

## 1. Evaluación de Candidatos Externos

Durante la fase de investigación de NEXORA v3.4, se examinaron en profundidad cuatro fuentes principales de competencias de diseño frontend asistido por IA:

1. **Anthropic Official Skills (`anthropics/skills/frontend-design`):**
   - *Aporte Clave:* Metodología anti "AI slop". Obliga al agente a formular una intención de diseño previa (paleta de 4-6 colores, roles tipográficos precisos, riesgo estético deliberado) antes de tocar el código.
   - *Evaluación:* Altamente compatible con Antigravity. Sus principios de tipografía, microcopy no complaciente y arquitectura cromática se integran perfectamente en los flujos de diseño.

2. **Mblode Agent Skills (`mblode/agent-skills`):**
   - *Aporte Clave:* Descomposición modular en tres especialidades: `ui-design` (dirección visual y sistema de diseño), `ui-animation` (física de movimiento, gestos y resortes) y `ui-verification` (puerta de calidad y veredictos de entrega sin sesgos).
   - *Evaluación:* Aporta una división de responsabilidades muy clara para auditorías visuales y aseguramiento de calidad antes de entrega.

3. **Jan Mraz (@janm_uiux) Prompt & Methodology:**
   - *Aporte Clave:* Escala métrica estricta (4px/8px), estados completos de componentes (Default, Hover, Active, Focus-Visible, Loading, Disabled, Empty) y consistencia en tokens semánticos.
   - *Evaluación:* Excelente rigor para evitar inconsistencias en el espaciado y tamaños de componentes en Tailwind.

4. **UIArc Motion Principles:**
   - *Aporte Clave:* "Calm Motion", perfiles de resortes interrumpibles (`motion.theme.ts`) y respeto nativo a preferencias de reducción de movimiento.

---

## 2. Acciones de Instalación y Adaptación Ejecutadas

Para evitar redundancia o sobrecarga de contexto en Antigravity, se implementó una estrategia en dos capas:

### Capa 1: Skill Global Adaptada
- **Ruta:** `C:\Users\mauri\.gemini\config\skills\frontend-design-engineering\SKILL.md`
- **Función:** Proporciona un marco agnóstico y permanente para cualquier proyecto en Antigravity, unificando los principios anti-slop de Anthropic, el rigor de estados de Jan Mraz y las compuertas de verificación de Mblode.

### Capa 2: Skill Especializada del Workspace
- **Ruta:** `.agents/skills/nexora-visual-experience/SKILL.md`
- **Función:** Contiene los contratos no negociables de NEXORA:
  - Preservación de la identidad corporativa Alvryx y el monograma `N×A`.
  - Guía cromática del Keystone Copper (`#C86D51` / `#E0562B`) sobre sustrato obsidiana (`#0A0D12`).
  - Especificación ergonómica multidispositivo (fino-puntero para escritorio, táctil ≥ 44px para móvil).
  - Reglas de integridad funcional (autenticación PBKDF2, hashes SHA-256 en descargas, gestión de API keys y tickets de soporte).

---

## 3. Matriz de Verificación de Skills

| Skill | Ubicación | Estado | Aporte Técnico Principal |
| :--- | :--- | :--- | :--- |
| `frontend-design-engineering` | `~/.gemini/config/skills/` | Activa | Prevención de AI-slop, escala 4px/8px, estados de interacción |
| `nexora-visual-experience` | Workspace `.agents/skills/` | Activa | Identidad Alvryx/NEXORA, física de movimiento, contratos funcionales |
| `antigravity-motion-ui` | `~/.gemini/config/skills/` | Activa | Integración de animaciones nativas y Dynamic Island |
| `professional-web-craft` | `~/.gemini/config/skills/` | Activa | Bento grids avanzados, CSS subgrid, paletas OKLCH |
