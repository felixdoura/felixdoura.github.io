// Full CV, one object per language. The /#cv page renders this, and the
// downloadable PDFs in public/cv/ are printed from that page, so this file
// is the single source for the CV.
//
// projects: [name, headline metric, one-line description]

const contact = [
  "Buenos Aires, Argentina",
  "felixdoura@gmail.com",
  "linkedin.com/in/felixdoura",
  "github.com/felixdoura",
  "felixdoura.github.io",
];

export const cv = {
  es: {
    title: "Gestión de Proyectos Digitales | Líder Técnico | Desarrollador de Software",
    contact,
    headings: {
      summary: "Perfil profesional",
      projects: "Proyectos de gran escala",
      skills: "Habilidades",
      experience: "Experiencia profesional",
      other: "Otras experiencias",
      education: "Educación",
      certifications: "Certificaciones",
      languages: "Idiomas",
    },
    summary:
      "Líder de proyectos digitales con perfil técnico. Durante más de dos años dirigí la gestión de las plataformas de atención ciudadana del Gobierno de la Ciudad de Buenos Aires (BA Colaborativa, filas virtuales y turnos, inscripciones), con más de 6.500.000 solicitudes, 950.000 usuarios y 4.850.000 personas atendidas en 90 sedes. Coordiné equipos técnicos, proveedores de desarrollo y áreas de gobierno, definí prioridades y hojas de ruta, y controlé horas, plazos y calidad de cada entrega. Además desarrollo productos web de punta a punta, lo que me permite hablar el idioma de los equipos de ingeniería.",
    projects: [
      ["BA Colaborativa", "+6.500.000 solicitudes | +600 prestaciones activas", "Solicitudes, reclamos y mesas de ayuda de la Ciudad. Gestión de la hoja de ruta, versiones y demanda de las áreas."],
      ["Fila Cero y sistemas de turnos", "+4.850.000 personas atendidas | 90 sedes", "Filas virtuales y turnos en hospitales, centros de salud y sedes comunales."],
      ["Plataforma de inscripciones", "70.000 programas de inscripción", "Inscripción online a colonias, escuelas deportivas y espacios de la Ciudad."],
      ["Ventanilla Única de Educación", "Soporte de conectividad para unas 850 escuelas", "Mesas de ayuda del Ministerio de Educación integradas en BA Colaborativa."],
      ["Visión BA", "Integración de canales de atención", "Orquestador de APIs que alimenta canales conversacionales como BOTI y BAX."],
      ["Control de proveedores con IA", "+15.000 horas de desarrollo clasificadas", "Pipeline en Python que clasifica las horas de los proveedores por proyecto."],
    ],
    skills: [
      ["Gestión de proyectos y producto", "Roadmaps, priorización de backlog, Scrum, Jira, proveedores y stakeholders, control de horas y presupuesto, estimación, riesgos"],
      ["Frontend", "HTML5, CSS3, JavaScript, TypeScript, React, Vite, diseño responsive"],
      ["Backend", "Node.js, Express, Python, APIs REST, serverless, autenticación, Mercado Pago, facturación electrónica ARCA"],
      ["Bases de datos", "SQL, PostgreSQL, MySQL, MongoDB, Prisma, Supabase, modelado de datos"],
      ["DevOps y calidad", "Git, GitHub Actions, CI/CD, Netlify, entornos de desarrollo, QA, homologación y producción"],
      ["IA y automatización", "Integración de IA, productividad con IA, automatización de procesos"],
      ["Otros", "Unity, C#, WordPress, Elementor"],
    ],
    experience: [
      {
        role: "Subgerente Operativo de Gestión y Soporte de Proyectos Digitales",
        org: "Secretaría de Innovación y Transformación Digital, Gobierno de la Ciudad de Buenos Aires",
        dates: "May 2026 – Dic 2026",
        bullets: [
          "Gestioné el portafolio de proyectos digitales de la Secretaría: planificación, seguimiento de entregas y soporte a equipos de desarrollo y proveedores.",
          "Controlé el consumo de horas, los plazos y los requerimientos técnicos de proyectos con impacto directo en el plan de gobierno.",
        ],
      },
      {
        role: "Jefe de Gabinete",
        org: "Secretaría de Innovación y Transformación Digital, Gobierno de la Ciudad de Buenos Aires",
        dates: "Ago 2024 – May 2026",
        bullets: [
          "Lideré las hojas de ruta de transformación digital de las plataformas de atención ciudadana y aseguré la entrega en tiempo y forma de cada versión.",
          "Coordiné equipos técnicos, proveedores y áreas de gobierno, alineando prioridades con los objetivos de la conducción.",
          "Asesoré a la dirección ejecutiva con criterio técnico, traduciendo problemas complejos en decisiones concretas.",
        ],
      },
      {
        role: "Desarrollador Full Stack y Líder Técnico",
        org: "Freelance – Remoto",
        dates: "Nov 2022 – Presente",
        bullets: [
          "Diseño y entrego productos web de punta a punta: relevamiento, presupuesto, arquitectura, desarrollo, despliegue y soporte.",
          "Lideré la versión 2.0 de una plataforma educativa con pagos, autenticación, cupones y facturación electrónica ARCA, y diseñé un SaaS multi-tenant de gestión de stock (React, TypeScript, Express, PostgreSQL).",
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
          "Lideré al equipo comercial: más de 2.000 programas vendidos y un crecimiento de ventas de cerca del 15% entre 2017 y 2020.",
        ],
      },
    ],
    other: [
      {
        role: "Fundador y Gerente General",
        org: "Emprendimiento gastronómico – Buenos Aires",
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
    languages: "Español: Nativo  |  Inglés: Profesional",
  },

  en: {
    title: "Digital Project Manager | Tech Lead | Software Developer",
    contact,
    headings: {
      summary: "Professional summary",
      projects: "Large-scale projects",
      skills: "Skills",
      experience: "Professional experience",
      other: "Other experience",
      education: "Education",
      certifications: "Certifications",
      languages: "Languages",
    },
    summary:
      "Digital project leader with a technical background. For over two years I led the management of the citizen service platforms of the Government of the City of Buenos Aires (BA Colaborativa, virtual queues and appointments, enrollments), handling 6,500,000+ requests, 950,000 users and 4,850,000 people served across 90 sites. I coordinated technical teams, development vendors and government areas, set priorities and roadmaps, and controlled hours, deadlines and quality on every release. I also build end-to-end web products, so I speak the language of engineering teams.",
    projects: [
      ["BA Colaborativa", "6,500,000+ requests | 600+ active services", "The City's requests, complaints and help desks platform. Managed roadmap, releases and demand from government areas."],
      ["Fila Cero & appointment systems", "4,850,000+ people served | 90 sites", "Virtual queues and appointments across hospitals, health centers and district offices."],
      ["Enrollment platform", "70,000 enrollment programs", "Online enrollment for City summer camps, sports schools and venues."],
      ["Education Single Help Desk", "Connectivity support for about 850 schools", "Ministry of Education help desks integrated into BA Colaborativa."],
      ["Visión BA", "Service channel integration", "API orchestrator that powers conversational channels such as BOTI and BAX."],
      ["AI-based vendor control", "15,000+ development hours classified", "Python pipeline that classifies vendor hours by project."],
    ],
    skills: [
      ["Project & Product Management", "Roadmaps, backlog prioritization, Scrum, Jira, vendor and stakeholder management, hours and budget control, effort estimation, risk management"],
      ["Frontend", "HTML5, CSS3, JavaScript, TypeScript, React, Vite, responsive design"],
      ["Backend", "Node.js, Express, Python, REST APIs, serverless, authentication, Mercado Pago, ARCA e-invoicing"],
      ["Databases", "SQL, PostgreSQL, MySQL, MongoDB, Prisma, Supabase, data modeling"],
      ["DevOps & Quality", "Git, GitHub Actions, CI/CD, Netlify, development, QA, UAT and production environments"],
      ["AI & Automation", "AI integration, AI-driven productivity, process automation"],
      ["Other", "Unity, C#, WordPress, Elementor"],
    ],
    experience: [
      {
        role: "Deputy Operations Manager, Digital Project Management & Support",
        org: "Secretariat of Innovation and Digital Transformation, Government of the City of Buenos Aires",
        dates: "May 2026 – Dec 2026",
        bullets: [
          "Managed the Secretariat's digital project portfolio: planning, delivery tracking and operational support for development teams and vendors.",
          "Controlled development hours, deadlines and technical requirements on projects with direct impact on the government plan.",
        ],
      },
      {
        role: "Chief of Staff",
        org: "Secretariat of Innovation and Digital Transformation, Government of the City of Buenos Aires",
        dates: "Aug 2024 – May 2026",
        bullets: [
          "Led the digital transformation roadmaps of the citizen service platforms and ensured on-time delivery of every release.",
          "Coordinated technical teams, vendors and government areas, aligning priorities with senior leadership objectives.",
          "Advised executive leadership with technical insight, translating complex problems into concrete, actionable decisions.",
        ],
      },
      {
        role: "Full Stack Developer & Technical Lead",
        org: "Freelance – Remote",
        dates: "Nov 2022 – Present",
        bullets: [
          "Design and deliver end-to-end web products: discovery, estimates, architecture, development, deployment and support.",
          "Led version 2.0 of an e-learning platform with payments, authentication, coupons and ARCA electronic invoicing, and designed a multi-tenant inventory SaaS (React, TypeScript, Express, PostgreSQL).",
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
        org: "Food & beverage business – Buenos Aires",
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
    languages: "Spanish: Native  |  English: Professional",
  },
};
