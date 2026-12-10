---
layout: default
title: Inicio
nav_order: 1
---

<div class="bento-grid">

  <div class="bento-tile bento-tile--hero bento-tile--accent">
    <p class="hero-eyebrow">IBERO CDMX · Ingeniería en Inteligencia Artificial</p>
    <h1 class="hero-title">Emiliano Hernández Barranco</h1>
    <p class="hero-subtitle">Matemáticas Competitivas (IMO / OMM) · Semillero Ibero (IA &amp; Cloud/Datos)</p>

    <div class="hero-bio">
      <p>Actualmente soy estudiante de segundo semestre; formo parte de la comunidad Semillero Ibero, particularmente en los grupos de <strong>Inteligencia Artificial</strong> y <strong>Cloud y Datos</strong>. Esta comunidad busca impulsar el crecimiento conjunto entre alumnos, pues entre todos compartimos nuestra experiencia y aprendemos los unos de los otros. Asimismo, este es uno de los grupos representativos de la Universidad Iberoamericana para participar en competencias de tecnología.</p>
      <p>Me interesan mucho las matemáticas y la tecnología (razón por la cual elegí la carrera de Ingeniería en Inteligencia Artificial). Desde primaria participé en diversos concursos a nivel nacional e internacional, como la OMMEB, IMC, OMM e IMO (la olimpiada de matemáticas más prestigiosa a nivel internacional). En mi tiempo libre me gusta jugar billar, tenis de mesa o ajedrez.</p>
    </div>

    <div class="contact-list">
      <span class="portfolio-badge">Python</span>
      <span class="portfolio-badge">C</span>
      <span class="portfolio-badge">NetworkX</span>
      <span class="portfolio-badge">LaTeX</span>
    </div>

    <div class="hero-actions">
      <a class="btn-primary" href="{{ '/proyectos/' | relative_url }}">Explorar Proyectos →</a>
      <a class="btn-secondary" href="mailto:emibarrancoh@gmail.com">Correo</a>
      <a class="btn-secondary" href="https://github.com/Hdz1243" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a class="btn-secondary" href="https://www.linkedin.com/in/emiliano-hern%C3%A1ndez-barranco-64753b437/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </div>
  </div>

  <div class="bento-tile bento-tile--highlights">
    <h2>Logros Destacados</h2>
    <ul class="highlight-list">
      <li class="highlight-item">
        <span class="highlight-dot" aria-hidden="true"></span>
        <div>
          <a href="{{ '/competencias/hackathon-tlali/' | relative_url }}"><strong>3.er Lugar — Hackathon de IA (Tlalli)</strong></a>
          <p>IBERO · Saptiva AI, categoría Medio Ambiente</p>
        </div>
      </li>
      <li class="highlight-item">
        <span class="highlight-dot" aria-hidden="true"></span>
        <div>
          <a href="{{ '/acreditaciones/' | relative_url }}"><strong>Akamai Networking Fundamentals</strong></a>
          <p>Certificación verificada vía Coursera</p>
        </div>
      </li>
      <li class="highlight-item">
        <span class="highlight-dot" aria-hidden="true"></span>
        <div>
          <a href="{{ '/competencias/olimpiadas-matematicas/' | relative_url }}"><strong>Olimpiadas de Matemáticas</strong></a>
          <p>Participación en OMMEB, IMC, OMM e IMO</p>
        </div>
      </li>
    </ul>
  </div>

  <div class="bento-tile bento-tile--full">
    <div class="semester-switcher__header">
      <h2>Proyectos por Semestre</h2>
      <div class="semester-tabs" role="tablist" aria-label="Semestres">
        <button type="button" class="semester-tab is-active is-unlocked" data-semester-tab="1" role="tab" aria-selected="true" aria-controls="semester-panel-1" title="Primer Semestre · Completado">01</button>
        <button type="button" class="semester-tab is-unlocked" data-semester-tab="2" role="tab" aria-selected="false" aria-controls="semester-panel-2" title="Segundo Semestre · En curso">02</button>
        <button type="button" class="semester-tab is-upcoming" data-semester-tab="3" role="tab" aria-selected="false" aria-controls="semester-panel-3" title="Tercer Semestre · Próximamente">03</button>
        <button type="button" class="semester-tab is-upcoming" data-semester-tab="4" role="tab" aria-selected="false" aria-controls="semester-panel-4" title="Cuarto Semestre · Próximamente">04</button>
        <button type="button" class="semester-tab is-upcoming" data-semester-tab="5" role="tab" aria-selected="false" aria-controls="semester-panel-5" title="Quinto Semestre · Próximamente">05</button>
        <button type="button" class="semester-tab is-upcoming" data-semester-tab="6" role="tab" aria-selected="false" aria-controls="semester-panel-6" title="Sexto Semestre · Próximamente">06</button>
        <button type="button" class="semester-tab is-upcoming" data-semester-tab="7" role="tab" aria-selected="false" aria-controls="semester-panel-7" title="Séptimo Semestre · Próximamente">07</button>
        <button type="button" class="semester-tab is-upcoming" data-semester-tab="8" role="tab" aria-selected="false" aria-controls="semester-panel-8" title="Octavo Semestre · Próximamente">08</button>
      </div>
    </div>

    <div id="semester-panel-1" class="semester-panel" data-semester-panel="1" role="tabpanel">
      <div class="project-meta">
        <span class="portfolio-badge portfolio-badge--accent">Primer Semestre · Completado</span>
        <span>3 materias · Python, C, NetworkX · <a href="{{ '/proyectos/semestre-1/' | relative_url }}">Ver índice del semestre →</a></span>
      </div>

      <div class="portfolio-grid portfolio-grid--3">
        <div class="portfolio-card portfolio-card--accent">
          <div class="svg-thumb">
            <svg viewBox="0 0 320 160" width="320" height="160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafo de red del Metro CDMX con ruta óptima MDP">
              <g stroke="#262B36" stroke-width="1" opacity="0.65">
                <line x1="0" y1="40" x2="320" y2="40" />
                <line x1="0" y1="80" x2="320" y2="80" />
                <line x1="0" y1="120" x2="320" y2="120" />
                <line x1="80" y1="0" x2="80" y2="160" />
                <line x1="160" y1="0" x2="160" y2="160" />
                <line x1="240" y1="0" x2="240" y2="160" />
              </g>
              <g fill="none" stroke="#94A3B8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.45">
                <polyline points="26,34 86,34 134,68 206,36 286,44" />
                <polyline points="38,132 106,120 158,126 226,128 292,108" />
                <line x1="86" y1="34" x2="106" y2="120" />
                <line x1="206" y1="36" x2="226" y2="128" />
                <line x1="134" y1="68" x2="158" y2="126" />
              </g>
              <polyline fill="none" stroke="#E00034" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="0.22" points="42,102 96,74 156,74 202,94 274,58" />
              <polyline fill="none" stroke="#E00034" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="42,102 96,74 156,74 202,94 274,58" />
              <g fill="#262B36" stroke="#94A3B8" stroke-width="1.4">
                <circle cx="26" cy="34" r="3.5" />
                <circle cx="86" cy="34" r="3.5" />
                <circle cx="134" cy="68" r="3.5" />
                <circle cx="206" cy="36" r="3.5" />
                <circle cx="286" cy="44" r="3.5" />
                <circle cx="38" cy="132" r="3.5" />
                <circle cx="106" cy="120" r="3.5" />
                <circle cx="158" cy="126" r="3.5" />
                <circle cx="226" cy="128" r="3.5" />
                <circle cx="292" cy="108" r="3.5" />
              </g>
              <g>
                <circle cx="42" cy="102" r="5" fill="#F8FAFC" stroke="#E00034" stroke-width="2" />
                <circle cx="96" cy="74" r="4.5" fill="#F8FAFC" stroke="#E00034" stroke-width="2" />
                <circle cx="156" cy="74" r="4.5" fill="#F8FAFC" stroke="#E00034" stroke-width="2" />
                <circle cx="202" cy="94" r="4.5" fill="#F8FAFC" stroke="#E00034" stroke-width="2" />
                <circle cx="274" cy="58" r="10" fill="#E00034" opacity="0.24" />
                <circle cx="274" cy="58" r="5.5" fill="#E00034" stroke="#F8FAFC" stroke-width="2" />
              </g>
              <text x="16" y="148" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9">MDP · VALUE ITERATION · γ=0.99</text>
            </svg>
          </div>
          <span class="portfolio-badge">Matemáticas Discretas · Python · NetworkX</span>
          <h3><a href="{{ '/proyectos/semestre-1/matematicas-discretas/' | relative_url }}">MDP Metro CDMX</a></h3>
          <p>Optimización de rutas en el Metro de la Ciudad de México modelada como Proceso de Decisión de Markov con iteración de valor en casos ideal y realista.</p>
          <a href="{{ '/proyectos/semestre-1/matematicas-discretas/' | relative_url }}">Ver proyecto →</a>
        </div>

        <div class="portfolio-card portfolio-card--accent">
          <div class="svg-thumb">
            <svg viewBox="0 0 320 160" width="320" height="160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabla de amortización en terminal para simulador de tarjetas de crédito en C">
              <rect x="18" y="14" width="284" height="132" rx="8" fill="#0E1014" stroke="#262B36" stroke-width="1.5" />
              <line x1="18" y1="36" x2="302" y2="36" stroke="#262B36" stroke-width="1" />
              <circle cx="33" cy="25" r="3" fill="#E00034" />
              <circle cx="44" cy="25" r="3" fill="#262B36" />
              <circle cx="55" cy="25" r="3" fill="#262B36" />
              <text x="72" y="28" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8.5">./simulador_tdc --csv TDC_Datos.txt</text>
              <text x="30" y="53" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="8.5">MES   SALDO      INT+IVA    PAGO</text>
              <line x1="30" y1="59" x2="290" y2="59" stroke="#262B36" stroke-width="1" />
              <text x="30" y="74" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8.5">01    $18,500    $716.80    $2,400</text>
              <rect x="234" y="67" width="54" height="6" rx="2" fill="#E00034" opacity="0.85" />
              <text x="30" y="92" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8.5">04    $13,420    $519.90    $2,400</text>
              <rect x="234" y="85" width="39" height="6" rx="2" fill="#E00034" opacity="0.65" />
              <text x="30" y="110" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8.5">08    $6,180     $239.40    $2,400</text>
              <rect x="234" y="103" width="20" height="6" rx="2" fill="#E00034" opacity="0.48" />
              <line x1="30" y1="120" x2="290" y2="120" stroke="#262B36" stroke-width="1" />
              <text x="30" y="135" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="8.5">11    SALDO FINAL: $0.00</text>
              <rect x="218" y="127" width="70" height="10" rx="3" fill="#E00034" opacity="0.2" stroke="#E00034" stroke-width="1" />
              <text x="228" y="135" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="7.5">LIQUIDADO</text>
            </svg>
          </div>
          <span class="portfolio-badge">Fundamentos de Programación · C · CSV</span>
          <h3><a href="{{ '/proyectos/semestre-1/fundamentos-programacion/' | relative_url }}">Simulador TDC en C</a></h3>
          <p>Simulador interactivo en consola con catálogo CSV para proyectar amortización mes a mes, intereses, IVA del 16%, pago mínimo y anualidades.</p>
          <a href="{{ '/proyectos/semestre-1/fundamentos-programacion/' | relative_url }}">Ver proyecto →</a>
        </div>

        <div class="portfolio-card portfolio-card--accent">
          <div class="svg-thumb">
            <svg viewBox="0 0 320 160" width="320" height="160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trayectorias estocásticas de simulación Monte Carlo">
              <g stroke="#262B36" stroke-width="1">
                <line x1="28" y1="22" x2="28" y2="132" />
                <line x1="28" y1="132" x2="296" y2="132" />
                <line x1="28" y1="95" x2="296" y2="95" stroke-dasharray="3 4" opacity="0.65" />
                <line x1="28" y1="58" x2="296" y2="58" stroke-dasharray="3 4" opacity="0.65" />
              </g>
              <g fill="none" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
                <polyline opacity="0.26" points="28,116 64,108 100,115 136,98 172,106 208,86 244,72 288,46" />
                <polyline opacity="0.34" points="28,116 64,112 100,98 136,104 172,82 208,74 244,58 288,30" />
                <polyline opacity="0.28" points="28,116 64,120 100,112 136,118 172,110 208,116 244,108 288,104" />
                <polyline opacity="0.38" points="28,116 64,109 100,103 136,92 172,89 208,78 244,70 288,58" />
                <polyline opacity="0.24" points="28,116 64,118 100,122 136,115 172,123 208,119 244,125 288,120" />
                <polyline opacity="0.32" points="28,116 64,114 100,107 136,102 172,96 208,92 244,86 288,82" />
              </g>
              <polyline fill="none" stroke="#E00034" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.22" points="28,116 64,112 100,106 136,99 172,90 208,82 244,72 288,62" />
              <polyline fill="none" stroke="#E00034" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="28,116 64,112 100,106 136,99 172,90 208,82 244,72 288,62" />
              <circle cx="288" cy="30" r="3" fill="#94A3B8" />
              <circle cx="288" cy="62" r="4.5" fill="#E00034" stroke="#F8FAFC" stroke-width="1.5" />
              <circle cx="288" cy="104" r="3" fill="#94A3B8" />
              <text x="256" y="25" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8">P90</text>
              <text x="256" y="57" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="8.5">P50</text>
              <text x="256" y="116" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8">P10</text>
              <text x="28" y="148" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9">N=1,000 · GBM · MONTE CARLO</text>
            </svg>
          </div>
          <span class="portfolio-badge">Pensamiento de Ingeniería · Python · NumPy</span>
          <h3><a href="{{ '/proyectos/semestre-1/pensamiento-ingenieria/' | relative_url }}">Simulación Monte Carlo</a></h3>
          <p>Simulación de 1,000 trayectorias de inversión con movimiento browniano geométrico, visualización en Matplotlib y análisis de percentiles.</p>
          <a href="{{ '/proyectos/semestre-1/pensamiento-ingenieria/' | relative_url }}">Ver proyecto →</a>
        </div>
      </div>
    </div>

    <div id="semester-panel-2" class="semester-panel" data-semester-panel="2" role="tabpanel" hidden>
      <div class="portfolio-card portfolio-card--accent">
        <span class="portfolio-badge portfolio-badge--accent">En curso · Desbloqueado</span>
        <h3><a href="{{ '/proyectos/semestre-2/' | relative_url }}">Segundo Semestre — Ingeniería en Inteligencia Artificial</a></h3>
        <p>Primer Semestre completado. Actualmente cursando el segundo semestre de Ingeniería en Inteligencia Artificial en la IBERO CDMX; los proyectos, prácticas y código fuente de esta etapa se publicarán aquí conforme avancen las asignaturas.</p>
        <a href="{{ '/proyectos/semestre-2/' | relative_url }}">Abrir Segundo Semestre →</a>
      </div>
    </div>

    <div id="semester-panel-3" class="semester-panel" data-semester-panel="3" role="tabpanel" hidden>
      <div class="portfolio-card">
        <span class="portfolio-badge">Próximamente</span>
        <h3><a href="{{ '/proyectos/semestre-3/' | relative_url }}">Tercer Semestre</a></h3>
        <p>Espacio reservado para las materias y proyectos del tercer semestre de Ingeniería en Inteligencia Artificial.</p>
        <a href="{{ '/proyectos/semestre-3/' | relative_url }}">Ver Tercer Semestre →</a>
      </div>
    </div>

    <div id="semester-panel-4" class="semester-panel" data-semester-panel="4" role="tabpanel" hidden>
      <div class="portfolio-card">
        <span class="portfolio-badge">Próximamente</span>
        <h3><a href="{{ '/proyectos/semestre-4/' | relative_url }}">Cuarto Semestre</a></h3>
        <p>Espacio reservado para las materias y proyectos del cuarto semestre de Ingeniería en Inteligencia Artificial.</p>
        <a href="{{ '/proyectos/semestre-4/' | relative_url }}">Ver Cuarto Semestre →</a>
      </div>
    </div>

    <div id="semester-panel-5" class="semester-panel" data-semester-panel="5" role="tabpanel" hidden>
      <div class="portfolio-card">
        <span class="portfolio-badge">Próximamente</span>
        <h3><a href="{{ '/proyectos/semestre-5/' | relative_url }}">Quinto Semestre</a></h3>
        <p>Espacio reservado para las materias y proyectos del quinto semestre de Ingeniería en Inteligencia Artificial.</p>
        <a href="{{ '/proyectos/semestre-5/' | relative_url }}">Ver Quinto Semestre →</a>
      </div>
    </div>

    <div id="semester-panel-6" class="semester-panel" data-semester-panel="6" role="tabpanel" hidden>
      <div class="portfolio-card">
        <span class="portfolio-badge">Próximamente</span>
        <h3><a href="{{ '/proyectos/semestre-6/' | relative_url }}">Sexto Semestre</a></h3>
        <p>Espacio reservado para las materias y proyectos del sexto semestre de Ingeniería en Inteligencia Artificial.</p>
        <a href="{{ '/proyectos/semestre-6/' | relative_url }}">Ver Sexto Semestre →</a>
      </div>
    </div>

    <div id="semester-panel-7" class="semester-panel" data-semester-panel="7" role="tabpanel" hidden>
      <div class="portfolio-card">
        <span class="portfolio-badge">Próximamente</span>
        <h3><a href="{{ '/proyectos/semestre-7/' | relative_url }}">Séptimo Semestre</a></h3>
        <p>Espacio reservado para las materias y proyectos del séptimo semestre de Ingeniería en Inteligencia Artificial.</p>
        <a href="{{ '/proyectos/semestre-7/' | relative_url }}">Ver Séptimo Semestre →</a>
      </div>
    </div>

    <div id="semester-panel-8" class="semester-panel" data-semester-panel="8" role="tabpanel" hidden>
      <div class="portfolio-card">
        <span class="portfolio-badge">Próximamente</span>
        <h3><a href="{{ '/proyectos/semestre-8/' | relative_url }}">Octavo Semestre</a></h3>
        <p>Espacio reservado para las materias y proyectos del octavo semestre de Ingeniería en Inteligencia Artificial.</p>
        <a href="{{ '/proyectos/semestre-8/' | relative_url }}">Ver Octavo Semestre →</a>
      </div>
    </div>
  </div>

  <div class="bento-tile bento-tile--third">
    <span class="portfolio-badge portfolio-badge--accent">Certificación verificada</span>
    <h3><a href="{{ '/acreditaciones/' | relative_url }}">Acreditaciones</a></h3>
    <p><strong>Akamai Networking Fundamentals</strong> vía Coursera con verificación oficial y certificado PDF integrado, junto al registro de credenciales futuras.</p>
    <a href="{{ '/acreditaciones/' | relative_url }}">Ver Acreditaciones →</a>
  </div>

  <div class="bento-tile bento-tile--third">
    <span class="portfolio-badge portfolio-badge--accent">IA &amp; Matemáticas</span>
    <h3><a href="{{ '/competencias/' | relative_url }}">Competencias</a></h3>
    <p><strong>Hackathon de IA — Tlalli</strong> (3.er lugar por equipos) y trayectoria en <strong>Olimpiadas de Matemáticas</strong> (OMMEB, IMC, OMM e IMO).</p>
    <a href="{{ '/competencias/' | relative_url }}">Ver Competencias →</a>
  </div>

  <div class="bento-tile bento-tile--third">
    <span class="portfolio-badge">Archivo</span>
    <h3><a href="{{ '/03-miscelanea/' | relative_url }}">Misceláneo</a></h3>
    <p>Artículos técnicos, ensayos académicos, trabajos meritorios de la carrera y proyectos interdisciplinarios.</p>
    <a href="{{ '/03-miscelanea/' | relative_url }}">Explorar Misceláneo →</a>
  </div>

</div>
