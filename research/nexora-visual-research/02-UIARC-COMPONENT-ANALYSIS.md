# 02 — DESCOMPOSICIÓN Y ANÁLISIS DE COMPONENTES UIARC

## 1. PRINCIPIO DE "CALM MOTION" EN UIARC

UIArc fundamenta su lenguaje de diseño en la interacción no invasiva. Las interfaces saturadas de micro-animaciones continuas generan fatiga cognitiva en el usuario profesional. El enfoque de UIArc se define por:
- **Respuesta cinestésica inmediata**: el inicio del movimiento tiene un retraso perceptual de cero milisegundos tras la interacción.
- **Fricción estabilizadora**: las transiciones no rebotan indefinidamente; la desaceleración es asintótica y suave.
- **Persistencia espacial**: los elementos que cambian de estado mutan morfológicamente en lugar de desaparecer y reaparecer.

---

## 2. ANÁLISIS COMPONENTE POR COMPONENTE

### 2.1 Morphing Tabs (Pestañas con Indicador Deslizante)

#### Mecánica Observable
El componente presenta un contenedor horizontal con bordes redondeados (`rounded-full` o `rounded-lg`) y fondo sutil (`rgba(255,255,255,0.03)`). Al hacer clic o desplazarse con las flechas del teclado entre las pestañas, un elemento de resaltado (pill indicator) se desplaza de la pestaña previa a la seleccionada.

#### [Hipótesis técnica e Implementación]
En React, esto se resuelve mediante `framer-motion` asignando `layoutId="activeTabIndicator"` a un elemento `<motion.div>` condicionado a la pestaña activa:

```tsx
<div className="relative flex p-1 bg-surface-base/60 border border-surface-border rounded-lg">
  {tabs.map((tab) => {
    const isActive = activeTab === tab.id;
    return (
      <button
        key={tab.id}
        onClick={() => setActiveTab(tab.id)}
        className="relative px-3.5 py-1.5 text-xs font-mono transition-colors z-10"
        style={{ color: isActive ? '#f8fafc' : '#94a3b8' }}
      >
        {isActive && (
          <motion.div
            layoutId="activeTabIndicator"
            className="absolute inset-0 bg-surface-elevated border border-brand-primary/30 rounded-md shadow-sm z-[-1]"
            transition={{
              type: "spring",
              stiffness: 450,
              damping: 35,
              mass: 0.8
            }}
          />
        )}
        {tab.label}
      </button>
    );
  })}
</div>
```

- **Métricas de Física Estimadas**:
  - Rigidez (*stiffness*): $400 - 500$
  - Amortiguación (*damping*): $32 - 38$ (amortiguamiento crítico sin oscilaciones residuales).
  - Masa (*mass*): $0.7 - 0.9$

---

### 2.2 Command Palette (`Cmd + K`)

#### Mecánica y Ergonomía
- **Trigger**: Atajo de teclado global (`keydown`: `metaKey + 'k'` o `ctrlKey + 'k'`).
- **Comportamiento Espacial**: El diálogo se proyecta en el tercio superior de la pantalla (`top: 15vh`), reduciendo la distancia ocular requerida respecto a un modal centrado geométricamente.
- **Filtro Difuso**: Algoritmo de emparejamiento insensible a mayúsculas/minúsculas que prioriza coincidencias de prefijo y subcadenas contiguas.
- **Navegación de Teclado**:
  - `ArrowDown` / `ArrowUp`: selección cíclica del índice activo, sincronizando automáticamente el scroll del contenedor mediante `scrollIntoView({ block: 'nearest' })`.
  - `Enter`: ejecución inmediata de la acción asociada y cierre del diálogo.
  - `Escape`: revocación instantánea del foco al elemento desencadenante original.

---

### 2.3 Toast Stack (Notificaciones Apiladas con Interpolación de Profundidad)

#### Mecánica de Profundidad
Cuando se disparan múltiples notificaciones en rápida sucesión, UIArc no empuja linealmente toda la columna de la interfaz. Implementa un sistema de apilamiento en perspectiva isométrica:
- El toast más reciente ocupa la posición principal (`scale: 1.0`, `y: 0`, `z-index: 30`, `opacity: 1.0`).
- El segundo toast se oculta parcialmente detrás (`scale: 0.94`, `y: -14px`, `z-index: 20`, `opacity: 0.85`).
- El tercer toast se comprime aún más (`scale: 0.88`, `y: -26px`, `z-index: 10`, `opacity: 0.60`).
- Toasts más antiguos se descartan automáticamente o se mantienen en cola.

Al posar el cursor sobre la pila (*hover*), los toasts se despliegan verticalmente (*expand on hover*) a sus alturas naturales para permitir inspección o interacción individual.

---

### 2.4 Modales y Diálogos con Preservación de Escala

#### Salida y Entrada Suave
A diferencia de los modales estándar que "estallan" desde el centro, los diálogos de UIArc entran con una ligera aceleración y salen con una desaceleración rápida:
- **Entrada**: `opacity: [0, 1]`, `scale: [0.97, 1.0]`, duración $160\text{ms}$, curva `[0.16, 1, 0.3, 1]`.
- **Salida**: `opacity: [1, 0]`, `scale: [1.0, 0.98]`, duración $120\text{ms}$, curva `[0.4, 0, 1, 1]`.
- **Scroll Lock**: Bloqueo del scroll del `<body>` mediante compensación de `paddingRight` equivalente al ancho de la barra de desplazamiento nativa para prevenir saltos de layout (*layout shift*).

---

## 3. COMPARATIVA TÉCNICA: QUÉ ADOPTAR VS QUÉ DESCARTAR EN NEXORA

| Característica UIArc | ¿Adoptar en NEXORA? | Justificación Técnica y de Producto |
| :--- | :---: | :--- |
| **Resortes críticos sin rebote** | **SÍ** | Transmite la solidez industrial requerida para una infraestructura soberana. |
| **Pestañas deslizantes morfológicas** | **SÍ** | Elimina parpadeos visuales al navegar entre los módulos del sistema. |
| **Paleta gris ultra-neutra** | **NO** | NEXORA requiere una identidad cromática propia: negros azulados profundos (`#07090e`), reflejos cian/cobalto de alta energía y detalles ámbar criptográficos. |
| **Bordes translúcidos sutiles** | **SÍ** | Bordes de $1\text{px}$ a `rgba(255,255,255,0.08)` definen planos sin recurrir a sombras oscuras difusas. |
| **Minimalismo extremo sin datos** | **NO** | NEXORA es un ecosistema técnico: requiere insignias de verificación SHA-256, estado de repositorios y telemetría de compilación visibles. |
