// Any text field can be a plain string (same in every language)
// or an object with one entry per language: { en: "...", es: "..." }.

export const personal = {
  firstName: "Felix",
  lastName: "Doura",
  handle: "felixdoura",
  tagline: {
    en: "Software Developer | Tech Lead | C.P.O.",
    es: "Desarrollador de Software | Líder Técnico | C.P.O.",
  },
  taglineSub: {
    en: "Software engineering solutions, from architecture to production.",
    es: "Soluciones de ingeniería informática, de la arquitectura a producción.",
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
  whatsapp: "5491132082425",
  portfolio: "https://felixdoura.github.io",
  roles: [
    "Tech Lead",
    "Full Stack Developer",
    "Project Manager / Product Owner",
    { en: "Game Developer", es: "Desarrollador de Videojuegos" },
  ],
};

// Headline numbers for the Impact section (platforms managed at the
// Government of the City of Buenos Aires).
export const impactStats = [
  { value: { en: "6.5M+", es: "6,5M+" }, label: { en: "requests handled", es: "solicitudes gestionadas" } },
  { value: { en: "4.85M+", es: "4,85M+" }, label: { en: "people served in queues", es: "personas atendidas en filas" } },
  { value: "950K", label: { en: "users", es: "usuarios" } },
  { value: "600+", label: { en: "active services", es: "prestaciones activas" } },
  { value: "90+", label: { en: "service sites", es: "sedes de atención" } },
];

// "How I work": short principles, each backed by something real.
export const principles = [
  {
    title: { en: "Design before code", es: "Diseñar antes de programar" },
    text: {
      en: "I put the emphasis on architecture: diagrams, data models and thinking through how the app should be built before writing the first line of code.",
      es: "Hago hincapié en la arquitectura: diagramas, modelos de datos y pensar cómo construir la aplicación antes de escribir la primera línea de código.",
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
    title: { en: "One environment per stage", es: "Un entorno para cada etapa" },
    text: {
      en: "I work with separate environments: development, QA testing, user acceptance with the client and, last, production. Nothing reaches users without going through each one.",
      es: "Trabajo con entornos separados: desarrollo, pruebas de QA, homologación con el cliente y, por último, producción. Nada llega a los usuarios sin pasar por cada uno.",
    },
  },
  {
    title: { en: "Order makes problems visible", es: "El orden hace visibles los problemas" },
    text: {
      en: "A well-organized codebase makes pain points easy to spot. When something fails, a bug is found and fixed much faster.",
      es: "Un desarrollo ordenado permite encontrar rápido los puntos de dolor. Cuando algo falla, un bug se encuentra y se resuelve mucho más fácil.",
    },
  },
];

export const skills = [
  {
    name: "Frontend",
    items: ["JavaScript", "TypeScript", "React", "Vite", "Zustand", "Zod", "HTML / CSS"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Express", "Python", "Flask", "REST APIs", "JWT", "Serverless"],
  },
  {
    name: { en: "Data", es: "Datos" },
    items: ["PostgreSQL", "MySQL", "Oracle", "MongoDB", "Prisma", "Supabase", "DBeaver"],
  },
  {
    name: { en: "Integrations & DevOps", es: "Integraciones y DevOps" },
    items: ["Mercado Pago", "ARCA", "MuleSoft", "Resend", "GitHub Actions", "Netlify", "Railway", "CI/CD"],
  },
  {
    name: { en: "Product & delivery", es: "Producto y gestión" },
    items: ["Scrum", "Jira", "Roadmaps", "Backlog", { en: "Estimation", es: "Estimación" }, "QA", "UML", "draw.io"],
  },
  {
    name: { en: "AI", es: "IA" },
    items: ["Claude", "GitHub Copilot", { en: "Process automation", es: "Automatización de procesos" }],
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
    org: "Freelance",
  },
  {
    period: "2024 — 2026",
    role: { en: "Chief of Staff → Deputy Operations Manager", es: "Jefe de Gabinete → Subgerente Operativo" },
    org: { en: "Government of the City of Buenos Aires", es: "Gobierno de la Ciudad de Buenos Aires" },
  },
  {
    period: "2023",
    role: "Frontend Developer",
    org: "Alarmas & Seguridad",
  },
  {
    period: "2023",
    role: "Frontend Developer",
    org: "GAOTek",
  },
  {
    period: "2020 — 2023",
    role: { en: "Founder & General Manager", es: "Fundador y Gerente General" },
    org: { en: "Food & beverage business", es: "Emprendimiento gastronómico" },
  },
  {
    period: "2017 — 2020",
    role: { en: "Sales Supervisor", es: "Supervisor de Ventas" },
    org: "Work & Fun Ltd.",
  },
];

// GitHub repos shown under "All repos". Only these names appear, in this
// order. Set to null to show every public repo.
export const repoAllowlist = [
  "space-shooter",
  "museum-card-collector",
  "BaseDeDatos1-Mascotas",
  "tp-practicaprofesional-2",
  "cs50-spaceship-finalproject",
  "pokedex-react",
  "honkycaps-dashboard",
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
    name: "Starship",
    description: {
      en: "Space shooter built as my final project for Harvard's CS50, programmed in Lua with the LÖVE2D framework.",
      es: "Shooter espacial que hice como proyecto final de CS50 de Harvard, programado en Lua con el framework LÖVE2D.",
    },
    decisionLabel: { en: "Play it", es: "Jugalo" },
    decision: {
      en: "It's published on Itch.io.",
      es: "Está publicado en Itch.io.",
    },
    cta: { en: "Open on Itch.io", es: "Abrir en Itch.io" },
    tags: ["LÖVE2D", "Lua", "Itch.io"],
    url: "https://felixdoura.itch.io/felix-starship-portfolio-game",
    repo: null,
  },
];
