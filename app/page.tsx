const areas = [
  { icon: "◒", name: "Economía global", detail: "Inflación, tasas, monedas y actividad", tag: "MACRO" },
  { icon: "⌁", name: "Mercados e inversiones", detail: "Activos, sectores y oportunidades", tag: "MERCADOS" },
  { icon: "✳", name: "Inteligencia artificial", detail: "Modelos, automatización y aplicaciones", tag: "IA" },
  { icon: "⌘", name: "Tecnología", detail: "Chips, robótica y computación cuántica", tag: "INNOVACIÓN" },
  { icon: "ϟ", name: "Energía e infraestructura", detail: "Nuclear, renovables y almacenamiento", tag: "ENERGÍA" },
  { icon: "◎", name: "Radar del futuro", detail: "Tendencias y señales emergentes", tag: "RADAR" }
];

const team = [
  ["Julito", "Dirección general", "JD"],
  ["Roberto", "Operaciones e inteligencia", "RO"],
  ["Nicolas", "Economía global", "NI"],
  ["Brea", "Mercados e inversiones", "BR"],
  ["Nancy", "Diseño y experiencia", "NA"],
  ["Hugo", "Datos e infraestructura", "HU"],
  ["Naza", "IA y tecnología", "NZ"],
  ["Sol", "Energía e infraestructura", "SO"],
  ["Gonza", "Verificación y riesgos", "GO"]
];

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark">E</span><span>elfuturo<small>INTELLIGENCE</small></span></a>
        <div className="nav-label">PLATAFORMA</div>
        <a className="nav-item active" href="#overview"><span>▦</span> Resumen general</a>
        <a className="nav-item" href="/tasks"><span>☷</span> Tareas y operaciones</a>
        <a className="nav-item" href="#areas"><span>◈</span> Áreas de inteligencia</a>
        <a className="nav-item" href="#team"><span>♙</span> Equipo</a>
        <a className="nav-item" href="#method"><span>⌁</span> Metodología</a>
        <div className="sidebar-bottom"><span className="pulse"></span> Plataforma en desarrollo</div>
      </aside>

      <section className="main">
        <header className="topbar"><div className="breadcrumb">ELFUTURO <span>/</span> CENTRO DE INTELIGENCIA</div><div className="top-status"><i /> MODO DE PLANIFICACIÓN</div></header>
        <div className="content" id="overview">
          <div className="eyebrow">ECONOMÍA · CIENCIA · INNOVACIÓN</div>
          <div className="hero-row"><div><h1>Entender el presente.<br/><em>Anticipar el futuro.</em></h1><p className="intro">Un centro de inteligencia para analizar los movimientos económicos y los avances tecnológicos que pueden transformar el mundo.</p></div><div className="hero-orb"><div className="orb-core">E<span>+</span></div></div></div>

          <div className="notice"><span className="notice-icon">i</span><div><strong>Panel inicial</strong><p>Esta versión establece la estructura de la plataforma. Los indicadores, noticias y análisis en vivo se conectarán a fuentes verificables en próximas etapas.</p></div><span className="notice-state">SIN DATOS EN VIVO</span></div>

          <div className="section-heading" id="areas"><div><div className="eyebrow">01 / INTELIGENCIA</div><h2>Áreas de observación</h2></div><span className="section-note">SEIS VECTORES ESTRATÉGICOS</span></div>
          <div className="area-grid">{areas.map((area) => <article className="area-card" key={area.name}><div className="area-top"><span className="area-icon">{area.icon}</span><span className="area-tag">{area.tag}</span></div><h3>{area.name}</h3><p>{area.detail}</p><span className="card-arrow">↗</span></article>)}</div>

          <div className="section-heading team-heading" id="team"><div><div className="eyebrow">02 / ORGANIZACIÓN</div><h2>Centro de operaciones</h2></div><span className="section-note">DIRECCIÓN Y ESPECIALIDADES</span></div>
          <div className="team-panel"><div className="team-lead"><div className="avatar lead-avatar">JD</div><div><strong>Julito</strong><span>Director general · Supervisión estratégica</span></div><b>DIRECCIÓN</b></div><div className="team-coordinator"><div className="avatar">RO</div><div><strong>Roberto</strong><span>Ingeniero jefe de operaciones · Análisis, coordinación y distribución de tareas</span></div><b>COORDINACIÓN</b></div><div className="team-grid">{team.slice(2).map(([name, role, initials]) => <div className="team-member" key={name}><div className="avatar">{initials}</div><div><strong>{name}</strong><span>{role}</span></div></div>)}</div></div>

          <div className="section-heading team-heading" id="method"><div><div className="eyebrow">03 / MÉTODO</div><h2>Del dato a la decisión</h2></div></div>
          <div className="method-grid"><div><span>01</span><strong>Recopilar</strong><p>Identificar información relevante y registrar su origen.</p></div><div><span>02</span><strong>Analizar</strong><p>Interpretar contexto, impacto y posibles escenarios.</p></div><div><span>03</span><strong>Verificar</strong><p>Contrastar fuentes, fechas y nivel de confianza.</p></div><div><span>04</span><strong>Distribuir</strong><p>Roberto organiza los resultados para la supervisión de Julito.</p></div></div>
          <footer><span>ELFUTURO <i>·</i> INTELLIGENCE PLATFORM</span><span>VERSIÓN 0.1.0 · BASE INICIAL</span></footer>
        </div>
      </section>
    </main>
  );
}