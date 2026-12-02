const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lines = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);

// Miniaturas SVG corporativas sin texto genérico
const ph = t => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0a2240"/><stop offset="1" stop-color="#0f3460"/></linearGradient></defs><rect width="400" height="220" fill="url(#g)"/><path d="M0 175 Q120 130 240 165 T400 120 V220 H0 Z" fill="#00b4f0" opacity="0.14"/><rect x="30" y="34" width="36" height="4" rx="2" fill="#00b4f0"/><text x="30" y="64" fill="#e2eaf2" font-family="sans-serif" font-weight="700" font-size="18">${esc(t)}</text></svg>`)}`;

// Logotipo vectorial fiel a GEA Financial Technology Solutions (Barras ascendentes + Monograma GEA + Órbita)
const LOGO = `<svg viewBox="0 0 150 96" width="54" aria-hidden="true">
  <defs>
    <linearGradient id="geaSil" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#94a8be"/>
    </linearGradient>
    <linearGradient id="geaCy" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stop-color="#0077b6"/>
      <stop offset="100%" stop-color="#38d6ff"/>
    </linearGradient>
  </defs>
  <!-- Barras financieras ascendentes -->
  <rect x="82" y="28" width="7" height="14" rx="1" fill="#0f3460"/>
  <rect x="93" y="22" width="7" height="20" rx="1" fill="#0077b6"/>
  <rect x="104" y="15" width="7" height="27" rx="1" fill="#00b4f0"/>
  <rect x="115" y="8" width="7" height="34" rx="1" fill="#38d6ff"/>
  <!-- Letra G -->
  <path d="M56 36 H34 C25 36 19 42 19 51 C19 60 25 66 34 66 H52 V54 H38 V47 H60 V73 H33 C19 73 10 64 10 51 C10 38 19 29 33 29 H61 Z" fill="url(#geaSil)"/>
  <!-- Letra E -->
  <path d="M64 36 H93 L89 43 H72 V48 H87 L84 54 H72 V60 H90 L86 67 H64 Z" fill="url(#geaCy)"/>
  <!-- Letra A -->
  <path d="M107 29 H116 L134 73 H124 L111 40 L96 73 H87 Z" fill="url(#geaSil)"/>
  <polygon points="103,65 119,65 113,52" fill="#00b4f0"/>
  <!-- Órbita dinámica -->
  <path d="M12 68 C-2 82 48 84 104 60 C138 45 146 28 124 27 C138 31 132 45 98 59 C46 80 8 79 16 68 Z" fill="url(#geaCy)"/>
</svg>`;

// Iconos SVG corporativos (sin emojis)
const ICONS = {
  auto: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="3"/></svg>`,
  sys: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>`,
  bi: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/></svg>`,
  fin: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  data: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  target: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
};

const getIcon = k => ICONS[k] || ICONS.sys;

const KEY = 'gea_draft_v1';
const CP = ['Sistemas Excel y VBA', 'Aplicaciones web', 'Sistemas administrativos', 'Herramientas financieras', 'Dashboards y reportes', 'Plantillas empresariales'];
const CJ = ['Sistemas de gestión', 'Automatizaciones', 'Dashboards', 'Aplicaciones web', 'Modelos financieros', 'Análisis de datos'];
const R = [['inicio', 'Inicio'], ['servicios', 'Servicios'], ['catalogo', 'Catálogo'], ['portafolio', 'Portafolio'], ['cotizacion', 'Cotizar'], ['nosotros', 'Nosotros'], ['contacto', 'Contacto']];

const P = (name, cat, desc, feat, spec, price) => ({ name, cat, img: '', desc, feat, spec, price, demo: '' });
const J = (title, cat, desc, tech, feat) => ({ title, cat, img: '', desc, tech, feat });

const DEF = {
  cfg: {
    wa: '50500000000',
    email: 'contacto@geafintech.com',
    fb: 'https://facebook.com/',
    hours: 'Lunes a viernes: 8:00 – 18:00\nSábados: 8:00 – 12:00',
    heroT: 'Ingeniería financiera y automatización empresarial de alto rendimiento',
    heroS: 'Diseñamos sistemas a medida, modelos financieros, tableros de inteligencia de negocios y herramientas digitales que optimizan la rentabilidad y el control de su organización.',
    about: 'GEA Financial Technology Solutions es una firma especializada en el desarrollo de soluciones tecnológicas, financieras y analíticas para empresas. Transformamos procesos operativos complejos en sistemas auditables, automatizados y escalables.',
    mission: 'Proveer arquitectura tecnológica y financiera confiable que maximice la eficiencia operativa y respalde la toma de decisiones estratégicas.',
    vision: 'Consolidarnos como la firma referente en tecnología financiera, automatización y analítica empresarial en la región.',
    philosophy: 'Comprender a profundidad la estructura financiera y operativa del negocio antes de escribir código. Entregables medibles, documentación clara y soporte continuo.',
    values: 'Rigor Analítico\nIntegridad Corporativa\nInnovación Aplicada\nPrecisión Operativa\nCompromiso con Resultados',
    approach: 'Integramos ciencia actuarial, finanzas corporativas, estadística aplicada y desarrollo de software moderno para construir herramientas robustas y de rápida adopción.',
    hash: ''
  },
  svcs: [
    { icon: 'auto', title: 'Automatización empresarial', items: 'Excel avanzado y desarrollo VBA\nAutomatización de flujos con Python y VBS\nGeneración automática de reportes operativos' },
    { icon: 'sys', title: 'Desarrollo de sistemas', items: 'Aplicaciones web corporativas a medida\nSistemas administrativos y contables\nControl de inventarios, ventas y producción' },
    { icon: 'bi', title: 'Inteligencia de negocios', items: 'Dashboards ejecutivos interactivos\nModelado y visualización en Power BI\nIndicadores KPI y reportes gerenciales' },
    { icon: 'fin', title: 'Finanzas y contabilidad', items: 'Control financiero y flujo de efectivo\nConciliaciones bancarias y cuadre de caja\nEstructura de costos, presupuestos y proyecciones\nHerramientas contables automatizadas' },
    { icon: 'data', title: 'Análisis de datos', items: 'Procesamiento y limpieza de datos (ETL)\nAnálisis estadístico y econométrico\nModelos predictivos de demanda y riesgo\nInformes técnicos ejecutivos' }
  ],
  prods: [
    P('GEA Control Excel Pro', 'Sistemas Excel y VBA', 'Sistema integral en Excel con arquitectura VBA para control operativo, trazabilidad y reportes.', 'Formularios VBA personalizados\nReportes PDF en un clic\nRespaldo automático de base de datos', 'Excel 2019 / 2021 / 365\nWindows\nSoporte técnico incluido', '$120'),
    P('GEA WebStock Cloud', 'Aplicaciones web', 'Aplicación web responsiva para gestión de inventarios y sucursales en tiempo real.', 'Control multiusuario por roles\nAlertas automáticas de stock mínimo\nExportación a PDF y Excel', 'HTML5 / JS + API\nCompatible con cualquier navegador', '$300'),
    P('GEA Admin ERP', 'Sistemas administrativos', 'Sistema administrativo y contable diseñado para el control total de operaciones comerciales.', 'Facturación y cuentas por cobrar\nControl de proveedores y compras\nAuditoría por niveles de usuario', 'Implementación local o nube\nBase de datos relacional', '$450'),
    P('FinTools Suite', 'Herramientas financieras', 'Conjunto especializado para conciliaciones bancarias, arqueos de caja y presupuestos.', 'Cruce automático de partidas\nProyección de flujo de caja\nControl de desviaciones presupuestarias', 'Excel / Power Query\nMulti-moneda', '$180'),
    P('Executive KPI Dashboard', 'Dashboards y reportes', 'Tablero gerencial con indicadores financieros y comerciales en tiempo real.', 'Márgenes, EBITDA y rotación\nSegmentación dinámica por periodo\nVista optimizada para dispositivos móviles', 'Power BI / Excel', '$220'),
    P('Suite Corporativa Pyme', 'Plantillas empresariales', 'Colección de 25 modelos contables, financieros y administrativos listos para operar.', '25 plantillas estructuradas\nFórmulas auditadas y editables\nGuía de implementación', 'Microsoft Excel / Word', '$45')
  ],
  projs: [
    J('Sistema de Gestión Comercial e Inventario', 'Sistemas de gestión', 'Plataforma centralizada de ventas, cartera de clientes e inventario para distribuidora mayorista.', 'Excel, VBA, SQL', 'Facturación integrada\nKardex valorizado\nReportes gerenciales'),
    J('Automatización de Cierres y Reportes Diarios', 'Automatizaciones', 'Pipeline automatizado para consolidación de datos y envío de informes sin intervención manual.', 'Python, VBS, SMTP', 'Extracción multi-fuente\nValidación de integridad\nDistribución programada'),
    J('Tablero Ejecutivo de Ventas y Rentabilidad', 'Dashboards', 'Panel de control comercial con seguimiento por línea de producto, sucursal y asesor.', 'Power BI, DAX, Power Query', 'KPIs en tiempo real\nAnálisis interanual\nAlertas de cumplimiento'),
    J('Portal Web Corporativo de Gestión', 'Aplicaciones web', 'Aplicación web con autenticación segura y panel de seguimiento de solicitudes.', 'HTML5, CSS3, JavaScript', 'Control de acceso\nPanel administrativo\nHistorial auditable'),
    J('Modelo Financiero de Evaluación a 5 Años', 'Modelos financieros', 'Proyección de estados financieros y análisis de sensibilidad para evaluación de proyectos.', 'Excel Financiero', 'Escenarios dinámicos\nCálculo de VAN, TIR y Payback'),
    J('Modelo Predictivo de Demanda Mensual', 'Análisis de datos', 'Sistema estadístico de series temporales para anticipar requerimientos de abastecimiento.', 'Python, Pandas, Statsmodels', 'Depuración histórica\nPronóstico con intervalos de confianza\nInforme técnico')
  ]
};

let D = structuredClone(DEF);
let adm = sessionStorage.gea_admin === '1';
let route = 'inicio';
let F = { q: '', pc: '', jc: '' };
let pref = '';
let isTransitioning = false;

const c = () => D.cfg;
const save = () => { localStorage[KEY] = JSON.stringify(D); };
const toast = m => {
  const t = $('#toast');
  t.textContent = m;
  t.className = 'on';
  clearTimeout(t._tid);
  t._tid = setTimeout(() => { t.className = ''; }, 3000);
};
const wa = m => window.open(`https://wa.me/${c().wa}?text=${encodeURIComponent(m)}`, '_blank', 'noopener');
const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');

const pcard = (p, i) => `
  <article class="card r">
    <img src="${esc(p.img || ph(p.name))}" alt="${esc(p.name)}" loading="lazy">
    <div class="cb">
      <small>${esc(p.cat)}</small>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.desc)}</p>
      <div class="row">
        <b>${esc(p.price)}</b>
        <button class="btn s" data-a="prod" data-i="${i}">Ver detalle</button>
      </div>
    </div>
  </article>`;

const jcard = (p, i) => `
  <article class="card r">
    <img src="${esc(p.img || ph(p.title))}" alt="${esc(p.title)}" loading="lazy">
    <div class="cb">
      <small>${esc(p.cat)}</small>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      <div class="row">
        <small>${esc(p.tech)}</small>
        <button class="btn s" data-a="proj" data-i="${i}">Ver proyecto</button>
      </div>
    </div>
  </article>`;

const scard = s => `
  <article class="card pad r">
    <div class="ic-box">${getIcon(s.icon)}</div>
    <h3>${esc(s.title)}</h3>
    <ul>${lines(s.items).map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    <div class="row">
      <small>Consultoría especializada</small>
      <button class="btn s" data-a="quote" data-t="${esc(s.title)}">Cotizar</button>
    </div>
  </article>`;

const chips = (a, k, cur) => `
  <div class="chips">
    <button class="${cur ? '' : 'on'}" data-a="${k}" data-t="">Todos</button>
    ${a.map(x => `<button class="${cur == x ? 'on' : ''}" data-a="${k}" data-t="${esc(x)}">${esc(x)}</button>`).join('')}
  </div>`;

const prodList = () => D.prods.map((p, i) => [p, i]).filter(([p]) => (!F.pc || p.cat == F.pc) && (!F.q || (p.name + p.desc + p.cat + p.feat).toLowerCase().includes(F.q.toLowerCase())));
const grid = () => prodList().map(([p, i]) => pcard(p, i)).join('') || '<p>No se encontraron productos que coincidan con la búsqueda.</p>';
const jgrid = () => D.projs.map((p, i) => [p, i]).filter(([p]) => !F.jc || p.cat == F.jc).map(([p, i]) => jcard(p, i)).join('');

const BEN = [
  ['bolt', 'Eficiencia operativa', 'Automatizamos procesos repetitivos reduciendo tiempos de ejecución y margen de error manual.'],
  ['target', 'Arquitectura a la medida', 'Cada desarrollo se estructura según las reglas financieras y operativas de su empresa.'],
  ['shield', 'Rigor y confidencialidad', 'Sistemas auditables, integridad en el manejo de datos y entregables documentados.'],
  ['layers', 'Acompañamiento técnico', 'Soporte especializado durante la implementación, capacitación y evolución del sistema.']
];

const ql = (phText, sel) => `
  <form id="qf" data-f="q">
    <label>Nombre completo o empresa<input name="n" required placeholder="Ej. Corporación Industrial S.A."></label>
    <label>Correo electrónico corporativo<input name="e" type="email" required placeholder="nombre@empresa.com"></label>
    <label>Servicio o solución solicitada
      <select name="s">
        ${D.svcs.map(s => `<option ${s.title == sel ? 'selected' : ''}>${esc(s.title)}</option>`).join('')}
        <option>Adquisición de producto del catálogo</option>
        <option>Otro requerimiento</option>
      </select>
    </label>
    <label>Descripción de la necesidad<textarea name="d" rows="4" required placeholder="Detalle los procesos actuales, objetivos o requerimientos técnicos...">${esc(phText)}</textarea></label>
    <label>Presupuesto estimado<input name="b" placeholder="Ej. $500 – $1,200 USD"></label>
    <div>
      <button class="btn">Enviar por WhatsApp</button>
      <button type="button" class="btn g" data-a="mail">Enviar por correo</button>
    </div>
  </form>`;

const VIEWS = {
  inicio: () => `
    <section class="hero">
      <div class="in hero-grid">
        <div>
          <span class="tag r">Financial Technology Solutions</span>
          <h1 class="r">${esc(c().heroT)}</h1>
          <p class="r">${esc(c().heroS)}</p>
          <div class="r">
            <a class="btn" href="#cotizacion">Solicitar cotización</a>
            <a class="btn g" href="#catalogo">Explorar catálogo</a>
          </div>
        </div>
        <div class="hero-emblem r">
          <div style="text-align:center">
            ${LOGO.replace('width="54"', 'width="160"')}
            <div style="font-weight:800;letter-spacing:0.28em;font-size:24px;color:var(--silver);margin-top:8px">GEA</div>
            <div style="font-size:10px;letter-spacing:0.26em;color:var(--cy);font-weight:700;margin-top:4px">FINANCIAL TECHNOLOGY SOLUTIONS</div>
          </div>
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="in two">
        <div class="r">
          <h2>Sobre GEA</h2>
          <p>${esc(c().about)}</p>
        </div>
        <div class="r" style="display:grid;gap:18px">
          ${BEN.slice(0, 2).map(b => `
            <div style="display:flex;gap:14px;align-items:flex-start">
              <div class="ic-box" style="margin:0;flex-shrink:0">${getIcon(b[0])}</div>
              <div>
                <h3 style="margin-top:0">${b[1]}</h3>
                <p style="font-size:14px">${b[2]}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="sec sec-alt">
      <div class="in">
        <h2 class="r">Áreas de especialidad</h2>
        <div class="grid">${D.svcs.slice(0, 3).map(scard).join('')}</div>
      </div>
    </section>

    <section class="sec">
      <div class="in">
        <h2 class="r">Soluciones digitales destacadas</h2>
        <div class="grid">${D.prods.slice(0, 3).map((p, i) => pcard(p, i)).join('')}</div>
      </div>
    </section>

    <section class="sec sec-alt">
      <div class="in">
        <h2 class="r">Ventajas competitivas</h2>
        <div class="grid">
          ${BEN.map(b => `
            <div class="card pad r">
              <div class="ic-box">${getIcon(b[0])}</div>
              <h3>${b[1]}</h3>
              <p>${b[2]}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="in cta r">
        <h2>Optimice la gestión financiera y operativa de su empresa</h2>
        <p>Analizamos sus requerimientos para diseñar una solución tecnológica escalable y alineada a sus objetivos.</p>
        <a class="btn" href="#cotizacion">Solicitar propuesta</a>
        <a class="btn g" href="#contacto">Contactar asesor</a>
      </div>
    </section>`,

  servicios: () => `
    <section class="sec">
      <div class="in">
        <h2 class="r">Servicios profesionales</h2>
        <p class="r">Consultoría e ingeniería aplicada a finanzas, datos y automatización corporativa.</p><br>
        <div class="grid">${D.svcs.map(scard).join('')}</div>
      </div>
    </section>`,

  catalogo: () => `
    <section class="sec">
      <div class="in">
        <h2 class="r">Catálogo de productos digitales</h2>
        ${chips(CP, 'pc', F.pc)}
        <div class="grid" id="grid">${grid()}</div>
      </div>
    </section>`,

  portafolio: () => `
    <section class="sec">
      <div class="in">
        <h2 class="r">Portafolio de proyectos</h2>
        ${chips(CJ, 'jc', F.jc)}
        <div class="grid" id="jgrid">${jgrid()}</div>
      </div>
    </section>`,

  cotizacion: () => `
    <section class="sec">
      <div class="in">
        <h2 class="r">Solicitar cotización</h2>
        <p class="r">Complete los datos de su requerimiento para preparar una propuesta técnica y económica.</p><br>
        <div class="r">${ql(pref, '')}</div>
      </div>
    </section>`,

  nosotros: () => `
    <section class="sec">
      <div class="in">
        <h2 class="r">Identidad institucional</h2>
        <p class="r" style="max-width:780px">${esc(c().about)}</p><br>
        <div class="grid">
          ${[
            ['target', 'Misión', c().mission],
            ['bi', 'Visión', c().vision],
            ['shield', 'Filosofía de trabajo', c().philosophy],
            ['data', 'Enfoque tecnológico y financiero', c().approach]
          ].map(x => `
            <div class="card pad r">
              <div class="ic-box">${getIcon(x[0])}</div>
              <h3>${x[1]}</h3>
              <p>${esc(x[2])}</p>
            </div>
          `).join('')}
          <div class="card pad r">
            <div class="ic-box">${getIcon('layers')}</div>
            <h3>Valores corporativos</h3>
            <ul>${lines(c().values).map(v => `<li>${esc(v)}</li>`).join('')}</ul>
          </div>
        </div>
      </div>
    </section>`,

  contacto: () => `
    <section class="sec">
      <div class="in two">
        <div class="r">
          <h2>Canales de contacto</h2>
          <p>Comuníquese directamente con nuestro equipo comercial y técnico.</p>
          <div class="contact-list">
            <a class="contact-item" href="https://wa.me/${esc(c().wa)}" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              <div><strong>WhatsApp Empresarial</strong><br><small style="color:var(--mu)">Atención directa en línea</small></div>
            </a>
            <a class="contact-item" href="mailto:${esc(c().email)}">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <div><strong>Correo Corporativo</strong><br><small style="color:var(--mu)">${esc(c().email)}</small></div>
            </a>
            <a class="contact-item" href="${esc(c().fb)}" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              <div><strong>Página Oficial de Facebook</strong><br><small style="color:var(--mu)">GEA Financial Technology Solutions</small></div>
            </a>
          </div>
          <br>
          <h3>Horarios de atención</h3>
          <p>${lines(c().hours).map(esc).join('<br>')}</p>
        </div>
        <form class="r" data-f="c">
          <h3>Enviar consulta directa</h3>
          <label>Nombre completo<input name="n" required></label>
          <label>Correo electrónico<input name="e" type="email" required></label>
          <label>Mensaje<textarea name="d" rows="4" required></textarea></label>
          <div>
            <button class="btn">Enviar por WhatsApp</button>
            <button type="button" class="btn g" data-a="mail">Enviar por correo</button>
          </div>
        </form>
      </div>
    </section>`
};

function render() {
  const app = $('#app');
  app.innerHTML = VIEWS[route]();
  $('#nav').classList.remove('open');

  $('#logo').innerHTML = `${LOGO}<span>GEA<small>FINANCIAL TECHNOLOGY SOLUTIONS</small></span>`;
  $('#nav').innerHTML = R.map(r => `<a href="#${r[0]}" class="${r[0] == route ? 'on' : ''}">${r[1]}</a>`).join('');
  $('#fab').href = `https://wa.me/${c().wa}`;

  const b = $('#abar');
  b.style.display = adm ? 'block' : 'none';
  b.innerHTML = 'Modo administrador activo <button data-a="panel">Abrir panel</button><button data-a="out">Cerrar sesión</button>';

  $('#foot').innerHTML = `
    <div class="in">
      <div>
        <div class="logo">${LOGO}<span>GEA<small>FINANCIAL TECHNOLOGY SOLUTIONS</small></span></div>
        <p style="margin-top:12px;font-size:14px">${esc(c().heroS)}</p>
      </div>
      <div>
        <h4>Navegación</h4>
        ${R.map(r => `<a href="#${r[0]}">${r[1]}</a>`).join('')}
      </div>
      <div>
        <h4>Contacto</h4>
        <a href="https://wa.me/${esc(c().wa)}" target="_blank" rel="noopener">WhatsApp Empresarial</a>
        <a href="mailto:${esc(c().email)}">${esc(c().email)}</a>
        <a href="${esc(c().fb)}" target="_blank" rel="noopener">Facebook</a>
      </div>
    </div>
    <div class="c">© ${new Date().getFullYear()} GEA Financial Technology Solutions. Todos los derechos reservados. · <a href="#" data-a="login" style="display:inline;color:var(--cy)">Administración</a></div>`;

  // Observador ligero para aparición suave sin sobrecargar CPU/GPU
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('v');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  $$('.r').forEach((el, idx) => {
    el.style.transitionDelay = Math.min(idx * 45, 220) + 'ms';
    io.observe(el);
  });
}

function go(first) {
  const r = location.hash.slice(1) || 'inicio';
  route = VIEWS[r] ? r : 'inicio';
  if (first) return render();
  if (isTransitioning) { render(); return; }

  isTransitioning = true;
  const app = $('#app');
  app.classList.add('switching');
  setTimeout(() => {
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => {
      app.classList.remove('switching');
      isTransitioning = false;
    });
  }, 210);
}

function modal(h, k = '') {
  const m = $('#modal');
  m.innerHTML = `<div class="mb ${k}"><button class="x" data-a="close" aria-label="Cerrar">✕</button>${h}</div>`;
  m.classList.add('on');
}

const lst = s => `<ul>${lines(s).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;

function send(f, via) {
  if (!f.reportValidity()) return;
  const d = Object.fromEntries(new FormData(f));
  const q = f.dataset.f == 'q';
  const m = (q ? '*Solicitud de cotización — GEA Financial Technology Solutions*\n' : '*Consulta web — GEA Financial Technology Solutions*\n') +
    `Nombre / Empresa: ${d.n}\nCorreo: ${d.e}\n` +
    (q ? `Servicio: ${d.s}\nPresupuesto estimado: ${d.b || 'No especificado'}\n` : '') +
    `Detalle: ${d.d}`;

  if (via == 'mail') {
    location.href = `mailto:${c().email}?subject=${encodeURIComponent(q ? 'Solicitud de cotización GEA' : 'Consulta corporativa GEA')}&body=${encodeURIComponent(m)}`;
  } else {
    wa(m);
  }
  toast('Solicitud preparada correctamente');
}

const FLD = {
  cfg: [
    ['wa', 'WhatsApp (código de país sin +)'],
    ['email', 'Correo corporativo'],
    ['fb', 'URL de Facebook'],
    ['hours', 'Horarios de atención (uno por línea)', 'ta'],
    ['heroT', 'Título principal'],
    ['heroS', 'Subtítulo principal', 'ta'],
    ['about', 'Quiénes somos', 'ta'],
    ['mission', 'Misión', 'ta'],
    ['vision', 'Visión', 'ta'],
    ['philosophy', 'Filosofía de trabajo', 'ta'],
    ['values', 'Valores (uno por línea)', 'ta'],
    ['approach', 'Enfoque tecnológico y financiero', 'ta']
  ],
  prods: [
    ['name', 'Nombre comercial'],
    ['cat', 'Categoría', 'sel'],
    ['img', 'Imagen (URL o subir archivo)', 'img'],
    ['desc', 'Descripción', 'ta'],
    ['feat', 'Características (una por línea)', 'ta'],
    ['spec', 'Especificaciones técnicas (una por línea)', 'ta'],
    ['price', 'Precio'],
    ['demo', 'URL de demostración (opcional)']
  ],
  projs: [
    ['title', 'Título del proyecto'],
    ['cat', 'Categoría', 'sel'],
    ['img', 'Imagen (URL o subir archivo)', 'img'],
    ['desc', 'Descripción', 'ta'],
    ['tech', 'Tecnologías utilizadas'],
    ['feat', 'Funcionalidades clave (una por línea)', 'ta']
  ],
  svcs: [
    ['icon', 'Clave de icono (auto, sys, bi, fin, data)'],
    ['title', 'Título del servicio'],
    ['items', 'Subservicios (uno por línea)', 'ta']
  ]
};

function panel(tab = 'cfg', ed = null) {
  const T = [['cfg', 'General'], ['svcs', 'Servicios'], ['prods', 'Productos'], ['projs', 'Portafolio'], ['pub', 'Publicar']];
  const fld = ([k, l, t], v) => `
    <label>${l}
      ${t == 'ta' ? `<textarea name="${k}" rows="3">${esc(v)}</textarea>`
      : t == 'sel' ? `<select name="${k}">${(tab == 'prods' ? CP : CJ).map(x => `<option ${x == v ? 'selected' : ''}>${x}</option>`).join('')}</select>`
      : `<input name="${k}" value="${esc(v)}">`}
      ${t == 'img' ? '<input type="file" accept="image/*" data-a="upl">' : ''}
    </label>`;

  let h = `<h2>Panel de administración — GEA</h2><div class="tabs">${T.map(([k, l]) => `<button data-a="tab" data-t="${k}" class="${k == tab ? 'on' : ''}">${l}</button>`).join('')}</div>`;

  if (tab == 'pub') {
    h += `
      <p>Los cambios se guardan localmente como borrador. Para publicarlos de forma permanente en GitHub Pages:</p><br>
      <button class="btn" data-a="dl">Descargar data.json</button><br><br>
      <p>O publique directamente mediante la API de GitHub (permiso <i>Contents: write</i>):</p><br>
      <form id="gf" data-f="gh">
        ${[['repo', 'Usuario/repositorio'], ['branch', 'Rama (main)'], ['token', 'Token personal']].map(([k, l]) => `<label>${l}<input name="${k}" ${k == 'token' ? 'type="password"' : ''} value="${esc(k == 'token' ? '' : (JSON.parse(sessionStorage.gea_gh || '{}')[k] || (k == 'branch' ? 'main' : '')))}"></label>`).join('')}
        <div><button class="btn" data-a="push" type="button">Publicar en GitHub</button></div>
      </form><br>
      <form data-f="pw">
        <label>Nueva contraseña de administrador<input name="p" type="password" minlength="8"></label>
        <div>
          <button class="btn s">Actualizar contraseña</button>
          <button type="button" class="btn s d" data-a="reset">Descartar borrador</button>
        </div>
      </form>`;
  } else if (tab == 'cfg' || ed !== null) {
    const o = tab == 'cfg' ? c() : ed >= 0 ? D[tab][ed] : {};
    h += `<form data-f="adm" data-t="${tab}" data-i="${ed ?? ''}">${FLD[tab].map(f => fld(f, o[f[0]])).join('')}<div><button class="btn">Guardar</button>${tab != 'cfg' ? '<button type="button" class="btn g" data-a="tab" data-t="' + tab + '">Cancelar</button>' : ''}</div></form>`;
  } else {
    h += `<button class="btn s" data-a="edit" data-t="${tab}" data-i="-1">+ Agregar nuevo</button>${D[tab].map((x, i) => `<div class="li"><span>${esc(x.name || x.title)}</span><span><button class="btn s g" data-a="edit" data-t="${tab}" data-i="${i}">Editar</button> <button class="btn s d" data-a="del" data-t="${tab}" data-i="${i}">Eliminar</button></span></div>`).join('')}`;
  }
  modal(h, 'adm');
}

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-a]');
  if (e.target.id == 'modal') return $('#modal').classList.remove('on');
  if (!b) return;
  const a = b.dataset.a, i = +b.dataset.i, t = b.dataset.t;

  if (a == 'close') $('#modal').classList.remove('on');
  else if (a == 'prod') {
    const p = D.prods[i];
    modal(`<img src="${esc(p.img || ph(p.name))}" alt=""><small style="color:var(--cy)">${esc(p.cat)}</small><h2>${esc(p.name)}</h2><p>${esc(p.desc)}</p><br><h3>Características</h3>${lst(p.feat)}<h3>Especificaciones técnicas</h3>${lst(p.spec)}<div class="row"><b style="font-size:22px">${esc(p.price)}</b><span><button class="btn" data-a="req" data-i="${i}">Solicitar producto</button> <button class="btn g" data-a="demo" data-i="${i}">Ver demostración</button></span></div>`);
  } else if (a == 'proj') {
    const p = D.projs[i];
    modal(`<img src="${esc(p.img || ph(p.title))}" alt=""><small style="color:var(--cy)">${esc(p.cat)}</small><h2>${esc(p.title)}</h2><p>${esc(p.desc)}</p><br><h3>Tecnologías utilizadas</h3><p>${esc(p.tech)}</p><br><h3>Funcionalidades</h3>${lst(p.feat)}<a class="btn" href="#cotizacion" data-a="close">Solicitar solución similar</a>`);
  } else if (a == 'req') {
    pref = 'Solicito información para adquirir el producto: ' + D.prods[i].name + ' (' + D.prods[i].price + ')';
    $('#modal').classList.remove('on');
    location.hash = 'cotizacion';
  } else if (a == 'demo') {
    const u = D.prods[i].demo;
    u ? window.open(u, '_blank', 'noopener') : toast('Demostración guiada disponible bajo solicitud');
  } else if (a == 'quote') {
    pref = '';
    $('#modal').classList.remove('on');
    location.hash = 'cotizacion';
    setTimeout(() => { const s = $('#qf select'); if (s) s.value = t; }, 280);
  } else if (a == 'pc') {
    F.pc = t;
    $('#app').innerHTML = VIEWS.catalogo();
    $$('.r').forEach(x => x.classList.add('v'));
  } else if (a == 'jc') {
    F.jc = t;
    $('#app').innerHTML = VIEWS.portafolio();
    $$('.r').forEach(x => x.classList.add('v'));
  } else if (a == 'mail') {
    send(b.closest('form'), 'mail');
  } else if (a == 'login') {
    e.preventDefault();
    modal(`<h2>Acceso administrador</h2><form data-f="login"><label>Contraseña<input type="password" name="p" required autofocus></label><button class="btn">Ingresar</button></form>`);
  } else if (a == 'out') {
    sessionStorage.gea_admin = '';
    adm = false;
    location.reload();
  } else if (a == 'panel') panel();
  else if (a == 'tab') panel(t);
  else if (a == 'edit') panel(t, i);
  else if (a == 'del') {
    if (confirm('¿Eliminar este elemento?')) {
      D[t].splice(i, 1);
      save();
      panel(t);
      render();
    }
  } else if (a == 'dl') {
    const l = document.createElement('a');
    l.href = URL.createObjectURL(new Blob([JSON.stringify(D, null, 2)], { type: 'application/json' }));
    l.download = 'data.json';
    l.click();
  } else if (a == 'reset') {
    if (confirm('Se descartarán los cambios no publicados.')) {
      localStorage.removeItem(KEY);
      location.reload();
    }
  } else if (a == 'push') {
    const g = Object.fromEntries(new FormData($('#gf')));
    sessionStorage.gea_gh = JSON.stringify({ repo: g.repo, branch: g.branch });
    const u = `https://api.github.com/repos/${g.repo}/contents/data.json`;
    const H = { Authorization: 'Bearer ' + g.token, Accept: 'application/vnd.github+json' };
    try {
      let s;
      const r = await fetch(u + '?ref=' + g.branch, { headers: H });
      if (r.ok) s = (await r.json()).sha;
      const p = await fetch(u, {
        method: 'PUT',
        headers: H,
        body: JSON.stringify({
          message: 'Actualización de contenido GEA (admin)',
          branch: g.branch,
          sha: s,
          content: btoa(unescape(encodeURIComponent(JSON.stringify(D, null, 2))))
        })
      });
      toast(p.ok ? 'Publicado correctamente (visible en ~1 minuto)' : 'Error ' + p.status + ': verifique repositorio y token');
    } catch (x) {
      toast('Error de conexión con GitHub');
    }
  }
});

document.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, k = f.dataset.f, d = Object.fromEntries(new FormData(f));
  if (k == 'q' || k == 'c') send(f, 'wa');
  else if (k == 'login') {
    const ok = c().hash ? await sha(d.p) == c().hash : d.p == 'gea2026';
    if (!ok) return toast('Contraseña incorrecta');
    adm = true;
    sessionStorage.gea_admin = '1';
    try { D = { ...D, ...JSON.parse(localStorage[KEY]) }; } catch (x) {}
    render();
    panel();
  } else if (k == 'adm') {
    const t = f.dataset.t, i = f.dataset.i;
    if (t == 'cfg') Object.assign(D.cfg, d);
    else if (i === '' || i === '-1') D[t].push(d);
    else D[t][+i] = d;
    save();
    toast('Cambios guardados');
    t == 'cfg' ? panel('cfg') : panel(t);
    render();
  } else if (k == 'pw') {
    if (d.p.length < 8) return toast('La contraseña debe tener mínimo 8 caracteres');
    D.cfg.hash = await sha(d.p);
    save();
    toast('Contraseña actualizada. Recuerde publicar los cambios.');
  }
});

document.addEventListener('change', e => {
  const f = e.target.files && e.target.files[0];
  if (!f || e.target.dataset.a != 'upl') return;
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const s = Math.min(1, 800 / im.width);
      const cv = document.createElement('canvas');
      cv.width = im.width * s;
      cv.height = im.height * s;
      cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      e.target.closest('label').querySelector('[name=img]').value = cv.toDataURL('image/jpeg', 0.78);
      toast('Imagen optimizada y cargada');
    };
    im.src = r.result;
  };
  r.readAsDataURL(f);
});

$('#q').addEventListener('input', e => {
  F.q = e.target.value;
  if (route != 'catalogo') {
    location.hash = 'catalogo';
  } else {
    $('#grid').innerHTML = grid();
    $$('#grid .r').forEach(x => x.classList.add('v'));
  }
});

$('#burger').onclick = () => $('#nav').classList.toggle('open');
addEventListener('hashchange', () => go());
addEventListener('keydown', e => {
  if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() == 'A') {
    document.querySelector('[data-a=login]').click();
  }
});

(async () => {
  try {
    const r = await fetch('data.json?' + Date.now());
    if (r.ok) D = { ...DEF, ...await r.json() };
  } catch (x) {}
  if (adm) {
    try { D = { ...D, ...JSON.parse(localStorage[KEY]) }; } catch (x) {}
  }
  go(true);
})();
