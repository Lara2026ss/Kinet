# 09 — INGENIERÍA DE MARCA & ANÁLISIS DE 5 CANDIDATOS DE ISOTIPO

## 1. EL PORTAL ORBITAL COMO EMBLEMA DE INFRAESTRUCTURA SOBERANA

La identidad de NEXORA exige un símbolo gráfico que exprese simultáneamente:
1. **La Puerta o Portal**: Punto de entrada a un ecosistema integrado de software, herramientas y modelos autónomos.
2. **La Órbita**: Sistema de satélites desacoplados que giran alrededor de un núcleo de cómputo inmutable.
3. **El Monolito**: Estabilidad arquitectónica de silicio, seguridad de contratos criptográficos y soberanía de datos.

Se diseñaron, modelaron vectorialmente y evaluaron 5 conceptos independientes en el archivo `assets/brand_identity_candidates.svg`:

---

## 2. ANÁLISIS DE LOS 5 CONCEPTOS VECTORIALES

### 2.1 Concepto A: Monolith Eclipse (Apertura y Pilar)
- **Geometría**: Pilar monolítico vertical blanco (`rect: width=16, height=68`) que intercepta una circunferencia orbital punteada (`circle: r=38`), con una lente focal descentrada en cian de doble trazo.
- **Semiótica**: La solidez inamovible de los servidores que eclipsa la volatilidad externa.
- **Rendimiento a $16\text{px}$ (Favicon)**: El pilar vertical se mantiene reconocible, pero la lente interior pierde definición de contraste.

### 2.2 Concepto B: Dual Orbital Resonance (Órbitas Cruzadas)
- **Geometría**: Dos elipses intersectadas con rotación angular antagónica ($-35^{\\circ}$ y $+35^{\\circ}$) en gradientes cian y oro fundido, orbitando un núcleo gravitatorio circular central.
- **Semiótica**: La colaboración simbiótica entre agentes autónomos de IA y operadores humanos.
- **Evaluación**: Muy dinámico, pero con riesgo de asociarse a física atómica o criptomonedas tradicionales en lugar de infraestructura digital.

### 2.3 Concepto C: Kinetic Monolithic Gate (Candidato de Producción Aprobado)
- **Geometría**:
  - Bisel exterior: Contenedor monolítico de bordes suavemente redondeados (`rx=14`) con fondo basal oscuro `#070a13`.
  - Anillo orbital exterior: Arco continuo de $3\text{px}$ con patrón de guiones asimétricos (`stroke-dasharray: 140 24`) en azul cian vibrante `#38bdf8`.
  - Anillo orbital interior: Circunferencia en blanco tiza `#f8fafc` (`stroke-dasharray: 80 20`).
  - Apertura portal central: Prisma vertical monolítico con borde sutil y satélite polar situado en el ápice de la órbita.
- **Semiótica**: Síntesis exacta de marco de seguridad industrial, actividad computacional perpetua y pasaje hacia el ecosistema.
- **Comportamiento en Animación**: En el Hero, los dos anillos giran a velocidades relativas primas entre sí ($12\text{s}$ en sentido horario y $19\text{s}$ en sentido antihorario), creando un patrón de interferencia moiré cinemático continuo.

### 2.4 Concepto D: Topological Knot Portal (Nudo Topológico)
- **Geometría**: Curva Bézier cúbica continua que genera una figura de ocho cerrada enlazada con gradiente púrpura/magenta espacial.
- **Semiótica**: Máquina de estados finitos infinita y preservación topológica de la información.
- **Evaluación**: Alta elegancia matemática, pero mayor complejidad de lectura rápida en escalas pequeñas.

### 2.5 Concepto E: Refracted Chrono-Prism (Prisma Óptico de Retracción)
- **Geometría**: Triángulo equilátero estructural interceptado por un rayo incidente cian que se refracta interiormente hacia un haz ámbar/oro.
- **Semiótica**: La entrada de datos en bruto que NEXORA purifica y organiza en software ejecutable.

---

## 3. ESPECIFICACIÓN TÉCNICA DEL CANDIDATO C (MONOLITHIC GATE)

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="100%" height="100%">
  <defs>
    <linearGradient id="portalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#2563eb"/>
    </linearGradient>
  </defs>

  <!-- Marco Monolítico -->
  <rect x="8" y="8" width="112" height="112" rx="28" fill="#070a13" stroke="#1e293b" stroke-width="2"/>

  <!-- Anillo Exterior Dinámico (Rotación Horaria) -->
  <circle cx="64" cy="64" r="42" fill="none" stroke="url(#portalGrad)" stroke-width="3.5"
          stroke-dasharray="200 40" stroke-linecap="round"/>

  <!-- Anillo Interior Estabilizador (Rotación Antihoraria) -->
  <circle cx="64" cy="64" r="28" fill="none" stroke="#f8fafc" stroke-width="2"
          stroke-dasharray="120 30" stroke-linecap="round" opacity="0.9"/>

  <!-- Portal Monolítico Central -->
  <rect x="58" y="44" width="12" height="40" rx="4" fill="#ffffff"/>
  <circle cx="64" cy="22" r="4.5" fill="#38bdf8"/>
</svg>
```

- **Pruebas de Contraste WCAG**:
  - En fondo `#07090e`: Contraste de `#38bdf8` = $9.4:1$ (Supera WCAG AAA para gráficos).
  - En fondo blanco: Contraste con anillo `#0284c7` = $4.8:1$ (Supera WCAG AA).
