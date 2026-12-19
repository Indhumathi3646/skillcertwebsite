/* =====================================================
   ICON LIBRARY
   ===================================================== */

const ICONS = {
  drafting: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 20L14 4L20 14L4 20Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="14" cy="4" r="1.4" fill="currentColor"/><path d="M9 15.5L13 8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,

  product: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M4 7.5L12 12L20 7.5M12 12V21" stroke="currentColor" stroke-width="1.5"/></svg>`,

  simulation: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 13C5 13 5 7 7 7C9 7 9 17 11 17C13 17 13 5 15 5C17 5 17 15 19 15C20 15 20.5 14.5 21 13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  bim: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 21V9L12 4L20 9V21H4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 21V14H15V21" stroke="currentColor" stroke-width="1.5"/><path d="M4 9L12 14L20 9" stroke="currentColor" stroke-width="1.5"/></svg>`,

  render: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3.4" stroke="currentColor" stroke-width="1.5"/><path d="M3 12C3 12 6.5 6 12 6C17.5 6 21 12 21 12C21 12 17.5 18 12 18C6.5 18 3 12 3 12Z" stroke="currentColor" stroke-width="1.5"/></svg>`,

  structural: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 20H20M4 20V6L12 3L20 6V20M4 20L12 16L20 20M8 20V10M16 20V10M12 20V13" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/></svg>`,

  project: `<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="4.5" width="17" height="16" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 9.5H20.5" stroke="currentColor" stroke-width="1.5"/><path d="M7.5 13.5H12.5M7.5 16.5H10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,

  concept: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3C8.5 3 6 5.7 6 9C6 11.5 7.5 12.8 8.3 13.8C8.8 14.4 9 15 9 15.8V17H15V15.8C15 15 15.2 14.4 15.7 13.8C16.5 12.8 18 11.5 18 9C18 5.7 15.5 3 12 3Z" stroke="currentColor" stroke-width="1.5"/><path d="M9.5 20H14.5" stroke="currentColor" stroke-width="1.5"/></svg>`,

  mep: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 8H10V16H20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="4" cy="8" r="1.6" fill="currentColor"/><circle cx="20" cy="16" r="1.6" fill="currentColor"/><path d="M10 12H16" stroke="currentColor" stroke-width="1.6"/></svg>`,

  ev: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 16V11L6 7H16L18 11V16" stroke="currentColor" stroke-width="1.5"/><path d="M4 16H2M18 16H20" stroke="currentColor" stroke-width="1.5"/><path d="M12.5 8L10 12H13L11.5 15" stroke="currentColor" stroke-width="1.5"/></svg>`,

  drone: `<svg viewBox="0 0 24 24" fill="none"><rect x="9.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/><path d="M9.5 9.5L5 5M14.5 9.5L19 5M9.5 14.5L5 19M14.5 14.5L19 19" stroke="currentColor" stroke-width="1.5"/><circle cx="5" cy="5" r="2" stroke="currentColor"/><circle cx="19" cy="5" r="2" stroke="currentColor"/><circle cx="5" cy="19" r="2" stroke="currentColor"/><circle cx="19" cy="19" r="2" stroke="currentColor"/></svg>`,

  trophy: `<svg viewBox="0 0 24 24" fill="none"><path d="M7 4H17V9C17 12 15 14 12 14C9 14 7 12 7 9V4Z" stroke="currentColor" stroke-width="1.5"/><path d="M7 5H4V7C4 9 5.5 10 7 10M17 5H20V7C20 9 18.5 10 17 10" stroke="currentColor" stroke-width="1.4"/><path d="M12 14V17M9 20H15" stroke="currentColor" stroke-width="1.4"/></svg>`,

  medal: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="14.5" r="5.5" stroke="currentColor" stroke-width="1.5"/><path d="M9.5 4L7 11M14.5 4L17 11" stroke="currentColor" stroke-width="1.5"/><path d="M11 13.7L11.9 15.4L13.9 15.7L12.4 17.1L12.8 19L11 18L9.2 19L9.6 17.1L8.1 15.7L10.1 15.4L11 13.7Z" fill="currentColor"/></svg>`,

  cap: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 5L21 9.5L12 14L3 9.5L12 5Z" stroke="currentColor" stroke-width="1.5"/><path d="M7 11.5V16C7 16 9 18 12 18C15 18 17 16 17 16V11.5" stroke="currentColor" stroke-width="1.5"/><path d="M21 9.5V15" stroke="currentColor" stroke-width="1.5"/></svg>`,

  clock: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.5"/><path d="M12 7.5V12L15 14" stroke="currentColor" stroke-width="1.5"/></svg>`,

  book: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H12V19.5H5.5C4.7 19.5 4 18.8 4 18V5.5Z" stroke="currentColor" stroke-width="1.4"/><path d="M20 5.5C20 4.7 19.3 4 18.5 4H12V19.5H18.5C19.3 19.5 20 18.8 20 18V5.5Z" stroke="currentColor" stroke-width="1.4"/></svg>`,

  wrench: `<svg viewBox="0 0 24 24" fill="none"><path d="M14.5 6.5C13 5 10.7 4.9 9.1 6.2L12 9.1L9.1 12L6.2 9.1C4.9 10.7 5 13 6.5 14.5C8 16 10.2 16.2 11.8 15.1L17.5 20.8C18.1 21.4 19 21.4 19.5 20.8L20.8 19.5C21.4 19 21.4 18.1 20.8 17.5L15.1 11.8C16.2 10.2 16 8 14.5 6.5Z" stroke="currentColor" stroke-width="1.4"/></svg>`,

  arrow: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`
};


const BADGE_ICON = {
  expert: 'trophy',
  professional: 'medal',
  master: 'cap'
};

const BADGE_LABEL = {
  expert: 'EXPERT',
  professional: 'PROFESSIONAL',
  master: 'MASTER'
};


/* =====================================================
   COURSE DATA
   ===================================================== */

const COURSES = [

  /* ================= EXPERT ================= */

  {
    id:'e1',
    category:'expert',
    domain:'drafting',
    title:'Expert in AI-Aided Mechanical Drafting using AutoCAD',
    image:'AutoCAD.jpg',
    desc:'Master precision 2D mechanical drafting workflows, dimensioning standards and AI-assisted drawing automation in AutoCAD.',
    skills:['2D Drafting','GD&T Basics','Drawing Automation'],
    tools:['AutoCAD','AI Drafting Add-ins']
  },

  {
    id:'e2',
    category:'expert',
    domain:'drafting',
    title:'Expert in AI-Aided Architectural Drafting using AutoCAD',
    image:'mech.png',
    desc:'Produce construction-ready architectural drawings with layer standards, annotation and AI-aided plan generation.',
    skills:['Floor Plans','Annotation Standards','Layout Sheets'],
    tools:['AutoCAD','AI Drafting Add-ins']
  },

  {
    id:'e3',
    category:'expert',
    domain:'drafting',
    title:'Expert in AI-Aided Electrical Drafting using AutoCAD',
    image:'img3.jpg',
    desc:'Build single-line diagrams, panel layouts and electrical schematics accelerated by AI-based drafting tools.',
    skills:['Single-Line Diagrams','Panel Layouts','Symbol Libraries'],
    tools:['AutoCAD Electrical','AI Drafting Add-ins']
  },

  {
    id:'e4',
    category:'expert',
    domain:'product',
    title:'Expert in AI-Aided Product Design using CATIA',
    image:'img4.avif',
    desc:"Design surface-quality product geometry and parametric assemblies using CATIA's AI-guided modeling workflows.",
    skills:['Surface Modeling','Parametric Design','Assembly Design'],
    tools:['CATIA V5/3DEXPERIENCE']
  },

  {
    id:'e5',
    category:'expert',
    domain:'simulation',
    title:'Expert in AI-Aided Simulation & Validation using ANSYS',
    image:'img5.jpg',
    desc:'Run structural and thermal validation studies with AI-assisted meshing and result interpretation in ANSYS.',
    skills:['Static Structural Analysis','Meshing Fundamentals','Result Interpretation'],
    tools:['ANSYS Mechanical']
  },

  {
    id:'e6',
    category:'expert',
    domain:'product',
    title:'Expert in AI-Aided Product Design using SOLIDWORKS',
    image:'img6.png',
    desc:'Create manufacturable parts, sheet metal and assemblies using SOLIDWORKS enhanced by AI design suggestions.',
    skills:['Part Modeling','Sheet Metal','Assembly & Drawings'],
    tools:['SOLIDWORKS']
  },

  {
    id:'e7',
    category:'expert',
    domain:'bim',
    title:'Expert in AI-Aided BIM & Digital Construction using Revit Architecture',
    image:'img7.jpg',
    desc:'Develop coordinated architectural BIM models and construction documentation with AI-aided Revit workflows.',
    skills:['BIM Modeling','Construction Documentation','Family Creation'],
    tools:['Revit Architecture']
  },

  {
    id:'e8',
    category:'expert',
    domain:'render',
    title:'Expert in AI-Aided Visualization & Rendering using 3ds Max',
    image:'img8.jpg',
    desc:'Craft photorealistic architectural and product visuals using AI-accelerated lighting and rendering pipelines.',
    skills:['Scene Setup','Material Authoring','AI-Assisted Rendering'],
    tools:['3ds Max','V-Ray/Corona']
  },

  {
    id:'e9',
    category:'expert',
    domain:'structural',
    title:'Expert in Cloud-Based Structural Design using STAAD.Pro',
    image:'img9.jpg',
    desc:'Analyze and design steel and concrete structures on a cloud-connected STAAD.Pro workflow.',
    skills:['Load Modeling','Steel & RCC Design','Code Compliance Checks'],
    tools:['STAAD.Pro']
  },

  {
    id:'e10',
    category:'expert',
    domain:'project',
    title:'Expert in Cloud-Based Project Portfolio Management',
    image:'img10.jpg',
    desc:'Track multi-project portfolios, resourcing and progress dashboards using cloud project-management platforms.',
    skills:['Portfolio Tracking','Resource Planning','Status Reporting'],
    tools:['Cloud PPM Platforms']
  },

  {
    id:'e11',
    category:'expert',
    domain:'project',
    title:'Expert in AI-Aided Project Planning using Microsoft Project',
    image:'img11.jpg',
    desc:'Build schedules, dependencies and resource plans with AI-assisted forecasting inside Microsoft Project.',
    skills:['Scheduling','Dependency Mapping','Resource Leveling'],
    tools:['Microsoft Project']
  },

  {
    id:'e12',
    category:'expert',
    domain:'project',
    title:'Expert in Cloud-Based Project Control using Primavera P6',
    image:'img12.png',
    desc:'Control schedules and progress on large capital projects using cloud-hosted Primavera P6 workflows.',
    skills:['Critical Path Method','Progress Tracking','Baseline Control'],
    tools:['Primavera P6']
  },

  {
    id:'e13',
    category:'expert',
    domain:'bim',
    title:'Expert in Cloud-Based 5D BIM & Clash Detection using Navisworks',
    image:'img13.webp',
    desc:'Federate multidiscipline models, run clash detection and link cost/schedule data in a cloud 5D BIM workflow.',
    skills:['Model Federation','Clash Detection','5D Cost Linking'],
    tools:['Navisworks Manage']
  },

  {
    id:'e14',
    category:'expert',
    domain:'concept',
    title:'Expert in AI-Aided Concept Modeling using SketchUp',
    image:'img14.jpg',
    desc:'Rapidly explore massing and design concepts with AI-aided modeling shortcuts inside SketchUp.',
    skills:['Massing Studies','Concept Modeling','Design Iteration'],
    tools:['SketchUp Pro']
  },

  {
    id:'e15',
    category:'expert',
    domain:'render',
    title:'Expert in AI-Aided Photorealistic Rendering using V-Ray',
    image:'img15.jpg',
    desc:'Achieve production-grade photoreal renders using V-Ray lighting, materials and AI denoising tools.',
    skills:['Lighting Setup','Physical Materials','AI Denoising'],
    tools:['V-Ray']
  },

  {
    id:'e16',
    category:'expert',
    domain:'mep',
    title:'Expert in AI-Aided MEP Design using Revit MEP',
    image:'img16.jpg',
    desc:'Design coordinated HVAC, plumbing and electrical systems with AI-aided routing in Revit MEP.',
    skills:['MEP Systems Modeling','Routing & Coordination','Clash-Free Design'],
    tools:['Revit MEP']
  },


  /* ================= PROFESSIONAL ================= */

  {
    id:'p1',
    category:'professional',
    domain:'product',
    title:'Professional in Mechanical Design',
    image:'p1.jpg',
    desc:'Advance from drafting into full mechanical design: tolerancing, DFM and multi-part assemblies for production.',
    skills:['DFM Principles','GD&T','Assembly Engineering'],
    tools:['SOLIDWORKS','AutoCAD']
  },

  {
    id:'p2',
    category:'professional',
    domain:'product',
    title:'Professional in Product Design & Development',
    image:'p2.png',
    desc:'Take products from concept to manufacturable design with structured development and design-review workflows.',
    skills:['Concept Development','Design Reviews','Manufacturing Handoff'],
    tools:['CATIA','SOLIDWORKS']
  },

  {
    id:'p3',
    category:'professional',
    domain:'simulation',
    title:'Professional in CAE Simulation (FEA Specialist with CFD)',
    image:'p3.webp',
    desc:'Specialize in structural FEA and fluid CFD studies to validate designs before physical prototyping.',
    skills:['FEA','CFD Fundamentals','Simulation Reporting'],
    tools:['ANSYS Mechanical','ANSYS Fluent']
  },

  {
    id:'p4',
    category:'professional',
    domain:'bim',
    title:'Professional in BIM Architecture & Digital Construction',
    image:'p4.jpg',
    desc:'Lead coordinated multidiscipline BIM delivery and digital construction documentation on real projects.',
    skills:['BIM Coordination','LOD Management','Digital Documentation'],
    tools:['Revit','Navisworks']
  },

  {
    id:'p5',
    category:'professional',
    domain:'structural',
    title:'Professional in Structural Design',
    image:'p5.jpg',
    desc:'Design and detail steel, concrete and composite structural systems to code with professional workflows.',
    skills:['Structural Analysis','Detailing','Code Compliance'],
    tools:['STAAD.Pro','AutoCAD']
  },

  {
    id:'p6',
    category:'professional',
    domain:'render',
    title:'Professional in Architectural Visualization & Rendering',
    image:'p6.avif',
    desc:'Deliver client-ready architectural visuals, walkthroughs and material studies at a professional standard.',
    skills:['Advanced Lighting','Walkthrough Animation','Material Studies'],
    tools:['3ds Max','V-Ray']
  },

  {
    id:'p7',
    category:'professional',
    domain:'project',
    title:'Professional in Project Planning & Control',
    image:'p7.jpg',
    desc:'Own end-to-end schedule planning, cost control and progress governance across engineering projects.',
    skills:['Schedule Planning','Cost Control','Progress Governance'],
    tools:['Primavera P6','Microsoft Project']
  },


  /* ================= MASTER ================= */

  {
    id:'m1',
    category:'master',
    domain:'product',
    title:'Master Certificate in Mechanical Design & Product Development',
    image:'m1.webp',
    desc:'Master design, drafting, GD&T and project planning to deliver production-ready solutions using modern workflows and AI-driven tools.',
    skills:['Advanced GD&T','Production-Ready Design','Design Governance'],
    tools:['SOLIDWORKS','CATIA','AutoCAD']
  },

  {
    id:'m2',
    category:'master',
    domain:'product',
    title:'Master Certificate in Product Design & Development',
    image:'m2.jpg',
    desc:'Design, develop and deliver manufacturable products using advanced design workflows, engineering principles and AI-powered tools.',
    skills:['Advanced Product Design','DFM/DFA','Engineering Change Control'],
    tools:['CATIA','SOLIDWORKS']
  },

  {
    id:'m3',
    category:'master',
    domain:'simulation',
    title:'Master Certificate in CAE Simulation (FEA & CFD Specialization)',
    image:'m3.png',
    desc:'Analyze, validate and optimize product performance using FEA, CFD and AI-powered simulation workflows.',
    skills:['Advanced FEA','Advanced CFD','Design Optimization'],
    tools:['ANSYS Mechanical','ANSYS Fluent']
  },

  {
    id:'m4',
    category:'master',
    domain:'bim',
    title:'Master Certificate in BIM Architecture & Digital Construction',
    image:'m4.jpg',
    desc:'Direct enterprise-scale BIM delivery, digital twins and construction coordination across full project lifecycles.',
    skills:['BIM Management','Digital Twin Workflows','Lifecycle Coordination'],
    tools:['Revit','Navisworks','BIM 360']
  },

  {
    id:'m5',
    category:'master',
    domain:'structural',
    title:'Master Certificate in Structural Design & Analysis',
    image:'m5.png',
    desc:'Master advanced structural analysis and design across steel, concrete and composite systems for complex projects.',
    skills:['Advanced Structural Analysis','Seismic Design Basics','Complex Detailing'],
    tools:['STAAD.Pro','AutoCAD']
  },

  {
    id:'m6',
    category:'master',
    domain:'render',
    title:'Master Certificate in Architectural Visualization & Rendering',
    image:'m6.webp',
    desc:'Produce cinematic architectural visualization, animation and immersive walkthroughs at a master level.',
    skills:['Cinematic Lighting','Animation Pipelines','Immersive Walkthroughs'],
    tools:['3ds Max','V-Ray','Unreal Engine']
  },

  {
    id:'m7',
    category:'master',
    domain:'ev',
    title:'Master Certificate in Electric Vehicle Engineering',
    image:'m7.jpg',
    desc:'Cover EV powertrain, battery systems and vehicle design fundamentals through an integrated master program.',
    skills:['EV Powertrain Basics','Battery Systems','Vehicle Design Integration'],
    tools:['CATIA','ANSYS']
  },

  {
    id:'m8',
    category:'master',
    domain:'drone',
    title:'Master Certificate in Advanced Drone Engineering',
    image:'m8.webp',
    desc:'Design, simulate and validate UAV airframes and systems through an advanced drone engineering master track.',
    skills:['UAV Airframe Design','Flight Systems Basics','Simulation & Validation'],
    tools:['SOLIDWORKS','ANSYS']
  }

];


/* =====================================================
   HOURS
   ===================================================== */

const HOURS = {
  expert: {
    duration:'80 Hours',
    theory:'40 Hours',
    practical:'40 Hours'
  },

  professional: {
    duration:'180 Hours',
    theory:'80 Hours',
    practical:'100 Hours'
  },

  master: {
    duration:'260 Hours',
    theory:'120 Hours',
    practical:'140 Hours'
  }
};


/* =====================================================
   EXTRA ICONS (used by index.html + cards)
   ===================================================== */

Object.assign(ICONS, {

  phone: `<svg viewBox="0 0 24 24" fill="none"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,

  pin: `<svg viewBox="0 0 24 24" fill="none"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="1.7"/></svg>`,

  search: `<svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.8"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,

  bot: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="8" width="16" height="12" rx="3" stroke="currentColor" stroke-width="1.7"/><path d="M12 8V4" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="3" r="1" fill="currentColor"/><path d="M9 14v1M15 14v1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,

  briefcase: `<svg viewBox="0 0 24 24" fill="none"><rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M12 12v3" stroke="currentColor" stroke-width="1.7"/></svg>`,

  cloud: `<svg viewBox="0 0 24 24" fill="none"><path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`
});


/* readable names for the card tag */
const DOMAIN_LABEL = {
  drafting:   'CAD Drafting',
  product:    'Product Design',
  simulation: 'CAE Simulation',
  bim:        'BIM',
  render:     'Visualization',
  structural: 'Structural',
  project:    'Project Controls',
  concept:    'Concept Modeling',
  mep:        'MEP Design',
  ev:         'Electric Vehicles',
  drone:      'Drone Systems'
};

function esc(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

/* '40 Hours' -> 40 */
function hrsNum(str) {
  const n = parseInt(str, 10);
  return isNaN(n) ? 0 : n;
}


/* =====================================================
   BUILD CARD
   ===================================================== */

function buildCard(course, indexInRow) {

  const h = HOURS[course.category];

  const th = hrsNum(h.theory);
  const pr = hrsNum(h.practical);
  const total = th + pr || 1;

  const href = 'course.html?id=' + encodeURIComponent(course.id);
  const label = DOMAIN_LABEL[course.domain] || course.domain;

  const card = document.createElement('article');

  card.className = 'course-card';
  card.dataset.category = course.category;

  card.dataset.search = [
    course.title, label, BADGE_LABEL[course.category],
    course.skills.join(' '), course.tools.join(' ')
  ].join(' ').toLowerCase();

  card.setAttribute('data-aos', 'fade-up');
  card.setAttribute('data-aos-delay', String((indexInRow % 3) * 110));
  card.setAttribute('data-aos-duration', '600');
  card.setAttribute('data-aos-once', 'true');

  card.innerHTML = `

    <a class="card-media" href="${href}" tabindex="-1" aria-hidden="true">

      <span class="card-fallback">${ICONS[course.domain] || ''}</span>

      <img
        class="card-img"
        src="${course.image}"
        alt=""
        loading="lazy"
        onerror="this.remove()"
      >

      <span class="card-level level-${course.category}">
        ${ICONS[BADGE_ICON[course.category]]}
        ${BADGE_LABEL[course.category]}
      </span>

      <span class="card-hours">${ICONS.clock} ${hrsNum(h.duration)} hrs</span>

    </a>

    <div class="card-body">

      <span class="card-domain">
        ${ICONS[course.domain] || ''} ${esc(label)}
      </span>

      <h3 class="card-title">${esc(course.title)}</h3>

      <p class="card-desc">${esc(course.desc)}</p>

      <ul class="card-tools">
        ${course.tools.map(t => `<li>${esc(t)}</li>`).join('')}
      </ul>

      <div class="card-split">
        <div class="bar" aria-hidden="true">
          <i class="t" style="width:${(th / total * 100).toFixed(1)}%"></i>
          <i class="p" style="width:${(pr / total * 100).toFixed(1)}%"></i>
        </div>
        <div class="labels">
          <span><s class="t"></s>Theory <b>${th}h</b></span>
          <span><s class="p"></s>Practical <b>${pr}h</b></span>
        </div>
      </div>

      <a class="card-cta" href="${href}">
        View Program
        ${ICONS.arrow}
      </a>

    </div>
  `;

  return card;
}


/* =====================================================
   RENDER ALL
   ===================================================== */

function renderAll() {

  ['expert', 'professional', 'master'].forEach(cat => {

    const grid = document.getElementById(`grid-${cat}`);
    const frag = document.createDocumentFragment();

    COURSES
      .filter(c => c.category === cat)
      .forEach((c, i) => frag.appendChild(buildCard(c, i)));

    grid.appendChild(frag);

  });

}


/* =====================================================
   COUNTS (tabs, hero tracks, headings)
   ===================================================== */

function updateCounts() {

  const counts = {
    all: COURSES.length,
    expert: COURSES.filter(c => c.category === 'expert').length,
    professional: COURSES.filter(c => c.category === 'professional').length,
    master: COURSES.filter(c => c.category === 'master').length
  };

  document.querySelectorAll('[data-count]').forEach(el => {
    el.textContent = counts[el.dataset.count];
  });

  document.querySelectorAll('.js-total').forEach(el => {
    el.textContent = counts.all;
  });

}


/* =====================================================
   FILTER + SEARCH
   ===================================================== */

const state = { filter: 'all', query: '' };

function applyFilters() {

  const q = state.query.trim().toLowerCase();

  const cards = document.querySelectorAll('.course-card');
  const blocks = document.querySelectorAll('.category-block');

  let visible = 0;

  cards.forEach(card => {

    const levelOk =
      state.filter === 'all' ||
      card.dataset.category === state.filter;

    const textOk = !q || card.dataset.search.includes(q);

    const match = levelOk && textOk;

    card.classList.toggle('is-hidden', !match);

    if (match) visible++;

  });

  blocks.forEach(block => {
    const has = block.querySelector('.course-card:not(.is-hidden)');
    block.classList.toggle('is-hidden', !has);
  });

  document.getElementById('emptyState').hidden = visible !== 0;

  document.querySelectorAll('.tab').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.filter === state.filter);
  });

  const note = document.getElementById('resultNote');

  note.textContent =
    (q || state.filter !== 'all')
      ? `Showing ${visible} of ${COURSES.length} programs`
      : '';

  refreshAOS();
}

function setFilter(filter, scroll) {

  state.filter = filter;

  applyFilters();

  if (scroll) {
    const target = document.getElementById('toolbar');
    const y = target.getBoundingClientRect().top + window.scrollY - 150;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

function initFilters() {

  /* level tabs */
  document.getElementById('filterNav').addEventListener('click', e => {
    const btn = e.target.closest('.tab');
    if (!btn) return;
    setFilter(btn.dataset.filter, false);
  });

  /* hero track cards */
  document.getElementById('tracks').addEventListener('click', e => {
    const btn = e.target.closest('.track');
    if (!btn) return;
    setFilter(btn.dataset.filter, true);
  });

  /* footer track links */
  document.querySelectorAll('[data-filter-link]').forEach(a => {
    a.addEventListener('click', () => setFilter(a.dataset.filterLink, false));
  });

  /* search */
  const input = document.getElementById('searchInput');
  let timer;

  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.query = input.value;
      applyFilters();
    }, 120);
  });

}


/* =====================================================
   ICONS IN STATIC HTML  (data-ico="phone")
   ===================================================== */

function initStaticIcons() {
  document.querySelectorAll('[data-ico]').forEach(el => {
    el.innerHTML = ICONS[el.dataset.ico] || '';
  });
}


/* =====================================================
   CONTACT (reads config.js when present)
   ===================================================== */

function initContact() {

  if (typeof SITE_CONFIG === 'undefined') return;

  const tel = 'tel:+' + SITE_CONFIG.whatsapp;

  const wa =
    'https://wa.me/' + SITE_CONFIG.whatsapp +
    '?text=' + encodeURIComponent(
      'Hi SkillCert Global, I want to know about your programs.'
    );

  document.querySelectorAll('.js-phone').forEach(el => {
    el.textContent = SITE_CONFIG.phoneDisplay;
  });

  document.querySelectorAll('.js-phone-link').forEach(el => {
    el.setAttribute('href', tel);
  });

  document.querySelectorAll('.js-location').forEach(el => {
    el.textContent = SITE_CONFIG.location;
  });

  document.querySelectorAll('.js-wa').forEach(el => {
    el.setAttribute('href', wa);
  });

}


/* =====================================================
   AOS
   ===================================================== */

function initAOS() {

  if (typeof AOS === 'undefined') return;

  AOS.init({
    duration: 650,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60
  });

}

function refreshAOS() {

  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }

}


/* =====================================================
   INIT
   (script.js is also loaded by course.html, which has
    no #catalog, so nothing runs there)
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  if (!document.getElementById('catalog')) return;

  renderAll();

  updateCounts();

  initStaticIcons();

  initContact();

  initFilters();

  initAOS();

});