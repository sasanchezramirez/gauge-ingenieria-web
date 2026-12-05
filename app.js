/**
 * GAUGE INGENIERÍA — Motor Interactivo "CALIBRE"
 * Calibrador Vernier, Archivo Dual (Monografía / Registro), Pliego Interactivo y Expediente Lateral
 */

const PROJECTS = [
    {
        id: 'gi-civ-01',
        num: '01',
        code: 'GI-CIV-2025-02',
        division: 'construccion',
        divisionShort: 'CONSTRUCCIÓN',
        divisionLabel: 'Construcción e Ingeniería Civil',
        year: '2025',
        title: 'Puente Vehicular y Paso Elevado Corredor Metropolitano Norte',
        entity: 'Secretaría de Movilidad e Infraestructura Regional',
        modality: 'Licitación de Obra Pública',
        duration: '18 meses',
        location: 'Corredor Vial Norte',
        image: 'assets/proj-civ-puente.jpg',
        imageAlt: 'Viaducto vehicular en concreto postensado con ciclorruta integrada sobre corredor urbano',
        summary:
            'Diseño estructural, cimentación profunda en pilotes preexcavados y construcción de viaducto urbano en concreto postensado de 140 metros con ciclorruta segregada.',
        tags: ['Concreto Postensado', 'BIM 4D', 'Geotecnia', 'Norma CCP-14'],
        kpiHeadline: '140 M LUZ ESTRUCTURAL · 0 ACCIDENTES',
        challenge:
            'Un cruce de alta congestión sobre el corredor norte generaba cuellos de botella críticos para el transporte público y exposición vial para peatones y ciclistas.',
        solution:
            'Ejecutamos cimentación profunda sobre pilotes de gran diámetro, pilas geométricas en concreto arquitectónico y tablero postensado montado por fases sin interrumpir el tránsito principal, controlado mediante modelado BIM 4D.',
        deliverables: [
            'Estudios geotécnicos, hidráulicos y diseño estructural sismorresistente',
            'Construcción de 140 m de viaducto y accesos viales señalizados',
            'Ciclorruta segregada, barandas de seguridad e iluminación LED eficiente',
            'Dossier de calidad de materiales, ensayos de carga y planos As-Built'
        ],
        results: [
            { value: '140 m', label: 'Longitud en concreto postensado' },
            { value: '-38%', label: 'Reducción en tiempos de viaje' },
            { value: '100%', label: 'Cumplimiento en cronograma' }
        ]
    },
    {
        id: 'gi-sw-01',
        num: '02',
        code: 'GI-SW-2025-01',
        division: 'software',
        divisionShort: 'PROGRAMACIÓN',
        divisionLabel: 'Programación y Software Público',
        year: '2025',
        title: 'Plataforma Integral de Gestión Catastral y Recaudo Municipal',
        entity: 'Secretaría de Hacienda y Planeación Municipal',
        modality: 'Licitación Pública — Desarrollo de Software',
        duration: '14 meses',
        location: 'Área Metropolitana',
        image: 'assets/proj-sw-catastro.jpg',
        imageAlt: 'Interfaz de sistema GIS de gestión catastral municipal en monitor técnico',
        summary:
            'Sistema web georreferenciado para actualización predial, liquidación automatizada de impuestos territoriales e interoperabilidad con notarías y registros públicos.',
        tags: ['GIS / PostGIS', 'Microservicios', 'OpenAPI', 'ISO 27001'],
        kpiHeadline: '-62% TIEMPO DE ACTUALIZACIÓN PREDIAL',
        challenge:
            'La entidad operaba con bases catastrales fragmentadas y procesos manuales que generaban rezagos de hasta 9 meses en mutaciones prediales y brechas en el recaudo fiscal.',
        solution:
            'Diseñamos y programamos una arquitectura modular con motor espacial PostGIS, visor cartográfico en tiempo real, validación jurídica automatizada y conciliación bancaria estatal bajo estrictos controles de auditoría.',
        deliverables: [
            'Visor GIS web con capas catastrales y ortofotos de alta resolución',
            'Motor de liquidación predial y conciliación bancaria en línea',
            'Bus de interoperabilidad REST para entidades de registro y hacienda',
            'Código fuente documentado, pruebas automatizadas y transferencia tecnológica'
        ],
        results: [
            { value: '-62%', label: 'Menor tiempo de trámite predial' },
            { value: '148K', label: 'Predios georreferenciados' },
            { value: '99.94%', label: 'Disponibilidad certificada' }
        ]
    },
    {
        id: 'gi-civ-02',
        num: '03',
        code: 'GI-CIV-2024-09',
        division: 'construccion',
        divisionShort: 'CONSTRUCCIÓN',
        divisionLabel: 'Construcción e Ingeniería Civil',
        year: '2024',
        title: 'Modernización de Acueducto y Planta de Tratamiento de Agua Potable (PTAP)',
        entity: 'Empresa Pública de Servicios Domiciliarios',
        modality: 'Licitación Pública — Obra Civil y Electromecánica',
        duration: '16 meses',
        location: 'Región Central',
        image: 'assets/proj-civ-ptap.jpg',
        imageAlt: 'Planta municipal de tratamiento de agua potable con tanques en concreto y tubería inoxidable',
        summary:
            'Ampliación hidráulica de floculación y sedimentación, renovación de 12.4 km de red matriz en hierro dúctil e instrumentación SCADA de caudal y calidad.',
        tags: ['Obra Hidráulica', 'Norma RAS', 'SCADA / Telemetría', 'Concreto Impermeable'],
        kpiHeadline: '42.000 HABITANTES BENEFICIADOS',
        challenge:
            'El crecimiento demográfico superó la capacidad de la planta existente, generando bajas de presión y pérdidas técnicas del 34% en la red principal de conducción.',
        solution:
            'Construimos nuevos sedimentadores de alta tasa en concreto impermeable, reemplazamos 12.4 km de tubería matriz y ejecutamos la integración electromecánica y telemetría SCADA junto con nuestra división de software.',
        deliverables: [
            'Obra civil de tanques de almacenamiento por 3.500 m³ y módulos PTAP',
            'Instalación de 12.4 km de red matriz en hierro dúctil y válvulas de control',
            'Sistema SCADA de monitoreo continuo de turbiedad, pH y presiones',
            'Pruebas hidráulicas, comisionamiento y capacitación operativa'
        ],
        results: [
            { value: '42.000', label: 'Habitantes con suministro 24/7' },
            { value: '3.500 m³', label: 'Nueva capacidad de reserva' },
            { value: '-19%', label: 'Reducción en pérdidas técnicas' }
        ]
    },
    {
        id: 'gi-sw-02',
        num: '04',
        code: 'GI-SW-2025-04',
        division: 'software',
        divisionShort: 'PROGRAMACIÓN',
        divisionLabel: 'Programación y Software Público',
        year: '2025',
        title: 'Sistema de Trazabilidad y Control de Obra Pública (SGO-Cloud)',
        entity: 'Instituto Nacional de Infraestructura Vial',
        modality: 'Selección Abreviada — Solución a Medida',
        duration: '10 meses',
        location: 'Cobertura Nacional',
        image: 'assets/proj-sw-obras.jpg',
        imageAlt: 'Aplicación web de control físico-financiero de obra pública junto a planos técnicos',
        summary:
            'Plataforma de supervisión físico-financiera de contratos estatales con actas de obra georreferenciadas, curvas S de avance y alertas tempranas para interventoría.',
        tags: ['React / TypeScript', 'Python FastAPI', 'App Offline', 'Analítica'],
        kpiHeadline: '120+ FRENTES DE OBRA EN TIEMPO REAL',
        challenge:
            'Los informes de interventoría llegaban en hojas de cálculo inconexas con rezagos mensuales, impidiendo detectar sobrecostos o atrasos críticos de forma oportuna.',
        solution:
            'Desarrollamos una plataforma web centralizada conectada a una aplicación móvil offline para ingenieros residentes en campo, integrando evidencias fotográficas geolocalizadas, presupuestos por ítem y reportes auditables.',
        deliverables: [
            'Módulo de programación de obra, curvas S y control de actas parciales',
            'App móvil con sincronización offline para zonas sin conectividad',
            'Integración con sistema financiero estatal y firma digital de actas',
            'Tableros de riesgos contractuales y exportación auditable para control fiscal'
        ],
        results: [
            { value: '120+', label: 'Frentes bajo trazabilidad diaria' },
            { value: '24 h', label: 'Visibilidad físico-financiera' },
            { value: '0', label: 'Hallazgos de auditoría documental' }
        ]
    },
    {
        id: 'gi-civ-03',
        num: '05',
        code: 'GI-CIV-2024-06',
        division: 'construccion',
        divisionShort: 'CONSTRUCCIÓN',
        divisionLabel: 'Construcción e Ingeniería Civil',
        year: '2024',
        title: 'Construcción y Reforzamiento Sismorresistente de Centro Educativo Público',
        entity: 'Fondo de Infraestructura Educativa Estatal',
        modality: 'Licitación Pública — Edificación Institucional',
        duration: '15 meses',
        location: 'Zona Urbana Sur',
        image: 'assets/proj-civ-colegio.jpg',
        imageAlt: 'Edificio educativo público en concreto arquitectónico, celosías de madera y plaza accesible',
        summary:
            'Edificación institucional de 3.800 m² con estructura aporticada sismorresistente, fachadas bioclimáticas, laboratorios técnicos y urbanismo inclusivo para 900 estudiantes.',
        tags: ['Edificación Pública', 'Sismorresistencia', 'Bioclimática', 'RETIE'],
        kpiHeadline: '3.800 M² CONSTRUIDOS · 900 CUPOS',
        challenge:
            'La comunidad requería sustituir aulas obsoletas por un campus seguro, térmicamente confortable, accesible y de bajo costo operativo para el ente territorial.',
        solution:
            'Ejecutamos la obra civil completa en concreto arquitectónico a la vista, celosías de control solar, cubiertas termoacústicas, redes hidrosanitarias y eléctricas certificadas y espacio público completamente accesible.',
        deliverables: [
            'Estructura sismorresistente en concreto reforzado de 3.800 m²',
            '24 aulas, biblioteca, laboratorios STEM y zonas administrativas',
            'Redes eléctricas RETIE, sistema contra incendios y agua lluvia',
            'Urbanismo exterior con rampas universales y zonas verdes drenantes'
        ],
        results: [
            { value: '3.800 m²', label: 'Área institucional entregada' },
            { value: '900', label: 'Estudiantes beneficiados' },
            { value: '-28%', label: 'Menor consumo energético' }
        ]
    },
    {
        id: 'gi-sw-03',
        num: '06',
        code: 'GI-SW-2024-11',
        division: 'software',
        divisionShort: 'PROGRAMACIÓN',
        divisionLabel: 'Programación y Software Público',
        year: '2024',
        title: 'Portal de Trámites Ciudadanos e Interoperabilidad Documental',
        entity: 'Gobernación Departamental — Dirección TIC',
        modality: 'Licitación Pública — Gobierno Digital',
        duration: '11 meses',
        location: 'Sede Departamental',
        image: 'assets/proj-sw-ciudadano.jpg',
        imageAlt: 'Portal de trámites gubernamentales digitales en portátil y tableta institucional',
        summary:
            'Digitalización integral de 45 trámites públicos con gestor de expedientes electrónicos con validez jurídica, identidad única ciudadana y accesibilidad WCAG 2.1 AA.',
        tags: ['Gobierno Digital', 'Flujos BPMN', 'WCAG 2.1 AA', 'Firma Electrónica'],
        kpiHeadline: '45 TRÁMITES 100% EN LÍNEA',
        challenge:
            'Los ciudadanos debían desplazarse presencialmente para radicar certificados, licencias y solicitudes, congestionando las sedes físicas y dificultando la trazabilidad.',
        solution:
            'Implementamos un portal ciudadano de alto rendimiento respaldado por un motor de flujos BPMN, radicación automática con sellado cronológico y cumplimiento estricto de accesibilidad y transparencia pública.',
        deliverables: [
            'Portal ciudadano responsivo certificado en accesibilidad WCAG 2.1 AA',
            'Motor de expedientes electrónicos con trazabilidad y retención documental',
            'Notificaciones electrónicas y verificación pública por código QR',
            'Pruebas de seguridad ética (OWASP) y soporte de estabilización'
        ],
        results: [
            { value: '45', label: 'Trámites estatales digitalizados' },
            { value: '85K+', label: 'Solicitudes en el primer año' },
            { value: '4.8 / 5', label: 'Satisfacción ciudadana' }
        ]
    }
];

/* Datos de la Matriz Interactiva de Contratación Pública */
const TENDER_MODES = {
    licitacion: {
        kicker: 'MODALIDAD 01 / CONTRATO MAYOR CUANTÍA',
        title: 'Licitación Pública Nacional y Territorial',
        desc: 'Participación directa como proponente único en procesos de obra civil o desarrollo de software estatal, cumpliendo íntegramente requisitos habilitantes, técnicos, jurídicos y financieros.',
        specs: [
            { label: 'Actividades Cubiertas', value: 'Obra vial, puentes, hidráulica, edificaciones públicas y software crítico a la medida.' },
            { label: 'Documentación de Oferta', value: 'APU detallados, cronogramas ruta crítica, arquitectura de referencia y póliza de seriedad.' },
            { label: 'Normativa y Calidad', value: 'Norma Sismorresistente, RAS, CCP-14, ISO 9001, ISO 27001, OWASP y WCAG 2.1 AA.' },
            { label: 'Control ante Interventoría', value: 'Informes físico-financieros auditables, ensayos certificados y trazabilidad en repositorios.' }
        ]
    },
    abreviada: {
        kicker: 'MODALIDAD 02 / EJECUCIÓN ÁGIL Y ESPECIALIZADA',
        title: 'Selección Abreviada, Menor Cuantía y Consultoría',
        desc: 'Respuesta técnica veloz para entidades que requieren modernización tecnológica puntual, rehabilitaciones civiles focalizadas, estudios de diseño o mantenimiento de infraestructura pública.',
        specs: [
            { label: 'Alcance Frecuente', value: 'Módulos GIS/catastro, portales de trámites, reforzamiento estructural y redes hidráulicas.' },
            { label: 'Plazos Típicos', value: 'Ciclos cortos de 3 a 10 meses con entregas parciales verificables y actas limpias.' },
            { label: 'Transferencia al Estado', value: 'Manuales de operación, capacitación a funcionarios, planos As-Built y código fuente abierto a la entidad.' },
            { label: 'Garantías Post-Entrega', value: 'Pólizas de estabilidad de obra, calidad del servicio y mesa de estabilización técnica.' }
        ]
    },
    consorcio: {
        kicker: 'MODALIDAD 03 / ALIANZA ESTRATÉGICA',
        title: 'Consorcios y Uniones Temporales',
        desc: 'Nos asociamos con firmas constructoras o integradores tecnológicos para sumar capacidad técnica y experiencia acreditable en procesos multidisciplinarios de alta exigencia.',
        specs: [
            { label: 'Rol de Gauge Ingeniería', value: 'Socio líder o especialista aportando el componente de software público, obra civil o ambos.' },
            { label: 'Sinergia de Puntaje', value: 'Aporte de personal clave certificado (ingenieros civiles, arquitectos de software, especialistas BIM/GIS).' },
            { label: 'Gobierno Interno', value: 'Acuerdos claros de participación, facturación proporcional y control compartido de riesgos.' },
            { label: 'Rapidez Precontractual', value: 'Revisión de pliegos, observaciones técnicas y cierre económico en tiempos de licitación.' }
        ]
    },
    hibrido: {
        kicker: 'MODALIDAD 04 / DIFERENCIAL GAUGE',
        title: 'Contratos Integrales: Infraestructura Física + Software',
        desc: 'Nuestra mayor ventaja competitiva: proyectos públicos donde la construcción civil y la capa de software, telemetría o gestión ciudadana se ejecutan bajo una única responsabilidad.',
        specs: [
            { label: 'Casos Ideales', value: 'Plantas PTAP con SCADA, corredores viales inteligentes, campus públicos digitales y gemelos BIM.' },
            { label: 'Eliminación de Fricción', value: 'Sin disputas de responsabilidad entre constructora y proveedor de tecnología.' },
            { label: 'Trazabilidad Unificada', value: 'Sensores de campo, dashboards operativos y documentación estructural concebidos desde el diseño.' },
            { label: 'Eficiencia Presupuestal', value: 'Una sola dirección de proyecto, cronograma integrado y soporte técnico unificado para la entidad.' }
        ]
    }
};

/* Estado */
let currentFilter = 'todos';
let currentView = 'monografia';
let activeDossierId = null;

/* Referencias del DOM */
const monographList = document.getElementById('monograph-list');
const ledgerWrap = document.getElementById('ledger-wrap');
const ledgerTbody = document.getElementById('ledger-tbody');
const previewCode = document.getElementById('preview-code');
const previewImg = document.getElementById('preview-img');
const previewTitle = document.getElementById('preview-title');
const previewDesc = document.getElementById('preview-desc');
const previewOpenBtn = document.getElementById('preview-open-btn');

const filterButtons = document.querySelectorAll('.mech-tab[data-filter]');
const viewButtons = document.querySelectorAll('.view-btn[data-view]');
const tenderButtons = document.querySelectorAll('.tender-opt[data-tender]');

const modalBackdrop = document.getElementById('project-modal');
const modalCloseBtn = document.getElementById('modal-close');
const modalPrevBtn = document.getElementById('modal-prev');
const modalNextBtn = document.getElementById('modal-next');
const modalInquireBtn = document.getElementById('modal-inquire-btn');

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenuPanel = document.getElementById('mobile-menu-panel');

const gaugeNeedle = document.getElementById('gauge-needle');
const gaugeReadout = document.getElementById('gauge-readout');
const gaugeSectionCode = document.getElementById('gauge-section-code');

const contactForm = document.getElementById('contact-form');
const contactError = document.getElementById('form-error');
const contactConfirmation = document.getElementById('form-confirmation');
const confirmationCodeEl = document.getElementById('confirmation-code');
const resetFormBtn = document.getElementById('reset-form-btn');
const choiceButtons = document.querySelectorAll('.choice-btn[data-choice]');
const hiddenDivisionInput = document.getElementById('contact-division');

function getFilteredProjects() {
    return currentFilter === 'todos'
        ? PROJECTS
        : PROJECTS.filter((p) => p.division === currentFilter);
}

/**
 * Actualiza el panel lateral de vista previa en modo Registro Técnico
 */
function setLedgerPreview(project) {
    if (!project) return;
    previewCode.textContent = `${project.code} · ${project.divisionShort}`;
    previewImg.src = project.image;
    previewImg.alt = project.imageAlt;
    previewTitle.textContent = project.title;
    previewDesc.textContent = project.summary;
    previewOpenBtn.dataset.openProject = project.id;

    ledgerTbody.querySelectorAll('.ledger-row').forEach((row) => {
        row.classList.toggle('is-previewed', row.dataset.projectId === project.id);
    });
}

/**
 * Renderiza el portafolio en ambas vistas (Monografía y Registro Técnico)
 */
function renderPortfolio() {
    const items = getFilteredProjects();

    // Estado de botones de filtro
    filterButtons.forEach((btn) => {
        const active = btn.dataset.filter === currentFilter;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
    });

    // Estado de botones de vista
    viewButtons.forEach((btn) => {
        const active = btn.dataset.view === currentView;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
    });

    monographList.classList.toggle('is-hidden', currentView !== 'monografia');
    ledgerWrap.classList.toggle('is-active', currentView === 'registro');

    // Render Vista A: Planchas Monográficas Asimétricas
    monographList.innerHTML = items
        .map((p, index) => {
            const reverseClass = index % 2 === 1 ? 'plate-row--reverse' : '';
            const specClass = p.division === 'software' ? 'plate-specs-inline--software' : '';
            return `
        <article class="plate-row ${reverseClass}" data-open-project="${p.id}">
          <div class="plate-rail">
            <span class="plate-number">${p.num}</span>
            <span class="plate-vertical-tag plate-vertical-tag--${p.division}">${p.divisionShort}</span>
          </div>
          <div class="plate-media">
            <img src="${p.image}" alt="${p.imageAlt}" loading="lazy" />
            <span class="plate-code-stamp">${p.code}</span>
          </div>
          <div class="plate-content">
            <div>
              <div class="plate-meta">
                <span>${p.entity}</span>
                <span>${p.year} · ${p.duration}</span>
              </div>
              <h3 class="plate-title" style="margin-top: 16px;">${p.title}</h3>
              <p class="plate-summary">${p.summary}</p>
              <div class="plate-specs-inline ${specClass}">
                ${p.tags.map((t) => `<span>${t}</span>`).join('')}
              </div>
            </div>
            <div class="plate-footer">
              <span class="plate-kpi">${p.kpiHeadline}</span>
              <button type="button" class="plate-cta" data-open-project="${p.id}" aria-label="Abrir expediente de ${p.title}">
                Expediente Técnico →
              </button>
            </div>
          </div>
        </article>
      `;
        })
        .join('');

    // Render Vista B: Tabla Suiza de Registro Técnico
    ledgerTbody.innerHTML = items
        .map(
            (p) => `
      <tr class="ledger-row" data-project-id="${p.id}" data-open-project="${p.id}">
        <td class="col-code">${p.code}</td>
        <td class="col-title">${p.title}</td>
        <td class="col-div">
          <span class="ledger-div-dot ledger-div-dot--${p.division}" aria-hidden="true"></span>${p.divisionShort}
        </td>
        <td>${p.entity}</td>
        <td class="col-code">${p.year}</td>
      </tr>
    `
        )
        .join('');

    if (items.length > 0) {
        setLedgerPreview(items[0]);
    }
}

/**
 * Renderiza la ficha activa de la Matriz de Contratación Pública
 */
function renderTenderMode(modeKey) {
    const mode = TENDER_MODES[modeKey];
    if (!mode) return;

    tenderButtons.forEach((btn) => {
        const active = btn.dataset.tender === modeKey;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
    });

    document.getElementById('tender-kicker').textContent = mode.kicker;
    document.getElementById('tender-title').textContent = mode.title;
    document.getElementById('tender-desc').textContent = mode.desc;
    document.getElementById('tender-spec-grid').innerHTML = mode.specs
        .map(
            (s) => `
      <div class="tender-spec-cell">
        <span class="tender-spec-label">${s.label}</span>
        <span class="tender-spec-value">${s.value}</span>
      </div>
    `
        )
        .join('');
}

/**
 * Cajón lateral de Expediente Técnico
 */
function openDossier(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    activeDossierId = projectId;
    document.getElementById('modal-code').textContent = project.code;
    document.getElementById('modal-division-tag').textContent = project.divisionLabel.toUpperCase();

    const imgEl = document.getElementById('modal-image');
    imgEl.src = project.image;
    imgEl.alt = project.imageAlt;

    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-entity').textContent = project.entity;
    document.getElementById('modal-modality').textContent = project.modality;
    document.getElementById('modal-duration').textContent = `${project.duration} (${project.year})`;
    document.getElementById('modal-location').textContent = project.location;

    document.getElementById('modal-challenge').textContent = project.challenge;
    document.getElementById('modal-solution').textContent = project.solution;

    document.getElementById('modal-deliverables').innerHTML = project.deliverables
        .map((item, idx) => `<li><span class="mono" style="color: var(--vermilion);">0${idx + 1}</span><span>${item}</span></li>`)
        .join('');

    document.getElementById('modal-results').innerHTML = project.results
        .map(
            (r) => `
      <div class="dossier-res-cell">
        <div class="dossier-res-val">${r.value}</div>
        <div class="dossier-res-lbl">${r.label}</div>
      </div>`
        )
        .join('');

    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
}

function closeDossier() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeDossierId = null;
}

function navigateDossier(delta) {
    if (!activeDossierId) return;
    const list = getFilteredProjects();
    const idx = list.findIndex((p) => p.id === activeDossierId);
    if (idx === -1) return;
    const next = list[(idx + delta + list.length) % list.length];
    openDossier(next.id);
}

/**
 * Selector de línea contractual en el formulario
 */
function selectContactChoice(choiceValue) {
    hiddenDivisionInput.value = choiceValue;
    choiceButtons.forEach((btn) => {
        btn.classList.toggle('is-selected', btn.dataset.choice === choiceValue);
    });
}

/* ==========================================================================
   EVENTOS
   ========================================================================== */
filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        renderPortfolio();
    });
});

viewButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        currentView = btn.dataset.view;
        renderPortfolio();
    });
});

tenderButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        renderTenderMode(btn.dataset.tender);
    });
});

// Clic y teclado en los paneles del Visor Dividido y botones de salto rápido
document.querySelectorAll('[data-jump-filter]').forEach((el) => {
    const triggerJump = () => {
        const targetFilter = el.getAttribute('data-jump-filter');
        if (targetFilter) {
            currentFilter = targetFilter;
            renderPortfolio();
            document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' });
        }
    };
    el.addEventListener('click', triggerJump);
    el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerJump();
        }
    });
});

// Delegación de clics en Monografía y Registro Técnico
monographList.addEventListener('click', (e) => {
    const target = e.target.closest('[data-open-project]');
    if (target) openDossier(target.dataset.openProject);
});

ledgerTbody.addEventListener('mouseover', (e) => {
    const row = e.target.closest('.ledger-row');
    if (!row) return;
    const proj = PROJECTS.find((p) => p.id === row.dataset.projectId);
    if (proj) setLedgerPreview(proj);
});

ledgerTbody.addEventListener('click', (e) => {
    const row = e.target.closest('.ledger-row');
    if (row) openDossier(row.dataset.projectId);
});

previewOpenBtn.addEventListener('click', () => {
    if (previewOpenBtn.dataset.openProject) {
        openDossier(previewOpenBtn.dataset.openProject);
    }
});

// Controles del cajón lateral
modalCloseBtn.addEventListener('click', closeDossier);
modalPrevBtn.addEventListener('click', () => navigateDossier(-1));
modalNextBtn.addEventListener('click', () => navigateDossier(1));

modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeDossier();
});

document.addEventListener('keydown', (e) => {
    if (!modalBackdrop.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeDossier();
    if (e.key === 'ArrowRight') navigateDossier(1);
    if (e.key === 'ArrowLeft') navigateDossier(-1);
});

modalInquireBtn.addEventListener('click', () => {
    const proj = PROJECTS.find((p) => p.id === activeDossierId);
    closeDossier();
    if (proj) {
        selectContactChoice(proj.division === 'software' ? 'software' : 'construccion');
        const msg = document.getElementById('contact-message');
        if (msg) {
            msg.value = `Requerimos información técnica y acreditación similar al expediente ${proj.code} (${proj.title}).`;
        }
    }
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('contact-name')?.focus(), 420);
});

// Menú móvil
if (mobileMenuBtn && mobileMenuPanel) {
    mobileMenuBtn.addEventListener('click', () => {
        const open = mobileMenuPanel.classList.toggle('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', String(open));
        mobileMenuBtn.textContent = open ? 'CERRAR [×]' : 'ÍNDICE [+]';
    });
    mobileMenuPanel.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenuPanel.classList.remove('is-open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mobileMenuBtn.textContent = 'ÍNDICE [+]';
        });
    });
}

// Calibrador Vernier en vivo al hacer scroll + sección activa
const trackedSections = document.querySelectorAll('main section[data-section]');
const navLinks = document.querySelectorAll('.masthead-link');

function updateVernierGauge() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    if (gaugeNeedle) {
        gaugeNeedle.style.top = `${pct}%`;
    }
    if (gaugeReadout) {
        gaugeReadout.textContent = `COTA ${pct.toFixed(1).padStart(5, '0')}`;
    }

    let currentSec = '§01';
    let currentId = 'inicio';
    trackedSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.35) {
            currentSec = sec.getAttribute('data-section') || currentSec;
            currentId = sec.getAttribute('id') || currentId;
        }
    });

    if (gaugeSectionCode) {
        gaugeSectionCode.textContent = currentSec;
    }
    navLinks.forEach((link) => {
        if (!link.classList.contains('masthead-cta')) {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
        }
    });
}

window.addEventListener('scroll', updateVernierGauge, { passive: true });
window.addEventListener('resize', updateVernierGauge, { passive: true });

// Formulario de Mesa Licitatoria
choiceButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectContactChoice(btn.dataset.choice));
});

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        const org = document.getElementById('contact-org').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        if (!name || !org || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
            contactError.textContent = 'ERR / Completa nombre, entidad, correo institucional válido y descripción del alcance.';
            contactError.classList.add('is-visible');
            return;
        }

        contactError.classList.remove('is-visible');
        const code = Math.floor(1000 + Math.random() * 9000);
        confirmationCodeEl.textContent = `SELLO · GI-2026-${code}`;
        contactForm.style.display = 'none';
        contactConfirmation.classList.add('is-visible');
    });
}

if (resetFormBtn && contactForm) {
    resetFormBtn.addEventListener('click', () => {
        contactForm.reset();
        selectContactChoice('software');
        contactConfirmation.classList.remove('is-visible');
        contactForm.style.display = '';
    });
}

// Inicialización
renderPortfolio();
renderTenderMode('licitacion');
updateVernierGauge();
