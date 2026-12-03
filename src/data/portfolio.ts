export const perfil = {
  nombre: "Jhon Jairo González",
  titulo: "Ingeniero de Sistemas | Desarrollador Full Stack",
  descripcion:
    "Ingeniero de Sistemas y Técnico en Programación de Software con experiencia en arquitecturas empresariales, desarrollo web Full Stack (React, Python/Django, C#/ASP.NET) y soluciones Cloud. He participado en la evolución, mantenimiento y desarrollo de sistemas LIMS (Laboratory Information Management Systems) para el sector energético, trabajando sobre seguridad SAML/JWT, streaming de datos masivos y computación en la nube (AWS). Apasionado por la minería de datos, la inteligencia artificial y la creación de soluciones escalables que generen impacto real.",
  email: "gonzalezsanchezjhonjairo1@gmail.com",
  telefono: "310 652 2234",
  ubicacion: "Barranquilla, Atlántico",
  github: "https://github.com/jhongonzalezs",
  linkedin: "https://www.linkedin.com/in/jhon-gonzalez-web-developer/",
  cvUrl: `${import.meta.env.BASE_URL}PDF/CV_Jhon_Jairo_Gonzalez_v0.1.9.2.pdf`,
};

export type TechCategory =
  | "Frontend"
  | "Backend"
  | "Bases de Datos"
  | "Cloud & DevOps"
  | "Data Science";

export type TechProficiency = "Avanzado" | "Intermedio" | "En aprendizaje";

export interface StackItemData {
  nombre: string;
  categoria: TechCategory;
  nivel: TechProficiency;
  icono: string;
  color: string;
}

export const stackTecnologico: readonly StackItemData[] = [
  {
    nombre: "React",
    categoria: "Frontend",
    nivel: "Avanzado",
    icono: "Atom",
    color: "#61DAFB",
  },
  {
    nombre: "Angular",
    categoria: "Frontend",
    nivel: "Intermedio",
    icono: "Shield",
    color: "#DD0031",
  },
  {
    nombre: "Astro",
    categoria: "Frontend",
    nivel: "Intermedio",
    icono: "Compass",
    color: "#FF5D01",
  },
  {
    nombre: "Tauri",
    categoria: "Frontend",
    nivel: "Intermedio",
    icono: "Box",
    color: "#FFC131",
  },
  {
    nombre: "Tailwind CSS",
    categoria: "Frontend",
    nivel: "Avanzado",
    icono: "Palette",
    color: "#38BDF8",
  },
  {
    nombre: "JavaScript",
    categoria: "Frontend",
    nivel: "Avanzado",
    icono: "Braces",
    color: "#F7DF1E",
  },
  {
    nombre: "TypeScript",
    categoria: "Frontend",
    nivel: "Avanzado",
    icono: "FileCode2",
    color: "#3178C6",
  },
  {
    nombre: "Python (Django, FastAPI)",
    categoria: "Backend",
    nivel: "Avanzado",
    icono: "Code2",
    color: "#3776AB",
  },
  {
    nombre: "Node.js (Express, NestJS)",
    categoria: "Backend",
    nivel: "Avanzado",
    icono: "Server",
    color: "#339933",
  },
  {
    nombre: "C# (ASP.NET)",
    categoria: "Backend",
    nivel: "Intermedio",
    icono: "Cpu",
    color: "#512BD4",
  },
  {
    nombre: "Java (Spring Boot)",
    categoria: "Backend",
    nivel: "En aprendizaje",
    icono: "Terminal",
    color: "#EA2D2E",
  },
  {
    nombre: "PostgreSQL",
    categoria: "Bases de Datos",
    nivel: "Avanzado",
    icono: "Database",
    color: "#4169E1",
  },
  {
    nombre: "SQL Server",
    categoria: "Bases de Datos",
    nivel: "Intermedio",
    icono: "HardDrive",
    color: "#CC2927",
  },
  {
    nombre: "MySQL",
    categoria: "Bases de Datos",
    nivel: "Avanzado",
    icono: "Database",
    color: "#4479A1",
  },
  {
    nombre: "SQLite",
    categoria: "Bases de Datos",
    nivel: "Avanzado",
    icono: "Layers",
    color: "#38BDF8",
  },
  {
    nombre: "MongoDB",
    categoria: "Bases de Datos",
    nivel: "Intermedio",
    icono: "Database",
    color: "#47A248",
  },
  {
    nombre: "Firebase",
    categoria: "Bases de Datos",
    nivel: "Intermedio",
    icono: "Flame",
    color: "#FFCA28",
  },
  {
    nombre: "AWS (S3, ECS, SQS)",
    categoria: "Cloud & DevOps",
    nivel: "Intermedio",
    icono: "Cloud",
    color: "#FF9900",
  },
  {
    nombre: "Docker",
    categoria: "Cloud & DevOps",
    nivel: "Intermedio",
    icono: "Container",
    color: "#2496ED",
  },
  {
    nombre: "Git / GitHub",
    categoria: "Cloud & DevOps",
    nivel: "Avanzado",
    icono: "GitBranch",
    color: "#F05032",
  },
  {
    nombre: "Python (Pandas, NumPy, Scikit-learn)",
    categoria: "Data Science",
    nivel: "Intermedio",
    icono: "Brain",
    color: "#3776AB",
  },
];

export const experiencia = [
  {
    cargo: "Desarrollador Full Stack",
    empresa: "DevelopApp (Proyecto Terpel - LISA Assistance)",
    periodo: "Ago 2025 - Sep 2026",
    descripcionCorta:
      "Evolución y mantenimiento de sistemas críticos sobre un LIMS empresarial ya existente para el sector energético.",
    logros: [
      "Evolución de Arquitectura Multi-Tenant: Di soporte técnico y extendí la arquitectura existente en React para mantener y escalar el aislamiento de datos por sede mediante cabeceras personalizadas (X-Laboratory-ID) y enrutamiento dinámico.",
      "Nuevos Módulos de Procesamiento Masivo: Implementé nuevos módulos con streaming NDJSON (ReadableStream + TextDecoder) en el frontend y StreamingHttpResponse en Django para procesar lotes de resultados y espectros FTIR sin bloquear la interfaz.",
      "Mantenimiento y Seguridad Empresarial: Di mantenimiento a flujos de autenticación SSO (SAML 2.0 con Azure AD) y JWT con rotación silenciosa, e incorporé nuevos modelos para la evaluación segura de fórmulas dinámicas mediante sandbox (asteval) en el backend.",
      "Refactorización Cloud y Hardware: Refactoricé integraciones existentes con AWS S3 (URLs prefirmadas y proxies) para gestión documental y optimicé módulos de impresión térmica Zebra (lenguaje ZPL) desde el navegador.",
      "Adaptación a Código Legado y DevOps: Asimilé rápidamente una base de código empresarial en producción, manteniendo pipelines CI/CD en Azure DevOps, despliegues en AWS ECS con Docker y suites de pruebas (Vitest, Cypress, Pytest, Locust, SonarCloud).",
    ],
  },
  {
    cargo: "Desarrollador Web",
    empresa: "Megaleasing Corp.",
    periodo: "Ene 2025 - Jul 2025",
    logros: [
      "Diseñé y desarrollé la plataforma corporativa responsiva para servicios de alquiler (Mega Vector).",
      "Construí una aplicación tipo Airbnb para alquiler de equipos con React (Frontend), ASP.NET (Backend) y SQL Server, gestionando reservas y usuarios en tiempo real.",
    ],
  },
  {
    cargo: "Desarrollador Freelance & Proyectos Universitarios",
    empresa: "Independiente / Universidad",
    periodo: "2018 - 2024",
    logros: [
      "Desarrollo de aplicaciones de escritorio ultraligeras con Tauri y SQLite para puntos de venta en tiendas sin conexión a internet.",
      "Aplicación de Minería de Datos y Python (Pandas, NumPy, Scikit-learn) en proyectos académicos para el análisis de grandes volúmenes de información.",
      "Creación de APIs RESTful con Node.js/Express y aplicaciones móviles con Flutter y SQLite.",
    ],
  },
];

export const educacion = [
  {
    titulo: "Ingeniería de Sistemas",
    institucion: "Universidad de la Costa (CUC)",
    periodo: "Feb 2021 - Feb 2026",
    estado: "Graduado · Opción de grado: Artículo científico",
    detalles: [
      {
        categoria: "Programación y Estructuras",
        descripcion:
          "Programación estructurada (Java, PHP), POO (herencia, polimorfismo, abstracción) y estructuras de datos (listas, árboles, grafos, algoritmo de Dijkstra).",
      },
      {
        categoria: "Desarrollo Web y Backend",
        descripcion:
          "React, Tailwind CSS, Node.js, Next.js, Express, MongoDB, MySQL, ORMs, CI/CD, JWT y WebSockets.",
      },
      {
        categoria: "Desarrollo Móvil",
        descripcion:
          "Construcción de aplicaciones multiplataforma con Flutter y persistencia en Firebase.",
      },
      {
        categoria: "Minería de Datos e IA",
        descripcion:
          "Análisis y procesamiento de grandes volúmenes de información con Python (Pandas, NumPy, Scikit-learn).",
      },
    ],
  },
  {
    titulo: "Técnico en Programación de Software",
    institucion: "SENA",
    periodo: "2019 - 2020",
    estado: "Titulado",
    detalles: [
      {
        categoria: "Fundamentos de Programación",
        descripcion:
          "Lógica algorítmica, pseudocódigo y desarrollo orientado a objetos en Java (NetBeans).",
      },
      {
        categoria: "Bases de Datos",
        descripcion:
          "Diseño relacional, modelado y consultas SQL en SQL Server.",
      },
      {
        categoria: "Desarrollo Web",
        descripcion:
          "Maquetación semántica y lógica cliente con HTML5, CSS3 y JavaScript.",
      },
    ],
  },
];

export const proyectos = [
  {
    titulo: "Lisa Assistance (LIMS Terpel)",
    categoria: "Empresarial",
    descripcion:
      "Sistema de gestión de laboratorio industrial (React + Django).",
    link: "https://lisaassistance.terpel.com/",
    github: null,
  },
  {
    titulo: "Vinland Saga API",
    categoria: "Backend / Prueba Técnica",
    descripcion: "API RESTful desarrollada con Node.js y Express.",
    github: "https://github.com/jhongonzalezs/vinland-saga-api.git",
  },
  {
    titulo: "Subtitle Forge Cloud",
    categoria: "Cloud / Full Stack",
    descripcion:
      "Herramienta para procesamiento y gestión de subtítulos en la nube.",
    github: "https://github.com/jhongonzalezs/subtitle-forge-cloud.git",
  },
  {
    titulo: "Inventario Tienda",
    categoria: "Desktop App",
    descripcion:
      "Sistema de punto de venta y control de inventario offline (Tauri + SQLite).",
    github: "https://github.com/jhongonzalezs/inventario-tienda.git",
  },
  {
    titulo: "Mi Tienda (Full Stack)",
    categoria: "Web App",
    descripcion:
      "E-commerce completo con frontend y backend independientes.",
    github: "https://github.com/jhongonzalezs/mitienda-frondend.git",
  },
  {
    titulo: "Flutter SQLite CRUD",
    categoria: "Mobile",
    descripcion:
      "Aplicación móvil con operaciones CRUD y persistencia local.",
    github: "https://github.com/jhongonzalezs/Flutter_SQFLite_CRUD_App.git",
  },
  {
    titulo: "Prueba Técnica Node.js",
    categoria: "Backend",
    descripcion:
      "Resolución de prueba técnica enfocada en lógica y APIs con Node.",
    github: "https://github.com/jhongonzalezs/Prueba-Tecnica-NodeJS.git",
  },
  {
    titulo: "Subtitle Forge (Core)",
    categoria: "Herramienta",
    descripcion:
      "Lógica central para la manipulación de archivos de subtítulos.",
    github: "https://github.com/jhongonzalezs/subtitle-forge.git",
  },
  {
    titulo: "Proyecto Rentme App",
    categoria: "Mobile / Web",
    descripcion: "Aplicación para gestión de alquileres.",
    github: "https://github.com/jhongonzalezs/Proyecto_RentmeApp.git",
  },
];
