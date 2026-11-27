/* Portfolio behaviour: language (EN/ES), theme, nav, filters, code tabs, reveal-on-scroll.
   English lives in the HTML (good for SEO / no-JS); Spanish lives in the dictionary below. */
(function () {
  'use strict';
  var CFG = window.PORTFOLIO_CONFIG || {};
  var root = document.documentElement;

  /* ---------- safe storage ---------- */
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  /* ---------- Spanish dictionary ---------- */
  var ES = {
    'meta.title': 'Ivan Valenzuela — Data Analyst e Ingeniero de Datos · BigQuery · Looker · GCP',
    'meta.desc': 'Analista e ingeniero de datos en Google Extended Workforce. BigQuery, Looker/LookML, Looker Studio, Python y pipelines en GCP. Maestría en IA Aplicada en curso. Remoto, desde México.',
    'skip': 'Saltar al contenido',
    'nav.about': 'Sobre mí', 'nav.experience': 'Experiencia', 'nav.skills': 'Habilidades', 'nav.work': 'Proyectos',
    'nav.approach': 'Método', 'nav.credentials': 'Credenciales', 'nav.contact': 'Contacto',
    'aria.lang': 'Idioma', 'aria.theme': 'Cambiar modo oscuro', 'aria.menu': 'Menú',
    'aria.flow': 'Cómo fluyen los datos en mi trabajo', 'aria.filter': 'Filtrar habilidades',
    'aria.code': 'Ejemplos de código', 'aria.steps': 'Cómo atiendo un incidente de datos',

    'hero.eyebrow': 'Abierto a roles remotos · desde México',
    'hero.role': 'Analista e Ingeniero de Datos',
    'hero.tagline': 'Mantengo los pipelines de datos confiables y convierto BigQuery en decisiones en las que la gente puede confiar.',
    'hero.lead': 'Más de cuatro años dentro de Google Extended Workforce: depurando SQL en BigQuery, Snowflake y PostgreSQL, construyendo soluciones en Looker y Looker Studio, y hoy monitoreando pipelines ELT/ETL en producción como primera línea de defensa. Cursando una maestría en IA Aplicada para unir bases sólidas de datos en la nube con analítica predictiva.',
    'hero.cta.contact': 'Contáctame', 'hero.cta.exp': 'Ver experiencia →', 'hero.cta.cv': 'Descargar CV',

    'flow.title': 'Cómo pienso el flujo de datos',
    'flow.1k': 'Fuentes', 'flow.1v': 'Google Ads · Meta Ads · eventos de producto',
    'flow.2k': 'Ingesta', 'flow.2v': 'Trabajos ELT / ETL, monitoreados a diario',
    'flow.3v': 'Almacén · SQL · BigQuery ML',
    'flow.4v': 'Modelo semántico gobernado · PDTs · Liquid',
    'flow.5k': 'Dashboards', 'flow.5v': 'Looker · Looker Studio',
    'flow.c1': 'llegada de datos', 'flow.c2': 'conteo de filas', 'flow.c3': 'cambios de esquema',

    'stat.1': 'años en Google Extended Workforce',
    'stat.2': 'satisfacción de usuarios en soporte técnico de Looker',
    'stat.3': 'motores SQL: BigQuery, Snowflake, PostgreSQL',
    'stat.4': 'certificaciones de Google Cloud',

    'about.k': 'Sobre mí',
    'about.h': 'Donde los datos crudos se vuelven algo accionable',
    'about.p1': 'Empecé del lado del soporte de Looker, ayudando a clientes a desenredar SQL y LookML en BigQuery, Snowflake y PostgreSQL. De ahí pasé a construir: modelos LookML, Looker Blocks publicados en el Marketplace oficial y dashboards de Looker Studio con datos de Google Ads y Meta Ads. Hoy llevo la otra mitad de la historia: mantener sanos los pipelines de producción y los trabajos de BigQuery para que esos dashboards estén bien desde el origen.',
    'about.p2': 'Mi formación en Mecatrónica se nota en cómo trabajo: me gustan los sistemas que se vigilan solos, los scripts que eliminan trabajo repetitivo y las validaciones que detectan un problema antes que el usuario.',
    'about.p3': 'A continuación estoy cursando la Maestría en Inteligencia Artificial Aplicada en el Tecnológico de Monterrey para unir arquitectura de datos en la nube escalable con analítica predictiva.',
    'facts.now': 'Actualmente', 'facts.now.v': 'Data Analyst en GlobalLogic, para Google Extended Workforce',
    'facts.core': 'Stack principal',
    'facts.cert': 'Certificado', 'facts.cert.v': 'Google Cloud Associate Cloud Engineer y Cloud Digital Leader',
    'facts.study': 'Estudiando', 'facts.study.v': 'Maestría en IA Aplicada · Tecnológico de Monterrey (2026–2028)',
    'facts.where': 'Ubicación', 'facts.where.v': 'México · remoto, con equipos globales',
    'facts.lang': 'Idiomas', 'facts.lang.v': 'Inglés (profesional) · Español (nativo) · Francés · Italiano',

    'exp.k': 'Experiencia',
    'exp.h': 'Del soporte de Looker a operar datos en producción',
    'exp.1.date': 'Abr 2025 – Actualidad',
    'exp.1.t': 'Vendor / Data Analyst <small>Google Extended Workforce</small>',
    'exp.1.b1': '<strong>Operación de pipelines y gestión de incidentes.</strong> Primera línea de defensa en flujos ELT/ETL diarios y trabajos de BigQuery de alto volumen: detectar fallas temprano, resolver errores de SQL y de herramientas de ingesta, y validar la llegada y calidad de los datos para cumplir los tiempos de entrega.',
    'exp.1.b2': '<strong>Mantenimiento automatizado en la nube.</strong> Scripts para despliegues por región, aprovisionamiento de entornos de desarrollo y mantenimiento recurrente, además de validaciones automáticas de calidad como conteo de filas y detección de cambios de esquema.',
    'exp.1.b3': '<strong>Analítica y BI para stakeholders.</strong> Dashboards de seguimiento de producto a partir de metadatos de BigQuery; gestión de accesos y permisos, solicitudes de mejora, solución de consultas y discrepancias de datos entre sistemas.',
    'exp.2.date': 'Ago 2024 – Mar 2025',
    'exp.2.t': 'Vendor / Looker Engineer <small>Google Extended Workforce</small>',
    'exp.2.b1': '<strong>Optimización del ecosistema Looker.</strong> Refactoricé proyectos LookML complejos para acelerar consultas y desarrollé Looker Blocks de código abierto publicados en el Marketplace oficial de Looker.',
    'exp.2.b2': '<strong>Analítica de marketing multiplataforma.</strong> Dashboards de Looker Studio listos para producción que unen datos de Google Ads y Meta Ads, modelados en BigQuery.',
    'exp.2.b3': '<strong>Administración en la nube y datos sintéticos.</strong> Administré recursos de GCP y escribí scripts en Python que generan datos sintéticos para simular entornos realistas y poner a prueba dashboards.',
    'exp.3.date': 'Sep 2022 – Ago 2024',
    'exp.3.t': 'Looker Technical Solutions Specialist <small>ascendido desde Representative · Google Extended Workforce</small>',
    'exp.3.b1': '<strong>Resolución técnica de alto nivel.</strong> Depuración avanzada de SQL y soporte multi-base de datos en BigQuery, Snowflake y PostgreSQL, manteniendo una satisfacción de clientes superior al 90%.',
    'exp.3.b2': '<strong>LookML y desarrollo con APIs.</strong> Diseño de LookML avanzado con plantillas Liquid y tablas derivadas persistentes (PDTs); implementación de APIs y SDKs de Looker en Python y TypeScript para automatizar flujos de trabajo.',
    'exp.3.b3': '<strong>Control de versiones y colaboración.</strong> Gestión de repositorios de reportes versionados con Git y trabajo con equipos globales multifuncionales para resolver errores en producción.',
    'exp.4.date': 'Feb 2022 – Sep 2022',
    'exp.4.t': 'Systems Engineer',
    'exp.4.b1': 'Soporte a la operación de sistemas empresariales, configuración de entornos y resolución de problemas de flujos de trabajo durante la incorporación inicial de tecnología y proyectos con clientes.',

    'skills.k': 'Habilidades',
    'skills.h': 'Qué uso y qué hago realmente con ello',
    'skills.f.all': 'Todas', 'skills.f.core': 'Herramientas diarias', 'skills.f.working': 'Conocimiento práctico', 'skills.f.growing': 'En crecimiento',
    'sk.1.t': 'Plataforma de datos en la nube',
    'sk.1.p': 'Construir y operar sobre Google Cloud: BigQuery como almacén, Cloud Storage para aterrizar datos y administración diaria de recursos de GCP.',
    'sk.rel': 'Modelado relacional',
    'sk.2.t': 'Looker y modelado semántico',
    'sk.2.p': 'Convertir tablas desordenadas en un modelo gobernado donde la gente pueda explorar por su cuenta: LookML, lógica Liquid, PDTs, refactors de rendimiento y Blocks reutilizables.',
    'sk.3.t': 'Pipelines y confiabilidad',
    'sk.3.p': 'Monitorear ELT/ETL a diario, atender incidentes y automatizar las validaciones que prueban que los datos llegaron bien.',
    'sk.elt': 'Monitoreo ELT / ETL', 'sk.inc': 'Respuesta a incidentes', 'sk.dq': 'Validación de calidad de datos', 'sk.drift': 'Detección de cambios de esquema', 'sk.perf': 'Optimización de rendimiento',
    'sk.4.t': 'BI y narrativa con datos',
    'sk.4.p': 'Dashboards que responden una pregunta rápido, desde rendimiento de marketing hasta seguimiento de producto, hechos para quienes los van a usar.',
    'sk.5.t': 'Programación y automatización',
    'sk.5.p': 'Python y SQL como herramientas de todos los días; scripts para aprovisionamiento, despliegues, datos sintéticos y flujos de Looker vía API.',
    'sk.infra': 'Automatización de infraestructura',
    'sk.6.t': 'IA aplicada y analítica predictiva',
    'sk.6.p': 'Hacia donde voy: combinar una base de datos confiable con modelos que predicen. Empecé con BigQuery ML y lo profundizo con la maestría.',
    'sk.ai': 'IA aplicada (maestría en curso)', 'sk.pred': 'Analítica predictiva',
    'code.h': 'Una muestra de código',
    'code.note': 'Fragmentos ilustrativos escritos para esta página, no código de producción.',
    'code.sql.cap': 'Revisión de volumen: marca un día cuyo conteo de filas se desploma frente a su promedio reciente.',
    'code.lookml.cap': 'Una tabla derivada persistente que unifica dos plataformas de anuncios y se reconstruye al terminar el ETL.',
    'code.py.cap': 'Ejecutar una consulta de Looker de forma programática con el SDK.',

    'work.k': 'Proyectos destacados', 'work.h': 'Lo que he construido y operado',
    'work.note': 'Descritos a alto nivel. Aparecerá un enlace en cada tarjeta cuando exista una versión pública.',
    'work.1.k': 'Código abierto', 'work.1.t': 'Looker Blocks en el Marketplace oficial',
    'work.1.p': 'Looker Blocks personalizados y reutilizables, publicados para la comunidad, que empaquetan patrones de modelado probados para que otros equipos partan de una base funcional.',
    'work.2.k': 'Analítica de marketing', 'work.2.t': 'Dashboards de Google Ads + Meta Ads',
    'work.2.p': 'Dashboards de Looker Studio en producción que ponen ambas plataformas lado a lado, modelados en BigQuery para que las cifras cuadren.',
    'work.3.k': 'Confiabilidad', 'work.3.t': 'Barreras de calidad en pipelines',
    'work.3.p': 'Monitoreo diario de ELT/ETL y trabajos de BigQuery con validación automática de conteo de filas y detección de cambios de esquema, para que los problemas salgan a la luz antes que los usuarios los noten.',
    'work.4.k': 'Pruebas', 'work.4.t': 'Generador de datos sintéticos',
    'work.4.p': 'Scripts en Python que simulan conjuntos de datos realistas para probar y estresar dashboards sin tocar datos reales.',
    'work.5.k': 'Automatización', 'work.5.t': 'Flujos con la API y SDK de Looker',
    'work.5.p': 'Integraciones en Python y TypeScript que automatizan tareas repetitivas de Looker, además de scripts para despliegues por región y aprovisionamiento de entornos de desarrollo en GCP.',
    'work.6.k': 'Analítica de producto', 'work.6.t': 'Dashboards de seguimiento de producto',
    'work.6.p': 'Dashboards sobre metadatos de BigQuery que dan a los stakeholders una vista clara de cómo se usan y rinden los productos de datos.',
    'work.link': 'Ver proyecto ↗',

    'app.k': 'Forma de trabajar', 'app.h': 'Cómo trabajo',
    'step.1t': 'Detectar', 'step.1p': 'Vigilar las corridas diarias; enterarme primero.',
    'step.2t': 'Clasificar', 'step.2p': '¿Es SQL, ingesta o la fuente?',
    'step.3t': 'Corregir', 'step.3p': 'Resolver la causa raíz, no el síntoma.',
    'step.4t': 'Validar', 'step.4p': 'Confirmar llegada, conteo de filas y calidad.',
    'step.5t': 'Automatizar', 'step.5p': 'Convertirlo en script para no repetirlo a mano.',
    'val.1t': 'Atención al detalle', 'val.1p': 'Los conteos de filas, los cambios de esquema y los casos límite se revisan a propósito, no por suerte.',
    'val.2t': 'Comunicación clara', 'val.2p': 'Años de soporte directo a usuarios me enseñaron a explicar un problema técnico con claridad y a mantener informada a la gente mientras lo resuelvo.',
    'val.3t': 'Colaboración multifuncional', 'val.3p': 'Cómodo trabajando con equipos globales en distintas zonas horarias para resolver errores en producción.',
    'val.4t': 'Responsabilidad y compromiso', 'val.4p': 'Si soy la primera línea de defensa, el problema es mío hasta que los datos vuelvan a estar bien.',
    'val.5t': 'Orientado a resultados', 'val.5p': 'Automatizo el mantenimiento repetitivo para dedicar el tiempo a lo que mueve el negocio.',

    'cred.k': 'Credenciales', 'cred.h': 'Certificaciones, estudios e idiomas',
    'cred.1.date': 'Oct 2025 – Oct 2028',
    'cred.1.p': 'Ingeniería en la nube en la práctica: desplegar y operar aplicaciones y datos en Google Cloud, administrar recursos, accesos (IAM) y monitoreo.',
    'cred.2.date': 'Jul 2025 – Jul 2028',
    'cred.2.p': 'Fundamentos de la nube y cómo los productos de datos, analítica e IA de Google Cloud generan valor de negocio.',
    'cred.3.date': '2026 – 2028 · en curso', 'cred.3.t': 'Maestría en Inteligencia Artificial Aplicada',
    'cred.4.date': 'Concluida', 'cred.4.t': 'Ingeniería Mecatrónica, con énfasis en Automatización',
    'lang.h': 'Idiomas',
    'lang.en': 'Inglés', 'lang.en.l': 'Dominio profesional',
    'lang.es': 'Español', 'lang.es.l': 'Nativo',
    'lang.fr': 'Francés', 'lang.fr.l': 'Básico',
    'lang.it': 'Italiano', 'lang.it.l': 'Principiante',

    'contact.k': 'Contacto', 'contact.h': 'Hablemos de tus datos.',
    'contact.p': 'Busco roles remotos de Data Analyst, Analytics Engineer y BI donde importen BigQuery, Looker y una mentalidad fuerte de calidad de datos. La mejor forma de contactarme es por correo o LinkedIn.',
    'contact.copy': 'Copiar correo', 'contact.copied': '¡Copiado!',
    'foot.p': 'Hecho con HTML, CSS y JavaScript puro · alojado en GitHub Pages', 'foot.top': 'Volver arriba ↑'
  };
  var EN_EXTRA = { 'contact.copied': 'Copied!', 'work.link': 'View project ↗' };

  /* ---------- i18n engine ---------- */
  var els = [].slice.call(document.querySelectorAll('[data-i18n]'));
  var ariaEls = [].slice.call(document.querySelectorAll('[data-i18n-aria]'));
  els.forEach(function (el) { el.setAttribute('data-en', el.innerHTML); });
  ariaEls.forEach(function (el) { el.setAttribute('data-en-aria', el.getAttribute('aria-label') || ''); });
  var EN_TITLE = document.title;
  var descMeta = document.querySelector('meta[name="description"]');
  var EN_DESC = descMeta ? descMeta.getAttribute('content') : '';
  var lang = 'en';

  function t(key) { return lang === 'es' ? (ES[key] || EN_EXTRA[key]) : EN_EXTRA[key]; }

  function setLang(next, persist) {
    lang = next === 'es' ? 'es' : 'en';
    root.setAttribute('lang', lang);
    els.forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      el.innerHTML = (lang === 'es' && ES[k] !== undefined) ? ES[k] : el.getAttribute('data-en');
    });
    ariaEls.forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', (lang === 'es' && ES[k]) ? ES[k] : el.getAttribute('data-en-aria'));
    });
    document.title = lang === 'es' ? ES['meta.title'] : EN_TITLE;
    if (descMeta) descMeta.setAttribute('content', lang === 'es' ? ES['meta.desc'] : EN_DESC);
    [].forEach.call(document.querySelectorAll('.seg-btn'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    [].forEach.call(document.querySelectorAll('.work-link[href]'), function (a) { a.textContent = t('work.link') || 'View project ↗'; });
    if (persist) store('lang', lang);
  }

  [].forEach.call(document.querySelectorAll('.seg-btn'), function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang, true); });
  });
  var saved = store('lang');
  var nav = (navigator.language || 'en').toLowerCase();
  setLang(saved || (nav.indexOf('es') === 0 ? 'es' : 'en'), false);

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById('themeBtn');
  themeBtn.addEventListener('click', function () {
    var cur = root.getAttribute('data-theme');
    var isDark = cur ? cur === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    var next = isDark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    store('theme', next);
  });

  /* ---------- mobile nav + header shadow + scroll-spy ---------- */
  var navEl = document.getElementById('nav');
  var menuBtn = document.getElementById('menuBtn');
  function closeMenu() { navEl.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = navEl.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  navEl.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  var header = document.getElementById('siteHeader');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var links = {};
  [].forEach.call(navEl.querySelectorAll('a'), function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.toggle('active', k === en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- years in Google's Extended Workforce (since Sep 2022) ---------- */
  var yrs = document.getElementById('yrs');
  if (yrs) {
    var start = new Date(2022, 8, 1), now = new Date();
    var y = now.getFullYear() - start.getFullYear() - (now < new Date(now.getFullYear(), 8, 1) ? 1 : 0);
    if (y >= 1) yrs.textContent = String(y);
  }
  var yr = document.getElementById('year'); if (yr) yr.textContent = String(new Date().getFullYear());

  /* ---------- skills filter ---------- */
  var grid = document.querySelector('.skill-grid');
  [].forEach.call(document.querySelectorAll('.chip-btn'), function (b) {
    b.addEventListener('click', function () {
      [].forEach.call(document.querySelectorAll('.chip-btn'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      if (b.dataset.tier === 'all') grid.removeAttribute('data-filter'); else grid.setAttribute('data-filter', b.dataset.tier);
    });
  });

  /* ---------- code tabs ---------- */
  var tabs = [].slice.call(document.querySelectorAll('.tab'));
  function selectTab(tab, focus) {
    tabs.forEach(function (x) {
      var on = x === tab;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') selectTab(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') selectTab(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });

  /* ---------- tiny syntax highlighter ---------- */
  var KW = {
    sql: 'WITH|AS|SELECT|FROM|WHERE|GROUP|BY|ORDER|OVER|WINDOW|ROWS|BETWEEN|AND|PRECEDING|DESC|INTERVAL|DAY|UNION|ALL',
    lookml: 'view|derived_table|datagroup_trigger|sql|dimension|dimension_group|measure|type|timeframes|value_format_name|string|time|sum|date|week|month|usd',
    python: 'import|from|as|print'
  };
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function highlight(code, lg) {
    var src = code.textContent, out = '', re;
    var cm = lg === 'python' ? '#[^\\n]*' : '--[^\\n]*';
    re = new RegExp('(' + cm + ')|(`[^`]*`|"[^"\\n]*"|\'[^\'\\n]*\')|(\\b(?:' + KW[lg] + ')\\b)|(\\b\\d+(?:\\.\\d+)?\\b)|(\\b[A-Za-z_][\\w.]*(?=\\())', lg === 'sql' ? 'gi' : 'g');
    var last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      var cls = m[1] ? 'tk-c' : m[2] ? 'tk-s' : m[3] ? 'tk-k' : m[4] ? 'tk-n' : 'tk-f';
      out += '<span class="' + cls + '">' + esc(m[0]) + '</span>';
      last = re.lastIndex;
    }
    code.innerHTML = out + esc(src.slice(last));
  }
  [].forEach.call(document.querySelectorAll('code[data-lang]'), function (c) { highlight(c, c.dataset.lang); });

  /* ---------- config-driven links (hidden when empty) ---------- */
  function showLink(el, url) { if (url) { el.href = url; el.hidden = false; } }
  var cv = document.getElementById('cvBtn'); if (cv) showLink(cv, CFG.cvUrl);
  var gh = document.getElementById('ghBtn'); if (gh) showLink(gh, CFG.github);
  [].forEach.call(document.querySelectorAll('.work'), function (card) {
    var url = (CFG.projectLinks || {})[card.dataset.key];
    var a = card.querySelector('.work-link');
    if (url) { showLink(a, url); a.textContent = t('work.link') || 'View project ↗'; }
  });

  /* ---------- copy email ---------- */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function () {
    var email = 'ivanvalenzuela23@outlook.com';
    var done = function () {
      var original = copyBtn.innerHTML;
      var msg = t('contact.copied') || 'Copied!';
      copyBtn.textContent = msg;
      document.getElementById('copyStatus').textContent = msg;
      setTimeout(function () { copyBtn.innerHTML = original; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(email).then(done, function () {});
    else { var ta = document.createElement('textarea'); ta.value = email; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} ta.remove(); }
  });

  /* ---------- reveal on scroll ---------- */
  var targets = [].slice.call(document.querySelectorAll('.sec-head, .card, .job, .work, .stats, .about-grid .prose, .facts, .steps, .langs li'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }
})();
