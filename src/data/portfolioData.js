import {
  FaAws, FaJava, FaReact, FaNodeJs, FaGithub, FaLinkedin,
  FaEnvelope, FaExternalLinkAlt, FaServer, FaCode, FaCloud,
  FaGoogle, FaGraduationCap, FaCertificate, FaNetworkWired, FaWindows,
  FaDatabase, FaLock, FaMapMarkerAlt, FaBriefcase, FaCheckDouble,
  FaHeadset, FaComments, FaRobot, FaShieldAlt, FaBrain, FaAward, FaLinux
} from 'react-icons/fa';
import {
  SiPostgresql, SiSpringboot, SiTypescript, SiJavascript,
  SiTailwindcss, SiDocker, SiNginx, SiGooglecloud, SiCisco
} from 'react-icons/si';

export const personalInfo = {
  name: "Nicolás Jesús Regueira González",
  shortName: "Nicolás Regueira",
  initials: "NR",
  role: "Desarrollador Full Stack | Cloud AWS & Amazon Connect | Infraestructura TI",
  tagline: "Infraestructura · Operaciones · Cloud AWS · Full Stack",
  subtitle: "Java 21 & Spring Boot 3 · React & TypeScript · AWS Cloud Practitioner & Amazon Connect",
  location: "Santiago, Chile",
  email: "regueira2010@gmail.com",
  linkedin: "https://www.linkedin.com/in/nregueira",
  github: "https://github.com/regueira2010",
  credly: "https://www.credly.com/users/nicolas-j-regueira-g/badges/credly",
  skillBuilder: "https://skillsprofile.skillbuilder.aws/user/nregueira/certification-badges",
  bio: "Puente real entre Soporte TI e Infraestructura, Operaciones y Atención al Cliente, Cloud AWS (incluyendo Amazon Connect y arquitectura Serverless/OAC a costo $0) y Desarrollo Full Stack con Java 21, Spring Boot 3, React y TypeScript.",
  story: [
    "Durante más de 10 años construí mi base profesional en Soporte TI, Infraestructura y Operaciones/Atención al Cliente: administración de servidores Windows y Linux, redes corporativas, gestión de incidentes y contacto directo con usuarios finales para asegurar la continuidad operativa.",
    "Evolucioné hacia la nube AWS obteniendo la certificación AWS Certified Cloud Practitioner (Ene 2026) y la especialización completa de 5 badges AWS Knowledge en Amazon Connect (Nov–Dic 2026), implementando soluciones omnicanal con Amazon Lex V2 y arquitecturas Serverless/OAC (S3 privado + CloudFront) a costo $0.",
    "En paralelo consolidé mi perfil como Desarrollador Full Stack con Java 21, Spring Boot 3 (Globant Talento Ready), React, TypeScript, PostgreSQL, Arquitectura Hexagonal y TDD, uniendo la operación del negocio, la infraestructura cloud y la ingeniería de software."
  ]
};

export const aboutTechBadges = [
  'Java 21', 'Spring Boot 3', 'React 19', 'TypeScript',
  'Amazon Connect', 'Amazon Lex V2', 'AWS Cloud (OAC)', 'PostgreSQL',
  'TDD (JUnit 5)', 'Docker', 'Hexagonal Arch', 'Linux & Redes'
];

export const journeyPillars = [
  {
    icon: FaServer,
    title: "Soporte TI & Operaciones",
    subtitle: "+10 años experiencia",
    description: "Infraestructura Windows/Linux, redes corporativas, continuidad operativa y atención al cliente orientada a resolución efectiva."
  },
  {
    icon: FaCloud,
    title: "Cloud AWS & Amazon Connect",
    subtitle: "Certified + 5 Badges Connect",
    description: "AWS Cloud Practitioner, Amazon Connect + Lex V2, Contact Flows, CloudWatch y arquitectura Serverless/OAC a costo $0."
  },
  {
    icon: FaCode,
    title: "Desarrollo Full Stack",
    subtitle: "Java 21 & React / TS",
    description: "Spring Boot 3, Arquitectura Hexagonal, React 19, TypeScript, PostgreSQL, TDD (JUnit 5) y Docker."
  }
];

export const skillCategories = [
  {
    title: "Desarrollo Full Stack",
    subtitle: "Java 21 · Spring Boot 3 · React 19 · TypeScript",
    icon: FaCode,
    color: "text-green-400",
    skills: [
      { name: "Java 21", icon: FaJava, level: "Avanzado" },
      { name: "Spring Boot 3", icon: SiSpringboot, level: "Avanzado" },
      { name: "React 19", icon: FaReact, level: "Avanzado" },
      { name: "TypeScript", icon: SiTypescript, level: "Avanzado" },
      { name: "JavaScript ES6+", icon: SiJavascript, level: "Avanzado" },
      { name: "PostgreSQL", icon: SiPostgresql, level: "Avanzado" },
      { name: "TDD / JUnit 5", icon: FaCheckDouble, level: "Avanzado" },
      { name: "Node.js & Express", icon: FaNodeJs, level: "Intermedio" },
      { name: "Arquitectura Hexagonal", icon: FaServer, level: "Avanzado" },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: "Avanzado" }
    ]
  },
  {
    title: "Cloud AWS, Connect & DevOps",
    subtitle: "Amazon Connect · Lex V2 · Serverless/OAC · Docker",
    icon: FaCloud,
    color: "text-aws",
    skills: [
      { name: "AWS Cloud Practitioner", icon: FaAws, level: "Certificado" },
      { name: "Amazon Connect & Flows", icon: FaHeadset, level: "Especialista" },
      { name: "Amazon Lex V2 (NLU)", icon: FaRobot, level: "Práctica" },
      { name: "S3 + CloudFront (OAC $0)", icon: FaCloud, level: "Práctica" },
      { name: "CloudWatch Logs & Metrics", icon: FaDatabase, level: "Práctica" },
      { name: "Google Cloud Core Infra", icon: SiGooglecloud, level: "Certificado" },
      { name: "Docker & Nginx", icon: SiDocker, level: "Práctica" },
      { name: "VPC, IAM & Security", icon: FaLock, level: "Práctica" }
    ]
  },
  {
    title: "Infraestructura TI & Operaciones",
    subtitle: "Soporte TI · Redes · Linux · Atención al Cliente",
    icon: FaServer,
    color: "text-blue-400",
    skills: [
      { name: "Soporte TI Corporativo", icon: FaServer, level: "Experto" },
      { name: "Operaciones & Atención Cliente", icon: FaComments, level: "Experto" },
      { name: "Servidores Windows", icon: FaWindows, level: "Experto" },
      { name: "Linux Essentials (Cisco)", icon: FaLinux, level: "Certificado" },
      { name: "Redes LAN / WAN / TCP-IP", icon: FaNetworkWired, level: "Avanzado" },
      { name: "Active Directory & GPOs", icon: FaWindows, level: "Avanzado" },
      { name: "Network Support & Security", icon: SiCisco, level: "Certificado" },
      { name: "Backup & Disaster Recovery", icon: FaDatabase, level: "Avanzado" }
    ]
  }
];

export const experiences = [
  {
    title: "Cloud AWS, Amazon Connect & Full Stack Developer",
    period: "2023 - Actualidad",
    icon: FaCode,
    color: "text-green-400",
    responsibilities: [
      "Implementación de soluciones omnicanal en AWS con Amazon Connect, Amazon Lex V2 (NLU es_419), Contact Flows, CCP y CloudWatch Logs.",
      "Diseño y despliegue de arquitecturas Serverless/OAC a costo $0 (Amazon S3 privado + CloudFront) con pipelines CI/CD automatizados en GitHub Actions.",
      "Desarrollo de arquitecturas backend resilientes con Java 21 y Spring Boot 3 aplicando Arquitectura Hexagonal, Bucket4j, Caffeine, PostgreSQL y TDD (JUnit 5).",
      "Construcción de SPAs reactivas con React 19, TypeScript y Zustand, egresado del programa intensivo Globant Talento Ready."
    ]
  },
  {
    title: "Técnico en Soporte TI, Infraestructura & Operaciones",
    period: "2020 - Actualidad",
    icon: FaServer,
    color: "text-blue-400",
    responsibilities: [
      "Soporte integral TI y atención directa a clientes internos/externos para garantizar continuidad operativa y tiempos de respuesta.",
      "Administración de plataformas Windows/Linux, hardware corporativo y estaciones de trabajo críticas.",
      "Configuración de redes LAN/WAN, direccionamiento IP, switching y administración de Active Directory.",
      "Implementación de directivas de seguridad, respaldos redundantes y planes de recuperación ante fallas."
    ]
  },
  {
    title: "Desarrollador Web & Consultor TI Freelance",
    period: "2010 - Actualidad",
    icon: FaCloud,
    color: "text-aws",
    responsibilities: [
      "Construcción y entrega de aplicaciones web personalizadas con React, Node.js y Firebase para clientes independientes.",
      "Gestión de despliegues, configuración de servidores web, certificados SSL y optimización de rendimiento.",
      "Levantamiento de requerimientos y atención al cliente para traducir necesidades operativas en soluciones tecnológicas estables."
    ]
  },
  {
    title: "Jefe de Sistemas",
    period: "2015 - 2020",
    icon: FaBriefcase,
    color: "text-purple-400",
    responsibilities: [
      "Liderazgo integral del departamento de tecnología, servidores institucionales y bases de datos.",
      "Supervisión y capacitación técnica de personal operativo y gestión de compras tecnológicas.",
      "Planificación y puesta en marcha de cableado estructurado, redes y normativas internas de seguridad informática."
    ]
  }
];

export const featuredProjects = [
  {
    title: "Conecta Company — Chat Omnicanal con Amazon Connect y Lex V2",
    subtitle: "Contact Center Cloud Omnicanal con Bot NLU (es_419) y Observabilidad",
    date: "Diciembre 2026",
    description: "Solución de atención omnicanal implementada sobre Amazon Connect y Amazon Lex V2. Integra un sitio web estático alojado en Amazon S3 (us-east-1) con el Communication Widget de Connect, bot conversacional calibrado en español latinoamericano y enrutamiento inteligente hacia agentes en el Contact Control Panel (CCP).",
    type: "Cloud Contact Center / AWS",
    techStack: [
      "Amazon Connect",
      "Amazon Lex V2",
      "Amazon S3",
      "CloudWatch Logs",
      "Contact Flows",
      "NLU (es_419)",
      "CCP",
      "Analytics"
    ],
    features: [
      "Sitio estático en Amazon S3 (us-east-1) integrado con el Communication Widget de Amazon Connect",
      "Bot conversacional en Amazon Lex V2 (es_419) con 10 intenciones personalizadas (6 rutas principales y 4 de submenús) + FallbackIntent, umbral de confianza 0.90 y alias live",
      "Contact Flow completo: fijación de idioma (System.Language = es-419), submenús de segundo nivel, control de reintentos (Loop = 2), Chat timeout de 60s y enrutamiento a BasicQueue / CCP",
      "Depuración en vivo mediante CloudWatch Logs (Set logging behavior / eventos GetUserInput) y validación en Historical Metrics y Contact Search"
    ],
    links: [],
    // Para agregar capturas estáticas o enlaces permanentes en el futuro:
    // image: "/images/conecta-company-architecture.png",
    // links: [{ label: "Ver Arquitectura", url: "/docs/conecta-company", icon: FaExternalLinkAlt }],
    architectureNote: "Arquitectura documentada sobre laboratorio real en AWS (us-east-1). Se omiten URLs temporales de laboratorio S3 para evitar enlaces rotos en producción.",
    logo: FaHeadset,
    logoColor: "text-aws"
  },
  {
    title: "AWS Cloud Catalog Ecosystem",
    subtitle: "Ecosistema Full Stack: Java 21 Spring Boot + React 19 Client",
    description: "Ecosistema cloud desacoplado compuesto por un backend de alto rendimiento en Java 21 / Spring Boot 3 desplegado en Render con Swagger UI, y un cliente frontend moderno en React 19 con Tailwind CSS v4. Implementa Arquitectura Hexagonal, control de tráfico con Bucket4j (Rate Limiting), caché L1 con Caffeine, validación condicional ETag (HTTP 304), búsqueda debounced en tiempo real, persistencia local y soporte Docker.",
    type: "Full Stack Cloud / Decoupled",
    techStack: ["Java 21", "Spring Boot 3", "React 19", "AWS", "Tailwind CSS v4", "PostgreSQL 16", "Docker", "Render", "ETag / 304", "OpenAPI"],
    features: [
      "Backend en Spring Boot 3 con Arquitectura Hexagonal y rate-limiting (Bucket4j)",
      "Frontend cliente interactivo en React 19 con búsqueda debounced en tiempo real",
      "Validación condicional de caché ETag (HTTP 304) y persistencia en cliente",
      "Documentación OpenAPI interactiva con Swagger UI y despliegue activo en Render",
      "Despliegue continuo con GitHub Actions y contenedores Docker"
    ],
    links: [
      { label: "GitHub Backend", url: "https://github.com/regueira2010/AWS-API-JAVA", icon: FaGithub },
      { label: "GitHub Frontend", url: "https://github.com/regueira2010/aws-services-client", icon: FaGithub },
      { label: "Swagger UI / API", url: "https://aws-services-api.onrender.com/swagger-ui/index.html", icon: FaExternalLinkAlt }
    ],
    logo: FaCloud,
    logoColor: "text-aws"
  },
  {
    title: "TaskPoints",
    subtitle: "Tablero de priorización Eisenhower & Gamificación RPG",
    description: "Herramienta de productividad estratégica que opera de forma 100% autónoma en el navegador. Implementa sincronización bidireccional de datos en tiempo real entre múltiples pestañas mediante la API nativa BroadcastChannel. Gestión de estado reactivo y ultraliviano con Zustand, empaquetado en contenedor Docker con servidor web Nginx.",
    type: "Frontend SPA / Autonomous",
    techStack: ["React 19", "Zustand", "Vite", "BroadcastChannel API", "Docker", "Nginx", "Bootstrap 5"],
    features: [
      "Sincronización multi-pestaña en tiempo real con BroadcastChannel API",
      "Gestión de estado global reactivo sin sobrecargas mediante Zustand",
      "Flujo de trabajo basado en la Matriz de Eisenhower y mecánicas RPG",
      "Arquitectura offline-first empaquetada en contenedor Docker con Nginx"
    ],
    links: [
      { label: "GitHub Repo", url: "https://github.com/regueira2010/taskpoints", icon: FaGithub }
    ],
    logo: FaReact,
    logoColor: "text-cyan-400"
  },
  {
    title: "Campus Virtual API & Frontend",
    subtitle: "Plataforma Educativa (Globant Talento Ready)",
    description: "Proyecto integral desarrollado a lo largo de las 24 sesiones del programa intensivo Globant Talento Ready. Cuenta con arquitectura limpia, inyección de dependencias en Spring Boot y cobertura exhaustiva de pruebas unitarias y de integración bajo TDD con JUnit 5, consumido por un frontend interactivo en React y TypeScript.",
    type: "Fullstack Decoupled",
    techStack: ["Java", "Spring Boot", "TypeScript", "React", "TDD / JUnit 5", "Spring Data JPA", "Maven"],
    features: [
      "Backend construido bajo desarrollo guiado por pruebas (TDD con JUnit 5)",
      "Arquitectura limpia desacoplada e inyección de dependencias",
      "Modelado relacional de entidades con Spring Data JPA y PostgreSQL",
      "Frontend interactivo con tipado estricto en React + TypeScript"
    ],
    links: [
      { label: "GitHub Backend", url: "https://github.com/regueira2010/campus-virtual-api", icon: FaGithub },
      { label: "GitHub Frontend", url: "https://github.com/regueira2010/campus-virtual-frontend", icon: FaGithub }
    ],
    logo: FaJava,
    logoColor: "text-red-400"
  },
  {
    title: "SoundWave API",
    subtitle: "API REST de Gestión Musical & Catálogo",
    description: "API backend modular diseñada para la gestión, catalogación y búsqueda de artistas, pistas y álbumes musicales. Implementa un modelo relacional en PostgreSQL mediante Sequelize ORM, sincronización automática de esquema y despliegue monitoreado en producción.",
    type: "Backend / REST API",
    techStack: ["Node.js", "Express", "PostgreSQL", "Sequelize ORM", "REST API", "Render"],
    features: [
      "Operaciones CRUD completas para gestión de catálogo musical",
      "Modelo de base de datos relacional y asociaciones con Sequelize",
      "Sincronización automatizada de base de datos y validaciones",
      "Desplegado y disponible en entorno de producción"
    ],
    links: [
      { label: "GitHub Repo", url: "https://github.com/regueira2010/proyect-SoundWave", icon: FaGithub },
      { label: "Demo Online", url: "https://proyect-soundwave.onrender.com/", icon: FaExternalLinkAlt }
    ],
    logo: FaNodeJs,
    logoColor: "text-green-400"
  },
  {
    title: "Route Cost Engine",
    subtitle: "Motor de Cálculo de Costos de Desplazamiento & Viáticos",
    description: "Módulo backend para el cálculo automatizado de costos operativos de transporte y viáticos basados en consumo de combustible, desgaste vehicular y distancia métrica real calculada a través de API geoespacial.",
    type: "Backend Module / Maps API",
    techStack: ["Node.js", "Express", "REST API", "Maps API", "Algoritmos"],
    features: [
      "Cálculo volumétrico de consumo y desgaste de flota",
      "Integración de rutas de desplazamiento por API de mapas",
      "Lógica de negocio optimizada para cotización de viáticos"
    ],
    links: [
      { label: "GitHub Repo", url: "https://github.com/regueira2010/route-cost-engine", icon: FaGithub }
    ],
    logo: FaServer,
    logoColor: "text-blue-400"
  }
];

export const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Ene 2026",
    icon: FaAws,
    color: "text-aws",
    badge: "aws",
    highlight: "Certificación Oficial Cloud"
  },
  {
    name: "Google Project Management Professional Certificate",
    issuer: "Google",
    icon: FaGoogle,
    color: "text-blue-400",
    badge: "google",
    highlight: "Metodologías Ágiles & Scrum"
  },
  {
    name: "Google AI Essentials",
    issuer: "Google",
    icon: FaBrain,
    color: "text-indigo-400",
    badge: "google-ai",
    highlight: "Productividad & IA Generativa"
  },
  {
    name: "Google Cloud: Infraestructura Core",
    issuer: "Google Cloud Skills",
    icon: SiGooglecloud,
    color: "text-yellow-400",
    badge: "google-cloud",
    highlight: "Fundamentos de Cómputo & Redes"
  },
  {
    name: "Formación Intensiva Java Backend",
    issuer: "Globant Talento Ready",
    icon: FaGraduationCap,
    color: "text-green-400",
    badge: "globant",
    highlight: "Java 21, Spring Boot & TDD"
  },
  {
    name: "React Certified Junior",
    issuer: "Certificates.dev",
    icon: FaReact,
    color: "text-cyan-400",
    badge: "react",
    highlight: "React Moderno & Arquitectura"
  },
  {
    name: "Negociación Estratégica",
    issuer: "ESADE Business School",
    icon: FaCertificate,
    color: "text-purple-400",
    badge: "esade",
    highlight: "Estrategia & Toma de Decisiones"
  }
];

export const amazonConnectBadges = [
  {
    name: "AWS Knowledge: Amazon Connect Fundamentals",
    period: "Nov–Dic 2026",
    focus: "Arquitectura base, instancias, colas y enrutamiento"
  },
  {
    name: "AWS Knowledge: Amazon Connect AI Fundamentals",
    period: "Nov–Dic 2026",
    focus: "Integración con Lex V2, NLU e IA conversacional"
  },
  {
    name: "AWS Knowledge: Amazon Connect Reporting & Analytics",
    period: "Nov–Dic 2026",
    focus: "Historical Metrics, Contact Search y observabilidad"
  },
  {
    name: "AWS Knowledge: Amazon Connect Communications Specialist",
    period: "Nov–Dic 2026",
    focus: "Canales de voz/chat, Communication Widget y CCP"
  },
  {
    name: "AWS Knowledge: Amazon Connect Developer",
    period: "Nov–Dic 2026",
    focus: "Contact Flows avanzados, atributos y extensibilidad"
  }
];

export const ciscoBadges = [
  { name: "Linux Essentials", year: "2026", issuer: "Cisco Networking Academy" },
  { name: "Network Support and Security", year: "2026", issuer: "Cisco Networking Academy" },
  { name: "Cisco Networking Academy Learn-A-Thon 2026", year: "2026", issuer: "Cisco Networking Academy" },
  { name: "English for IT", year: "2026", issuer: "Cisco Networking Academy" },
  { name: "Ciberseguridad & Conciencia Digital", year: "2026", issuer: "Cisco Networking Academy" }
];

export const awsLabsAndEducate = {
  interactiveLabs: [
    { name: "AWS Cloud Quest: Cloud Practitioner", issuer: "AWS Training & Certification" },
    { name: "AWS SimuLearn - Cloud Practitioner", issuer: "AWS Skill Builder" }
  ],
  educateBadges: [
    "Cloud 101",
    "Cloud Ops",
    "Security",
    "Networking",
    "Serverless",
    "Databases",
    "Storage",
    "Compute",
    "GenAI",
    "ML Foundations"
  ]
};

export const verificationLinks = [
  {
    label: "Credly Badges",
    url: "https://www.credly.com/users/nicolas-j-regueira-g/badges/credly",
    icon: FaAward,
    description: "Insignias verificables (AWS, Cisco, Google)"
  },
  {
    label: "AWS Skill Builder",
    url: "https://skillsprofile.skillbuilder.aws/user/nregueira/certification-badges",
    icon: FaAws,
    description: "Perfil oficial de certificaciones y AWS Knowledge"
  },
  {
    label: "GitHub",
    url: "https://github.com/regueira2010",
    icon: FaGithub,
    description: "Repositorios y código fuente"
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/nregueira",
    icon: FaLinkedin,
    description: "Trayectoria profesional y red"
  }
];

export const contactInfo = [
  {
    icon: FaEnvelope,
    label: "Email",
    value: "regueira2010@gmail.com",
    link: "mailto:regueira2010@gmail.com",
    color: "text-red-400"
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "/in/nregueira",
    link: "https://www.linkedin.com/in/nregueira",
    color: "text-blue-400"
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "/regueira2010",
    link: "https://github.com/regueira2010",
    color: "text-gray-400"
  },
  {
    icon: FaMapMarkerAlt,
    label: "Ubicación",
    value: "Santiago, Chile",
    link: "https://maps.google.com/?q=Santiago,Chile",
    color: "text-green-400"
  }
];
