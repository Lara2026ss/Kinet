# NEXORA v3.1 — DOCUMENTO MAESTRO DE DIRECCIÓN ARTÍSTICA
## Creative Direction, Signature Motion & Cinematic Atmosphere

**Proyecto:** NEXORA — Your Digital Ecosystem by Alvryx  
**Versión:** 3.1.0  
**Fecha:** Octubre 2026  
**Referencias Fundacionales:** Arc (`arc.net`), UIArc (`uiarc.dev`), Pretext (`chenglou/pretext`), Curación Seccional Asimétrica.

---

## 1. El Salto Filosófico: De Plantilla Tecnológica a Objeto Digital Singular

La versión v3.0 logró una base técnica impecable (cero errores, cero overflow, buen contraste y componentes interactivos). Sin embargo, la percepción global seguía siendo la de un dashboard oscuro estándar con botones de color y tarjetas repetidas en cuadrículas de 3 columnas.

La dirección artística de **v3.1** redefine la plataforma bajo el concepto:
> **"Hardware Digital & Arquitectura Editorial Soberana"**
> NEXORA no es un SaaS; es un sistema operativo web, una suite de ingeniería independiente con la precisión táctil de un sintetizador analógico de alta gama y la elegancia espacial de una publicación editorial suiza.

### Principios Rectores de Dirección Artística

1. **Entrada Cinematográfica Memorable (Signature Brand Intro):**
   - Una aplicación de primer nivel no salta bruscamente al contenido. Presenta su firma.
   - La apertura orquesta la geometría del isotipo construyéndose en el centro de la pantalla, desvela el wordmark `NEXORA` con tipografía espaciada y realiza una transición fluida (sin saltos ni parpadeos) disolviendo el velo hacia la portada.

2. **Ruptura de la Cuadrícula Simétrica Predictiva:**
   - Prohibido el patrón repetitivo de `Título + Párrafo + 3 Tarjetas` en todas las secciones.
   - Cada sección utiliza una composición asimétrica con pesos visuales diferenciados:
     - **Bloques monumentales** de gran escala frente a paneles de telemetría compacta.
     - **Líneas de tensión arquitectónica** (reglas de 1px con gradiente) que conectan visualmente las secciones durante el scroll.
     - **Ritmo cromático:** Alternancia calculada entre Obsidiana Profunda (`#050608`), Pizarra Especular (`#0B0D12`), Marfil Arquitectónico (`#F4F1EA`) y Piedra Cálida (`#EAE5DB`).

3. **Color Funcional con Identidad Propia por Sistema:**
   - La marca NEXORA se sostiene en el equilibrio entre **Marfil Editorial** y **Obsidiana Profunda**, con el **Cobre Terracota (`#C86D51`)** como keystone.
   - Los productos tienen su propia firma cromática pura:
     - **ZenithPulse:** Ámbar Eléctrico (`#E58E3C`) — Instrumentación acústica WinUI 3.
     - **Alvryx Works:** Esmeralda de Servidor (`#10B981`) — Nube viva distribuida.
     - **Cold-Gas Lab 3D:** Cian Criogénico (`#38BDF8`) — Propulsión orbital RK4.

4. **Tipografía Jerárquica con Personalidad:**
   - **Display / Titulares:** `Space Grotesk` (tracking cerrado `-0.03em`, leading ajustado `1.02`, glifos geométricos angulares).
   - **Cuerpo Editorial:** `Plus Jakarta Sans` (legibilidad óptica contemporánea, contraste cálido).
   - **Telemetría y Datos:** `JetBrains Mono` (espaciado técnico, micro-etiquetas numéricas).

5. **Física de Movimiento Integrada (UIArc Physics):**
   - No hay animaciones puramente decorativas; el movimiento comunica estado, masa y jerarquía.
   - Se utilizan resortes críticamente amortiguados ($\zeta \approx 0.98$) que no oscilan ni producen fatiga visual.
   - Layout transitions compartidas (`layoutId`) que transforman visualmente un elemento en otro al interactuar.

---

## 2. Sistema de Superficies, Luz y Profundidad

```
[ Nivel 0: Fondo Obsidiana Base #050608 ]
       │
[ Nivel 1: Malla Arquitectónica 36×36px con regla 120px ]
       │
[ Nivel 2: Superficies Elevadas #0B0D12 con Bisel Especular 1px inset ]
       │
[ Nivel 3: Superficies Editoriales Claras #F4F1EA con Tinta #090B0F ]
       │
[ Nivel 4: Capa de Interacción Dinámica (Spotlight, Puntero, Focus Rings) ]
```

---

## 3. Coreografía de la Firma de Marca (Brand Intro Architecture)

```mermaid
sequenceDiagram
    autonumber
    participant U as Usuario
    participant I as Brand Intro Overlay
    participant L as Isotipo SVG Kinetic
    participant W as Wordmark NEXORA
    participant H as Homepage Hero

    U->>I: Carga inicial de sesión (/)
    I->>L: Revelado de ejes y ensamblaje de pilares (0.0s - 0.6s)
    L->>W: Expansión de prisma central y fundido de wordmark (0.6s - 1.2s)
    W->>I: Pulso de luz especular y disolución del telón (1.2s - 1.8s)
    I->>H: Despliegue coreografiado del Hero (1.8s - 2.2s)
    Note over I,H: Si sessionStorage registra visita o prefers-reduced-motion, salta directo a Hero sin delay.
```
