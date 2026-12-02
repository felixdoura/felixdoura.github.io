// Full CV, one object per language. The /#cv page renders this, and the
// downloadable PDFs in public/cv/ are printed from that page, so this file
// is the single source for the CV.

const contact = [
  "Buenos Aires, Argentina",
  "felixdoura@gmail.com",
  "linkedin.com/in/felixdoura",
  "github.com/felixdoura",
  "felixdoura.github.io",
];

export const cv = {
  es: {
    title: "Líder Técnico | Desarrollador Full Stack | Project Manager | Product Owner",
    contact,
    headings: {
      summary: "Perfil profesional",
      skills: "Habilidades técnicas",
      experience: "Experiencia profesional",
      other: "Otras experiencias",
      education: "Educación",
      certifications: "Certificaciones",
      languages: "Idiomas",
    },
    summary:
      "Líder técnico y desarrollador full stack. En el Gobierno de la Ciudad de Buenos Aires planifiqué y monitoreé proyectos de desarrollo, coordiné equipos técnicos y stakeholders e impulsé la transformación digital de plataformas con millones de solicitudes. Como freelance diseño y entrego productos web de punta a punta: arquitectura, pagos, autenticación, facturación electrónica y puesta en producción. Experiencia en JavaScript, TypeScript, React, Node.js, Python y SQL, Scrum, integración de IA y automatización de procesos.",
    skills: [
      ["Frontend", "HTML5, CSS3, JavaScript, TypeScript, React, Vite, diseño responsive"],
      ["Backend", "Node.js, Express, Python, APIs REST, serverless, autenticación, Mercado Pago, facturación electrónica ARCA"],
      ["Bases de datos", "SQL, PostgreSQL, MySQL, MongoDB, Prisma, Supabase, modelado de datos"],
      ["DevOps y herramientas", "Git, GitHub Actions, CI/CD, Netlify, hosting y despliegue, arquitectura cloud y on-premise, QA"],
      ["Gestión de proyectos y producto", "Agile, Scrum, roadmaps, priorización de backlog, relevamiento de requerimientos, gestión de riesgos y stakeholders, control presupuestario, estimación de esfuerzo"],
      ["IA y automatización", "Integración de IA, productividad con IA, automatización de procesos"],
      ["Otros", "Unity, C#, WordPress, Elementor"],
    ],
    experience: [
      {
        role: "Desarrollador Full Stack y Líder Técnico",
        org: "Freelance / Dynova – Remoto",
        dates: "Nov 2022 – Presente",
        bullets: [
          "Diseño y entrego productos web de punta a punta: relevamiento, presupuesto, arquitectura, desarrollo, despliegue y soporte.",
          "Lideré la versión 2.0 de una plataforma educativa con pagos (Mercado Pago), autenticación con Supabase, cupones y facturación electrónica ARCA con múltiples emisores, validando cada versión en un entorno de pruebas separado.",
          "Diseñé un SaaS multi-tenant de gestión de stock (React, TypeScript, Express, Prisma, PostgreSQL) con aislamiento de datos por organización y movimientos inmutables para garantizar la trazabilidad.",
        ],
      },
      {
        role: "Subgerente Operativo",
        org: "Gobierno de la Ciudad de Buenos Aires – Buenos Aires",
        dates: "May 2026 – Dic 2026",
        bullets: [
          "Planifiqué, ejecuté y monitoreé proyectos tecnológicos, articulando equipos técnicos, áreas funcionales y stakeholders.",
          "Realicé el seguimiento técnico de proyectos de impacto directo en el plan de gobierno: consumo de horas de desarrollo, plazos de entrega y requerimientos técnicos.",
        ],
      },
      {
        role: "Jefe de Gabinete",
        org: "Gobierno de la Ciudad de Buenos Aires – Buenos Aires",
        dates: "Ago 2024 – May 2026",
        bullets: [
          "Lideré hojas de ruta de transformación digital y aseguré la entrega en tiempo y forma de programas de alto impacto: más de 6.500.000 solicitudes, 950.000 usuarios, más de 600 prestaciones activas, 70.000 programas de inscripción y más de 4.850.000 usuarios encolados en 90 sedes.",
          "Asesoré a la dirección ejecutiva con criterio técnico, traduciendo problemas complejos en decisiones concretas y accionables.",
        ],
      },
      {
        role: "Frontend Developer",
        org: "Alarmas & Seguridad – Buenos Aires",
        dates: "Jun 2023 – Ago 2023",
        bullets: ["Desarrollé y mantuve interfaces web responsive con HTML, CSS y JavaScript, integradas con servicios back-end."],
      },
      {
        role: "Frontend Developer",
        org: "GAOTek – Remoto",
        dates: "Abr 2023 – Jun 2023",
        bullets: ["Desarrollé componentes front-end y contribuí a la interfaz de producto para una empresa internacional de electrónica."],
      },
      {
        role: "Supervisor de Ventas",
        org: "Work & Fun Ltd. – Buenos Aires",
        dates: "Mar 2017 – Mar 2020",
        bullets: [
          "Lideré al equipo comercial hacia sus objetivos, superando los 2.000 programas vendidos, e impulsé iniciativas que generaron un crecimiento de ventas de alrededor del 15% entre 2017 y 2020.",
        ],
      },
    ],
    other: [
      {
        role: "Fundador y Gerente General",
        org: "Emprendimiento gastronómico propio – Buenos Aires",
        dates: "Oct 2020 – Mar 2023",
        text: "Fundé y gestioné un local gastronómico: operación diaria, compras y proveedores, control de stock y costos, atención al cliente y coordinación del equipo.",
      },
      {
        role: "Supervisor de Servicios",
        org: "Universidad Nacional de San Martín (UNSAM) – San Martín, Buenos Aires",
        dates: "Oct 2016 – Mar 2017",
        text: "Administré las cuentas del Instituto Colomb y coordiné seminarios y simposios científicos sobre tecnología satelital con disertantes de distintos países.",
      },
      {
        role: "Operador de Parque de Diversiones",
        org: "Busch Gardens – Tampa, Florida, EE. UU.",
        dates: "Dic 2015 – Mar 2016",
        text: "Inspección de atracciones, operación de paneles de control, protocolos de seguridad y atención a visitantes en un equipo multicultural, trabajando en inglés.",
      },
    ],
    education: [
      { title: "Ingeniería Informática", org: "Universidad de Belgrano", dates: "En curso – graduación estimada 2028" },
      { title: "CS50x: Introduction to Computer Science", org: "Harvard University", dates: "2023" },
    ],
    certifications: [
      "Desarrollador Web Full Stack – Digital House",
      "Desarrollo y Diseño de Videojuegos – Image Campus",
      "Políticas Públicas y Gestión de Proyectos – Universidad Siglo 21",
      "Productividad con IA – EducaciónIT",
    ],
    languages: "Español: Nativo · Inglés: Profesional",
  },

  en: {
    title: "Tech Lead | Full Stack Developer | Project Manager | Product Owner",
    contact,
    headings: {
      summary: "Professional summary",
      skills: "Technical skills",
      experience: "Professional experience",
      other: "Other experience",
      education: "Education",
      certifications: "Certifications",
      languages: "Languages",
    },
    summary:
      "Tech Lead and Full Stack Developer. At the Government of the City of Buenos Aires I planned and monitored software development projects, coordinated technical teams and stakeholders, and drove the digital transformation of platforms handling millions of requests. As a freelancer I design and deliver end-to-end web products: architecture, payments, authentication, electronic invoicing and production deployment. Hands-on with JavaScript, TypeScript, React, Node.js, Python and SQL, Scrum, AI integration and process automation.",
    skills: [
      ["Frontend", "HTML5, CSS3, JavaScript, TypeScript, React, Vite, responsive design"],
      ["Backend", "Node.js, Express, Python, REST APIs, serverless, authentication, Mercado Pago, ARCA e-invoicing"],
      ["Databases", "SQL, PostgreSQL, MySQL, MongoDB, Prisma, Supabase, data modeling"],
      ["DevOps & Tools", "Git, GitHub Actions, CI/CD, Netlify, hosting and deployment, cloud and on-premise architecture, QA"],
      ["Project & Product Management", "Agile, Scrum, roadmaps, backlog prioritization, requirements gathering, risk and stakeholder management, budget control, effort estimation"],
      ["AI & Automation", "AI integration, AI-driven productivity, process automation"],
      ["Other", "Unity, C#, WordPress, Elementor"],
    ],
    experience: [
      {
        role: "Full Stack Developer & Technical Lead",
        org: "Freelance / Dynova – Remote",
        dates: "Nov 2022 – Present",
        bullets: [
          "Design and deliver end-to-end web products: discovery, estimates, architecture, development, deployment and support.",
          "Led version 2.0 of an e-learning platform with payments (Mercado Pago), Supabase authentication, coupons and multi-issuer electronic invoicing (ARCA), validating every release in a separate staging environment.",
          "Designed a multi-tenant inventory SaaS (React, TypeScript, Express, Prisma, PostgreSQL) with per-organization data isolation and append-only stock movements for full traceability.",
        ],
      },
      {
        role: "Deputy Operations Manager",
        org: "Government of the City of Buenos Aires – Buenos Aires",
        dates: "May 2026 – Dec 2026",
        bullets: [
          "Planned, executed and monitored technology projects, coordinating technical teams, functional areas and stakeholders.",
          "Oversaw technical follow-up on projects with direct impact on the government plan: development hours, delivery deadlines and technical requirements.",
        ],
      },
      {
        role: "Chief of Staff",
        org: "Government of the City of Buenos Aires – Buenos Aires",
        dates: "Aug 2024 – May 2026",
        bullets: [
          "Led digital transformation roadmaps and ensured on-time delivery of high-impact programs: 6,500,000+ requests, 950,000 users, 600+ active services, 70,000 enrollment programs and 4,850,000+ users queued across 90 sites.",
          "Advised executive leadership with technical insight, translating complex problems into concrete, actionable decisions.",
        ],
      },
      {
        role: "Frontend Developer",
        org: "Alarmas & Seguridad – Buenos Aires",
        dates: "Jun 2023 – Aug 2023",
        bullets: ["Built and maintained responsive web interfaces with HTML, CSS and JavaScript, integrated with back-end services."],
      },
      {
        role: "Frontend Developer",
        org: "GAOTek – Remote",
        dates: "Apr 2023 – Jun 2023",
        bullets: ["Developed front-end components and contributed to the product UI for an international electronics company."],
      },
      {
        role: "Sales Supervisor",
        org: "Work & Fun Ltd. – Buenos Aires",
        dates: "Mar 2017 – Mar 2020",
        bullets: [
          "Led the sales team toward its targets, exceeding 2,000 programs sold, and drove initiatives that delivered roughly 15% sales growth from 2017 to 2020.",
        ],
      },
    ],
    other: [
      {
        role: "Founder & General Manager",
        org: "Own food & beverage business – Buenos Aires",
        dates: "Oct 2020 – Mar 2023",
        text: "Founded and ran a food & beverage business: daily operations, purchasing and suppliers, inventory and cost control, customer service and team coordination.",
      },
      {
        role: "Services Supervisor",
        org: "Universidad Nacional de San Martín (UNSAM) – San Martín, Buenos Aires",
        dates: "Oct 2016 – Mar 2017",
        text: "Managed the accounts of the Instituto Colomb and coordinated scientific seminars and symposia on satellite technology with speakers from around the world.",
      },
      {
        role: "Ride Operator",
        org: "Busch Gardens – Tampa, FL, USA",
        dates: "Dec 2015 – Mar 2016",
        text: "Ride inspections, control panel operation, safety protocols and guest relations in a multicultural, English-speaking team.",
      },
    ],
    education: [
      { title: "Bachelor's Degree in Software Engineering", org: "Universidad de Belgrano", dates: "In progress – expected graduation 2028" },
      { title: "CS50x: Introduction to Computer Science", org: "Harvard University", dates: "2023" },
    ],
    certifications: [
      "Full Stack Web Developer – Digital House",
      "Video Game Development and Design – Image Campus",
      "Public Policy and Project Management – Universidad Siglo 21",
      "AI Productivity – EducaciónIT",
    ],
    languages: "Spanish: Native · English: Professional",
  },
};
