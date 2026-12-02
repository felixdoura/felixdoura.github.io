// Any text field can be a plain string (same in every language)
// or an object with one entry per language: { en: "...", es: "..." }.

export const personal = {
  firstName: "Felix",
  lastName: "Doura",
  handle: "felixdoura",
  tagline: {
    en: "I build software people use and play —",
    es: "Construyo software que la gente usa y juega —",
  },
  taglineSub: {
    en: "from web platforms to game worlds.",
    es: "desde plataformas web hasta mundos de juego.",
  },
  status: {
    en: "open to new projects and opportunities",
    es: "disponible para nuevos proyectos",
  },
  location: "Buenos Aires, Argentina",
  email: "felixdoura@gmail.com",
  github: "https://github.com/felixdoura",
  linkedin: "https://www.linkedin.com/in/felixdoura/",
  instagram: "https://www.instagram.com/felixdoura.dev/",
  x: "https://x.com/felixdouradev",
  portfolio: "https://felixdoura.github.io",
  roles: [
    "Tech Lead",
    "Full Stack Developer",
    "Project Manager · Product Owner",
    { en: "Game Developer", es: "Desarrollador de Videojuegos" },
  ],
};

// "How I work": short principles, each backed by something real.
export const principles = [
  {
    title: { en: "Understand before automating", es: "Entender antes de automatizar" },
    text: {
      en: "Before writing code I look at how users solve the problem today. That's how a billing integration ended up importing existing certificates instead of forcing new ones.",
      es: "Antes de escribir código miro cómo resuelve hoy el problema el usuario. Así una integración de facturación terminó importando certificados existentes en lugar de obligar a generar nuevos.",
    },
  },
  {
    title: { en: "Fix the cause, not the symptom", es: "La causa, no el síntoma" },
    text: {
      en: "A quick patch hides the problem until it comes back. When a bug points to a design issue, I fix the design.",
      es: "Un parche rápido esconde el problema hasta que vuelve. Si un bug apunta a un problema de diseño, arreglo el diseño.",
    },
  },
  {
    title: { en: "Tested before production", es: "Probado antes de producción" },
    text: {
      en: "Every project gets a separate staging environment with mock data and payments. Clients approve each release there before it goes live.",
      es: "Cada proyecto tiene un entorno de pruebas con datos y pagos simulados. El cliente aprueba cada versión ahí antes de que salga a producción.",
    },
  },
  {
    title: { en: "Traceable by design", es: "Trazable desde el diseño" },
    text: {
      en: "Data you can audit: state is derived from its history, so when a number doesn't add up you know exactly why.",
      es: "Datos que se pueden auditar: el estado se calcula a partir de su historial, así cuando un número no cierra se sabe exactamente por qué.",
    },
  },
];

export const skills = [
  {
    name: "Frontend",
    items: ["JavaScript", "TypeScript", "React", "Vite", "HTML / CSS"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Express", "Python", "REST APIs", "Serverless"],
  },
  {
    name: { en: "Data", es: "Datos" },
    items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Supabase"],
  },
  {
    name: { en: "Integrations & DevOps", es: "Integraciones y DevOps" },
    items: ["Mercado Pago", "ARCA", "GitHub Actions", "Netlify", "CI/CD"],
  },
  {
    name: { en: "Product & delivery", es: "Producto y gestión" },
    items: ["Scrum", "Roadmaps", "Backlog", { en: "Estimation", es: "Estimación" }, "QA"],
  },
  {
    name: { en: "Game dev", es: "Videojuegos" },
    items: ["Unity", "C#", "LÖVE2D", "Lua"],
  },
];

// Compact career timeline. The full detail lives on the CV page.
export const timeline = [
  {
    period: { en: "2022 — now", es: "2022 — hoy" },
    role: { en: "Full Stack Developer & Tech Lead", es: "Desarrollador Full Stack y Líder Técnico" },
    org: "Freelance / Dynova",
  },
  {
    period: "2024 — 2026",
    role: { en: "Chief of Staff → Deputy Operations Manager", es: "Jefe de Gabinete → Subgerente Operativo" },
    org: { en: "Government of the City of Buenos Aires", es: "Gobierno de la Ciudad de Buenos Aires" },
  },
  {
    period: "2023",
    role: "Frontend Developer",
    org: "GAOTek · Alarmas & Seguridad",
  },
  {
    period: "2020 — 2023",
    role: { en: "Founder", es: "Fundador" },
    org: { en: "Own food & beverage business", es: "Emprendimiento gastronómico propio" },
  },
  {
    period: "2017 — 2020",
    role: { en: "Sales Supervisor", es: "Supervisor de Ventas" },
    org: "Work & Fun Ltd.",
  },
];

// Featured projects. `type` must be one of the keys in ui.projectTypes.
// `decision` is the one interesting call behind the project.
export const projects = [
  {
    type: "webdev",
    name: "Innova Trabajo Social",
    description: {
      en: "E-learning platform built from scratch: course catalog, student accounts, online payments, coupons, certificates, electronic invoicing and a custom admin panel.",
      es: "Plataforma educativa hecha desde cero: catálogo de cursos, cuentas de alumnos, pagos online, cupones, certificados, facturación electrónica y un panel de administración propio.",
    },
    decision: {
      en: "Invoice issuers already had their tax certificates, so instead of generating new ones the platform imports them.",
      es: "Los emisores ya tenían sus certificados fiscales, así que en lugar de generar nuevos la plataforma los importa.",
    },
    tags: ["React", "Vite", "Netlify Functions", "Supabase", "Mercado Pago", "ARCA"],
    url: "https://innovatrabajosocial.com.ar/",
    repo: null,
  },
  {
    type: "saas",
    name: "Cat Warehouse Manager",
    description: {
      en: "Multi-tenant inventory SaaS for retail businesses. Each business gets an isolated account with products, warehouses and stock movements.",
      es: "SaaS de gestión de stock multi-tenant para comercios. Cada negocio tiene su cuenta aislada con productos, depósitos y movimientos.",
    },
    decision: {
      en: "Stock is never stored as a number: it's calculated from an append-only movement history, so it can always be audited.",
      es: "El stock nunca se guarda como un número: se calcula a partir de un historial de movimientos que no se modifica, así siempre se puede auditar.",
    },
    tags: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL"],
    status: { en: "in development", es: "en desarrollo" },
    url: null,
    repo: null,
  },
  {
    type: "gamedev",
    name: "Felix Starship",
    description: {
      en: "A playable space shooter made with LÖVE2D in Lua, published on Itch.io.",
      es: "Un shooter espacial jugable hecho con LÖVE2D en Lua, publicado en Itch.io.",
    },
    decision: {
      en: "Want a quick taste? There's a mini version hidden in this site.",
      es: "¿Querés probarlo rápido? Hay una versión mini escondida en este sitio.",
    },
    tags: ["LÖVE2D", "Lua", "Itch.io"],
    url: "https://felixdoura.itch.io/felix-starship-portfolio-game",
    repo: null,
  },
];
