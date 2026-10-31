# 14 — ERRADICACIÓN DE ANTIPATRONES DE DISEÑO GENERATIVO ("AI SLOP")

## 1. TAXONOMÍA DE LOS 10 CLICHÉS VISUALES DE IA Y SUS CONTRAMEDIDAS

Los modelos generativos de IA han inundado la web con plantillas predecibles, superficiales y carentes de sustancia técnica. A continuación se desglosan los 10 peores antipatrones y la regla de ingeniería para erradicarlos en NEXORA:

| # | Antipatrón Genérico ("AI Slop") | Manifestación Típica | Contramedida de Ingeniería NEXORA |
| :-: | :--- | :--- | :--- |
| **1** | **El "Mesh Purpurina"** | Manchas gigantescas de gradiente púrpura/magenta y cian flotando sin sentido detrás de cada bloque. | Sustrato negro basal (`#07090e`), líneas vectoriales ortogonales y gradientes confinados a bordes de $1\text{px}$. |
| **2** | **La Trilogía de Tarjetas Idénticas** | Hero estándar seguido de exactamente 3 columnas idénticas con esquinas excesivamente redondeadas. | Rejillas Bento asimétricas con jerarquía funcional: tarjeta principal de $66\%$ + satélites de telemetría. |
| **3** | **Orbes 3D Flotantes Inertes** | Donas, esferas de vidrio y cubos 3D abstractos que no guardan relación con el producto. | La geometría representa la arquitectura real: topologías de red, anillos de sincronización y manifiestos SHA. |
| **4** | **Saturación de Estrellitas (`✦`, `✨`)** | Iconos de destellos en cada titular para denotar "inteligencia" o "magia". | Erradicación total de destellos. Uso de nomenclatura de sistemas: `SHA-256`, `KERNEL 2.2`, `ORBITAL BUS`. |
| **5** | **Prosa de Marketing Hueca** | *"Revolucione su productividad con el poder ilimitado de la próxima generación"*. | Tono técnico conciso: *"Ecosistema desacoplado de software soberano, verificación criptográfica y ejecución local"*. |
| **6** | **Ausencia de Datos Verificables** | Métricas inventadas estilo *"99.9% de satisfacción"* o tarjetas sin contenido real. | Telemetría real: tamaño en MB de binarios, versiones semánticas (`v2.2.0`), hashes de integridad verificables. |
| **7** | **Bordes de Neón Continuos** | Todos los contenedores brillan intensamente con sombras púrpuras pesadas. | Iluminación reactiva selectiva: la luz sólo existe donde el cursor del usuario interactúa (Pointer Spotlight). |
| **8** | **Rebote Gelatinoso Excesivo** | Animaciones que oscilan durante segundos haciendo que el usuario espere para poder interactuar. | Física de amortiguamiento crítico ($\zeta = 1.0$): parada firme, ágil y sin rebote residual. |
| **9** | **Botones Fantasma sin Etiquetas** | Iconos crípticos sin atributos `aria-label`, tooltip ni indicación de estado accesible. | Todo control interactivo posee tooltip explicativo, foco accesible visible y atributos ARIA rigurosos. |
| **10**| **Cursor Fantasma en Móvil** | Punteros personalizados que dejan círculos huérfanos congelados en pantallas táctiles. | Desconexión inmediata mediante `@media (pointer: coarse)` y desmontaje de eventos táctiles. |
