import os

assets_dir = r"C:\Users\mauri\.gemini\antigravity\scratch\nexora\research\nexora-visual-research\assets"
os.makedirs(assets_dir, exist_ok=True)

# 1. diagram_mouse_lerp_physics.svg
svg_lerp = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 480" width="100%" height="100%" style="background:#07090e; font-family:'JetBrains Mono', monospace;">
  <defs>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
    </radialGradient>
    <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#60a5fa"/>
    </marker>
  </defs>

  <text x="40" y="46" fill="#f8fafc" font-size="18" font-weight="bold" letter-spacing="1">POINTER PHYSICS &amp; DAMPED SPRING-MASS-DAMPER MODEL</text>
  <text x="40" y="70" fill="#64748b" font-size="12">F = -k*(x - x_target) - c*v | dt-independent integration &amp; sub-millisecond precision</text>

  <!-- Physical Trajectory Plot -->
  <g transform="translate(60, 110)">
    <!-- Axes -->
    <line x1="0" y1="260" x2="520" y2="260" stroke="#475569" stroke-width="1.5"/>
    <line x1="0" y1="0" x2="0" y2="260" stroke="#475569" stroke-width="1.5"/>
    <text x="530" y="264" fill="#94a3b8" font-size="11">Time (t)</text>
    <text x="-10" y="-10" fill="#94a3b8" font-size="11">Displacement (x)</text>

    <!-- Target asymptote -->
    <line x1="0" y1="60" x2="520" y2="60" stroke="#ef4444" stroke-width="1" stroke-dasharray="4,4" stroke-opacity="0.7"/>
    <text x="525" y="64" fill="#f87171" font-size="11">Target x(t) = X_mouse</text>

    <!-- Curves -->
    <path d="M 0,260 C 60,260 80,20 130,20 C 180,20 200,80 250,70 C 300,60 360,58 520,60" fill="none" stroke="#06b6d4" stroke-width="2"/>
    <text x="260" y="35" fill="#22d3ee" font-size="10">Underdamped (zeta = 0.5, Overshoot)</text>

    <path d="M 0,260 C 70,260 120,60 220,60 L 520,60" fill="none" stroke="#3b82f6" stroke-width="3"/>
    <text x="230" y="80" fill="#60a5fa" font-size="11" font-weight="bold">Critically Damped (zeta = 1.0, Optimal Snappy)</text>

    <path d="M 0,260 Q 150,160 520,65" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="2,3"/>
    <text x="340" y="140" fill="#94a3b8" font-size="10">Naive Frame Lerp (Lag at 60Hz)</text>
  </g>

  <!-- Vector Phase Space Diagram -->
  <g transform="translate(650, 110)">
    <rect x="0" y="0" width="260" height="260" rx="12" fill="#0b0f19" stroke="#1e293b" stroke-width="1"/>
    <text x="16" y="28" fill="#f8fafc" font-size="12" font-weight="bold">SPATIAL LERP &amp; VELOCITY</text>
    
    <circle cx="130" cy="130" r="80" fill="none" stroke="#1e293b" stroke-dasharray="4,4"/>
    <circle cx="130" cy="130" r="40" fill="none" stroke="#1e293b" stroke-dasharray="4,4"/>
    <line x1="130" y1="30" x2="130" y2="230" stroke="#1e293b"/>
    <line x1="30" y1="130" x2="230" y2="130" stroke="#1e293b"/>

    <circle cx="180" cy="70" r="6" fill="#ef4444"/>
    <text x="192" y="74" fill="#f87171" font-size="10">Pointer (x, y)</text>

    <circle cx="120" cy="150" r="8" fill="#3b82f6"/>
    <text x="70" y="175" fill="#60a5fa" font-size="10">Orbiter Node</text>

    <line x1="120" y1="150" x2="168" y2="86" stroke="#60a5fa" stroke-width="2" marker-end="url(#arrow)"/>
    <text x="150" y="125" fill="#93c5fd" font-size="9">v(t)</text>
  </g>

  <!-- Formula Callout Footer -->
  <g transform="translate(60, 400)">
    <rect x="0" y="0" width="850" height="52" rx="8" fill="#0d1322" stroke="#1d283a" stroke-width="1"/>
    <text x="20" y="24" fill="#94a3b8" font-size="11">Euler Step: x_{t+dt} = x_t + v_t * dt | Acceleration: a = (F_spring + F_damping) / m = (-k * delta_x - c * v) / m</text>
    <text x="20" y="42" fill="#64748b" font-size="10">Time Delta Normalization: lerpFactor = 1.0 - exp(-decay * dt) ensures identical behavior across 60Hz, 120Hz and 165Hz displays.</text>
  </g>
</svg>"""

with open(os.path.join(assets_dir, 'diagram_mouse_lerp_physics.svg'), 'w', encoding='utf-8') as f:
    f.write(svg_lerp)

# 2. diagram_agent_topology_mesh.svg
svg_topology = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 520" width="100%" height="100%" style="background:#07090e; font-family:'JetBrains Mono', monospace;">
  <defs>
    <linearGradient id="nodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.6"/>
      <stop offset="60%" stop-color="#0284c7" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
    </radialGradient>
    <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <rect width="960" height="520" fill="#07090e"/>
  <text x="40" y="42" fill="#f8fafc" font-size="18" font-weight="bold" letter-spacing="1">NEXORA AGENT &amp; TOOL ORCHESTRATION TOPOLOGY</text>
  <text x="40" y="64" fill="#64748b" font-size="12">Dissected from multi-agent orchestration references (Locally / Ask Rune / Veyra integrations)</text>

  <circle cx="480" cy="280" r="210" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="6,6"/>
  <circle cx="480" cy="280" r="140" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3,3"/>
  <circle cx="480" cy="280" r="70" fill="url(#coreGlow)"/>

  <path d="M 480,280 C 420,200 360,180 260,170" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="4,4"/>
  <path d="M 480,280 C 540,200 600,180 700,170" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="4,4"/>
  <path d="M 480,280 C 420,360 360,380 260,390" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="4,4"/>
  <path d="M 480,280 C 540,360 600,380 700,390" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="4,4"/>

  <g transform="translate(480, 280)" filter="url(#softGlow)">
    <circle cx="0" cy="0" r="34" fill="#0284c7" stroke="#38bdf8" stroke-width="2.5"/>
    <g stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round">
      <line x1="0" y1="-16" x2="0" y2="16"/>
      <line x1="-16" y1="0" x2="16" y2="0"/>
      <line x1="-11" y1="-11" x2="11" y2="11"/>
      <line x1="-11" y1="11" x2="11" y2="-11"/>
    </g>
    <circle cx="0" cy="0" r="6" fill="#f8fafc"/>
  </g>
  <text x="480" y="335" fill="#e2e8f0" font-size="12" font-weight="bold" text-anchor="middle">NEXORA KERNEL</text>
  <text x="480" y="350" fill="#38bdf8" font-size="10" text-anchor="middle">Active Orchestrator</text>

  <!-- Node 1: Top-Left: Customers & Identity -->
  <g transform="translate(160, 140)">
    <rect x="0" y="0" width="190" height="64" rx="10" fill="url(#nodeGrad)" stroke="#1e293b" stroke-width="1.5"/>
    <circle cx="175" cy="15" r="8" fill="#10b981"/>
    <polyline points="172,15 174,17 178,13" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
    <text x="20" y="28" fill="#f8fafc" font-size="12" font-weight="bold">Customers &amp; People</text>
    <text x="20" y="46" fill="#94a3b8" font-size="10">Identity, org units, keys</text>
  </g>

  <!-- Node 2: Top-Right: Contracts & Releases -->
  <g transform="translate(610, 140)">
    <rect x="0" y="0" width="190" height="64" rx="10" fill="url(#nodeGrad)" stroke="#1e293b" stroke-width="1.5"/>
    <circle cx="175" cy="15" r="8" fill="#10b981"/>
    <polyline points="172,15 174,17 178,13" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
    <text x="20" y="28" fill="#f8fafc" font-size="12" font-weight="bold">Contracts &amp; Tasks</text>
    <text x="20" y="46" fill="#94a3b8" font-size="10">Releases, verification, CI</text>
  </g>

  <!-- Node 3: Bottom-Left: Balances & Storage -->
  <g transform="translate(160, 360)">
    <rect x="0" y="0" width="190" height="64" rx="10" fill="url(#nodeGrad)" stroke="#1e293b" stroke-width="1.5"/>
    <circle cx="175" cy="15" r="8" fill="#10b981"/>
    <polyline points="172,15 174,17 178,13" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
    <text x="20" y="28" fill="#f8fafc" font-size="12" font-weight="bold">Balances &amp; Storage</text>
    <text x="20" y="46" fill="#94a3b8" font-size="10">Signed URLs, private vault</text>
  </g>

  <!-- Node 4: Bottom-Right: Messages & Auditing -->
  <g transform="translate(610, 360)">
    <rect x="0" y="0" width="190" height="64" rx="10" fill="url(#nodeGrad)" stroke="#1e293b" stroke-width="1.5"/>
    <circle cx="175" cy="15" r="8" fill="#10b981"/>
    <polyline points="172,15 174,17 178,13" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
    <text x="20" y="28" fill="#f8fafc" font-size="12" font-weight="bold">Messages &amp; Auditing</text>
    <text x="20" y="46" fill="#94a3b8" font-size="10">DAL stream, event bridge</text>
  </g>
</svg>"""

with open(os.path.join(assets_dir, 'diagram_agent_topology_mesh.svg'), 'w', encoding='utf-8') as f:
    f.write(svg_topology)

# 3. diagram_card_fanning_stack.svg
svg_cards = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 520" width="100%" height="100%" style="background:#07090e; font-family:'JetBrains Mono', monospace;">
  <defs>
    <linearGradient id="cardA" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="cardB" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0a0f1d"/>
    </linearGradient>
    <linearGradient id="cardC" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#312e81"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
  </defs>

  <rect width="960" height="520" fill="#07090e"/>
  <text x="40" y="42" fill="#f8fafc" font-size="18" font-weight="bold" letter-spacing="1">FANNING 3D ISOMETRIC STACK &amp; PARALLAX KINEMATICS</text>
  <text x="40" y="64" fill="#64748b" font-size="12">Reverse-engineered from 'The whole f*cking studio' 20-repo physics stack reference</text>

  <g transform="translate(180, 110)">
    <!-- Card 1 -->
    <g transform="translate(0, 70) rotate(-16) scale(0.85)" opacity="0.6">
      <rect x="0" y="0" width="240" height="300" rx="16" fill="url(#cardA)" stroke="#475569" stroke-width="1.5"/>
      <text x="24" y="80" fill="#cbd5e1" font-size="18" font-weight="bold">Lottie Vector</text>
      <text x="24" y="105" fill="#64748b" font-size="12">Motion Layer</text>
      <circle cx="120" cy="180" r="45" fill="none" stroke="#818cf8" stroke-width="2" stroke-dasharray="4,4"/>
    </g>

    <!-- Card 2 -->
    <g transform="translate(340, 100) rotate(14) scale(0.9)" opacity="0.75">
      <rect x="0" y="0" width="240" height="300" rx="16" fill="url(#cardB)" stroke="#334155" stroke-width="1.5"/>
      <text x="24" y="80" fill="#cbd5e1" font-size="18" font-weight="bold">Jolt Physics</text>
      <text x="24" y="105" fill="#64748b" font-size="12">Rigid Body Engine</text>
      <rect x="80" y="140" width="80" height="80" rx="8" fill="none" stroke="#34d399" stroke-width="2"/>
    </g>

    <!-- Card 3 -->
    <g transform="translate(110, 40) rotate(-6) scale(0.95)" opacity="0.9">
      <rect x="0" y="0" width="250" height="310" rx="16" fill="url(#cardC)" stroke="#6366f1" stroke-width="1.5"/>
      <text x="24" y="80" fill="#ffffff" font-size="18" font-weight="bold">Three.quarks</text>
      <text x="24" y="105" fill="#94a3b8" font-size="12">GPU Particle System</text>
      <circle cx="125" cy="190" r="50" fill="none" stroke="#a5b4fc" stroke-width="1"/>
    </g>

    <!-- Card 4: Foreground Focus -->
    <g transform="translate(230, 20) rotate(1)">
      <rect x="0" y="0" width="260" height="320" rx="18" fill="#0d1424" stroke="#38bdf8" stroke-width="2"/>
      <rect x="24" y="24" width="80" height="14" rx="7" fill="#0284c7"/>
      <text x="32" y="35" fill="#f0f9ff" font-size="10" font-weight="bold">MCP ACTIVE</text>
      <text x="24" y="80" fill="#ffffff" font-size="20" font-weight="bold">MCP for Blender</text>
      <text x="24" y="104" fill="#38bdf8" font-size="12">Claude-controlled 3D scenes</text>
      
      <g transform="translate(130, 190)" stroke="#e2e8f0" stroke-width="2" fill="none">
        <polygon points="0,-35 30,-18 30,18 0,35 -30,18 -30,-18" stroke="#38bdf8" fill="#0284c7" fill-opacity="0.1"/>
        <line x1="0" y1="-35" x2="0" y2="35" stroke="#38bdf8" stroke-opacity="0.6"/>
      </g>
      
      <rect x="24" y="260" width="212" height="36" rx="10" fill="#1e293b" stroke="#475569" stroke-width="1"/>
      <text x="130" y="283" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">Inspect Node ↗</text>
    </g>
  </g>

  <g transform="translate(60, 460)">
    <rect x="0" y="0" width="840" height="40" rx="8" fill="#0b0f19" stroke="#1e293b" stroke-width="1"/>
    <text x="20" y="25" fill="#94a3b8" font-size="11">Rotational Transform: rotateZ(i * 7deg - offset) | Perspective: 1200px | Spring: stiffness 280, damping 24</text>
  </g>
</svg>"""

with open(os.path.join(assets_dir, 'diagram_card_fanning_stack.svg'), 'w', encoding='utf-8') as f:
    f.write(svg_cards)

# 4. brand_identity_candidates.svg
svg_brand = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 620" width="100%" height="100%" style="background:#05070c; font-family:'JetBrains Mono', monospace;">
  <defs>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
    <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#2563eb"/>
    </linearGradient>
  </defs>

  <rect width="1000" height="620" fill="#05070c"/>
  <text x="40" y="46" fill="#f8fafc" font-size="20" font-weight="bold" letter-spacing="1.5">NEXORA BRAND ENGINEERING: 5 LOGOMARK CANDIDATES</text>
  <text x="40" y="72" fill="#64748b" font-size="12">Architectural, SVG-native, monolithic geometry replacing generic AI templates</text>

  <!-- Concept A -->
  <g transform="translate(40, 110)">
    <rect x="0" y="0" width="168" height="200" rx="12" fill="#0b0e17" stroke="#1e293b" stroke-width="1.5"/>
    <text x="84" y="32" fill="#94a3b8" font-size="11" font-weight="bold" text-anchor="middle">A: MONOLITH ECLIPSE</text>
    <g transform="translate(84, 105)">
      <circle cx="0" cy="0" r="38" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="2,4"/>
      <rect x="-24" y="-34" width="16" height="68" rx="3" fill="#f8fafc"/>
      <circle cx="14" cy="0" r="22" fill="none" stroke="url(#cyanGrad)" stroke-width="4"/>
      <circle cx="14" cy="0" r="6" fill="#38bdf8"/>
    </g>
    <text x="84" y="182" fill="#64748b" font-size="9" text-anchor="middle">Aperture &amp; Pillar</text>
  </g>

  <!-- Concept B -->
  <g transform="translate(232, 110)">
    <rect x="0" y="0" width="168" height="200" rx="12" fill="#0b0e17" stroke="#1e293b" stroke-width="1.5"/>
    <text x="84" y="32" fill="#94a3b8" font-size="11" font-weight="bold" text-anchor="middle">B: DUAL RESONANCE</text>
    <g transform="translate(84, 105)">
      <ellipse cx="-10" cy="0" rx="32" ry="16" transform="rotate(-35)" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
      <ellipse cx="10" cy="0" rx="32" ry="16" transform="rotate(35)" fill="none" stroke="url(#goldGrad)" stroke-width="2.5"/>
      <circle cx="0" cy="0" r="7" fill="#ffffff"/>
    </g>
    <text x="84" y="182" fill="#64748b" font-size="9" text-anchor="middle">Dual Interlocking Orbit</text>
  </g>

  <!-- Concept C -->
  <g transform="translate(424, 110)">
    <rect x="0" y="0" width="168" height="200" rx="12" fill="#0d1322" stroke="#38bdf8" stroke-width="2"/>
    <text x="84" y="32" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">C: MONOLITHIC GATE</text>
    <g transform="translate(84, 105)">
      <rect x="-32" y="-32" width="64" height="64" rx="14" fill="#070a13" stroke="#1e293b" stroke-width="1"/>
      <circle cx="0" cy="0" r="26" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="140 24"/>
      <circle cx="0" cy="0" r="16" fill="none" stroke="#f8fafc" stroke-width="2" stroke-dasharray="80 20"/>
      <rect x="-4" y="-12" width="8" height="24" rx="2" fill="#ffffff"/>
      <circle cx="0" cy="-26" r="3.5" fill="#38bdf8"/>
    </g>
    <text x="84" y="182" fill="#38bdf8" font-size="9" text-anchor="middle">Selected Production Mark</text>
  </g>

  <!-- Concept D -->
  <g transform="translate(616, 110)">
    <rect x="0" y="0" width="168" height="200" rx="12" fill="#0b0e17" stroke="#1e293b" stroke-width="1.5"/>
    <text x="84" y="32" fill="#94a3b8" font-size="11" font-weight="bold" text-anchor="middle">D: TOPOLOGICAL KNOT</text>
    <g transform="translate(84, 105)">
      <path d="M -24,-20 C -4, -36 32, -10 24, 14 C 18, 30 -16, 32 -26, 10 C -34, -8 -2, -26 18, -26" fill="none" stroke="#a855f7" stroke-width="3" stroke-linecap="round"/>
      <circle cx="-4" cy="-3" r="5" fill="#f8fafc"/>
    </g>
    <text x="84" y="182" fill="#64748b" font-size="9" text-anchor="middle">Infinite State Machine</text>
  </g>

  <!-- Concept E -->
  <g transform="translate(808, 110)">
    <rect x="0" y="0" width="168" height="200" rx="12" fill="#0b0e17" stroke="#1e293b" stroke-width="1.5"/>
    <text x="84" y="32" fill="#94a3b8" font-size="11" font-weight="bold" text-anchor="middle">E: CHRONO-PRISM</text>
    <g transform="translate(84, 105)">
      <polygon points="0,-34 32,24 -32,24" fill="none" stroke="#475569" stroke-width="2"/>
      <line x1="-32" y1="0" x2="0" y2="-34" stroke="#38bdf8" stroke-width="2"/>
      <line x1="0" y1="-34" x2="16" y2="-4" stroke="#f8fafc" stroke-width="2"/>
      <line x1="16" y1="-4" x2="32" y2="24" stroke="#d97706" stroke-width="2"/>
      <circle cx="0" cy="4" r="6" fill="#ffffff"/>
    </g>
    <text x="84" y="182" fill="#64748b" font-size="9" text-anchor="middle">Optics &amp; Chronology</text>
  </g>

  <!-- Typography Hierarchy Comparison -->
  <g transform="translate(40, 340)">
    <rect x="0" y="0" width="920" height="240" rx="12" fill="#070a13" stroke="#1e293b" stroke-width="1.5"/>
    <text x="28" y="36" fill="#f8fafc" font-size="14" font-weight="bold">TYPOGRAPHIC COMPOSITION &amp; KERNING SYSTEM</text>
    <text x="28" y="58" fill="#64748b" font-size="11">Primary Display: Geist / Inter Tight Display (-0.04em tracking) | Mono System: JetBrains Mono (+0.05em)</text>

    <g transform="translate(40, 120)">
      <text x="0" y="0" fill="#ffffff" font-size="42" font-weight="900" letter-spacing="-1.5">NEXORA</text>
      <text x="190" y="-18" fill="#38bdf8" font-size="11" font-weight="bold" letter-spacing="2">2.2 PRODUCTION</text>
      <text x="0" y="28" fill="#94a3b8" font-size="13" letter-spacing="0.5">Your Digital Ecosystem by Alvryx</text>
    </g>

    <g transform="translate(540, 90)">
      <text x="0" y="0" fill="#64748b" font-size="11">Scale</text>
      <text x="100" y="0" fill="#64748b" font-size="11">Size / LineHeight</text>
      <text x="260" y="0" fill="#64748b" font-size="11">Tracking</text>

      <line x1="0" y1="10" x2="340" y2="10" stroke="#1e293b"/>

      <text x="0" y="32" fill="#f8fafc" font-size="12" font-weight="bold">Hero Display</text>
      <text x="100" y="32" fill="#cbd5e1" font-size="11">clamp(2.75rem, 5vw, 4.5rem)</text>
      <text x="260" y="32" fill="#38bdf8" font-size="11">-0.035em</text>

      <text x="0" y="60" fill="#f8fafc" font-size="12" font-weight="bold">Section Header</text>
      <text x="100" y="60" fill="#cbd5e1" font-size="11">clamp(1.75rem, 3vw, 2.5rem)</text>
      <text x="260" y="60" fill="#38bdf8" font-size="11">-0.025em</text>

      <text x="0" y="88" fill="#f8fafc" font-size="12" font-weight="bold">Mono Eyebrow</text>
      <text x="100" y="88" fill="#cbd5e1" font-size="11">0.75rem / 1.5</text>
      <text x="260" y="88" fill="#38bdf8" font-size="11">+0.12em</text>
    </g>
  </g>
</svg>"""

with open(os.path.join(assets_dir, 'brand_identity_candidates.svg'), 'w', encoding='utf-8') as f:
    f.write(svg_brand)

print("Generated visual assets successfully.")
