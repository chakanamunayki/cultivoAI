import type { SiteContent } from "../../types";

export const esProjectsContent: Pick<
  SiteContent,
  "projectsTitle" | "projectsSubtitle" | "projects" | "projectsInProgressTitle" | "projectsInProgress"
> = {
projectsTitle: "Proyectos",
projectsSubtitle: "Trabajo seleccionado",
// Sin nombres a propósito: ningún socio se nombra hasta que lo apruebe.
projectsInProgressTitle: "En marcha ahora",
projectsInProgress: [
  {
    status: "Demo funcional, en desarrollo",
    title: "App de Cultivo Labs: del protocolo a la cosecha",
    desc: "Te acompaña paso a paso durante todo el cultivo, hasta la última cosecha. Primero hongos. Después, granjas verticales.",
    details: [
      {
        label: "En tu celular",
        text: "Quien está en el cuarto ve qué toca hacer y anota cuántos kilos cosechó.",
      },
      {
        label: "En el cuarto de cultivo",
        text: "La app compara la temperatura, la humedad y el CO₂ con la meta de esa etapa. Cuando un cuarto se sale de rango, sugiere qué hacer. Alguien tiene que aprobarlo, y la app nunca toca tus equipos.",
      },
      {
        label: "Panel o Telegram",
        text: "Usa el que prefieras, los datos son los mismos. WhatsApp todavía no está listo.",
      },
      {
        label: "El cerebro del proyecto",
        text: "Tus protocolos, lecturas, preguntas y resultados están en un solo lugar, así no se pierden cuando alguien se va. Todavía estoy trabajando en cómo aprende de cada cosecha. La idea es que sugiera un cambio y una persona decida.",
      },
      {
        label: "Lo que falta",
        text: "Sensores reales. La demo funciona con lecturas simuladas, así que busco un primer cultivo donde probarla.",
      },
    ],
    screens: [
      {
        src: "/landing/photos/cultivo-app/rooms-alert.webp",
        alt: "Pantalla de un cuarto de cultivo en la demo: la humedad está en 78,7 %, por debajo de la meta de 85 a 95 %, con una sugerencia para aprobar o descartar.",
        width: 1145,
        height: 580,
      },
      {
        src: "/landing/photos/cultivo-app/phone-next-step.webp",
        alt: "Pantalla de celular en la demo: qué hacer ahora, paso 3 de 8, segunda cosecha, con un campo para los kilos cosechados.",
        width: 390,
        height: 474,
      },
    ],
    screensNote: "Pantallas de la demo. Los números son inventados.",
  },
  {
    status: "Consorcio en formación",
    title: "Restauración después de la minería, Colombia",
    desc: "En Colombia, las minas deben restaurar la tierra que usaron y demostrar, año tras año, que funcionó. Hoy esa prueba está repartida entre viveros, equipos de campo e informes satelitales.",
    details: [
      {
        label: "Las nuevas reglas",
        text: "El decreto de cierre de minas de 2026 (Decreto 0742) hace del monitoreo poscierre parte de todo plan de cierre, y el nuevo manual de compensación (Resolución 0305) obliga a la autoridad a revisar la restauración al menos una vez al año.",
      },
      {
        label: "Tres partes, un registro",
        text: "Propagación de plantas nativas, restauración en campo con comunidades locales y monitoreo satelital de la supervivencia.",
      },
      {
        label: "Nuestra parte",
        text: "El registro: software que une cada lote de plantas, del vivero al campo, con cuántas sobreviven, y lo convierte en los informes de cumplimiento que pide la autoridad. Se construye mientras se hace el trabajo, no al final.",
      },
      {
        label: "Siguiente paso",
        text: "El consorcio está cerrando su nota conceptual y preparando solicitudes de financiación para 2027.",
      },
    ],
  },
],
projects: [
  {
    title: "Plataforma de conocimiento protegido para un proyecto de biotecnología y agricultura vertical",
    chatName: "la plataforma de conocimiento protegido",
    desc: "Construí el software de una plataforma de producción agri-biotech en Colombia: un constructor de protocolos donde los científicos crean y gestionan cada receta, y un cerebro del proyecto que guía paso a paso a quien lo ejecuta, sin exponer nunca el protocolo completo. La IP se queda en el sistema, no en el teléfono de alguien.",
    fullDesc:
      "La plataforma convierte un objetivo biológico en un proceso de producción vegetal controlado, medible y reproducible, y construí el software que lo hace funcionar de punta a punta. Primero, el constructor de protocolos: los científicos y líderes de laboratorio crean, versionan y gestionan el protocolo completo en un solo lugar, cada paso, parámetro y secuencia. Esa biblioteca de protocolos es la IP. Segundo, el cerebro del proyecto: cuando llega el momento de ejecutar un protocolo, guía a quien hace el trabajo paso a paso, qué hacer ahora, los parámetros, la frecuencia, la asepsia, y captura sus observaciones contra ese paso. El operador ejecuta sin tener nunca la receta completa. El acceso es por rol: el técnico de laboratorio es guiado por los pasos, el equipo comercial ve clientes, el director ve todo. Creación y ejecución son un solo loop, y el protocolo completo y los datos acumulados se quedan en el sistema, no en las manos del operador.",
    lessons: "Quien ejecuta un protocolo no necesita el protocolo completo. Necesita el paso actual. Creación y ejecución son un solo loop, y la receta completa, la IP real, nunca tiene que salir del sistema.",
    status: "Activo",
    image: "",
    animationKey: "company-brain",
    tags: ["Cerebro del proyecto", "Constructor de protocolos", "Agri-biotech"],
    modal: {
      whatItMeans:
        "Una plataforma de dos partes sobre una operación agri-biotech real. Un constructor de protocolos donde los científicos crean, versionan y gestionan la biblioteca completa de recetas, y un cerebro del proyecto que guía paso a paso a quienes ejecutan y trae de vuelta sus observaciones. Todo limitado a cada rol, y el protocolo completo nunca sale del sistema.",
      whyItMatters:
        "En la producción basada en ciencia, el protocolo es la IP. Si entregas la receta completa a todos los que la ejecutan, se filtra entre roles y se va por la puerta. El cerebro del proyecto guía la ejecución paso a paso, así el operador recibe exactamente lo que necesita para hacer el trabajo y nunca el protocolo completo. La IP se queda estructurada, con acceso por rol y en manos de la empresa.",
      whatsIncluded: [
        "Constructor y gestor de protocolos donde los científicos y líderes de laboratorio crean, versionan y actualizan la biblioteca completa de protocolos: pasos, parámetros, secuencia",
        "Guía de ejecución paso a paso: el operador ve el paso actual, sus parámetros y frecuencia, nada más",
        "Observaciones capturadas contra cada paso a medida que se hace el trabajo",
        "Acceso por rol, para que el protocolo completo y los datos se queden protegidos en el sistema",
        "El cerebro del proyecto responde por Telegram: el equipo pregunta, registra y recibe el siguiente paso desde el chat que ya usa, con habilidades para tareas concretas",
      ],
      idealFit: [
        "Laboratorios y equipos agri-biotech cuya IP de protocolos es el activo central",
        "Operaciones que necesitan que el personal de campo o laboratorio ejecute protocolos con precisión sin entregar la receta completa",
        "Equipos que necesitan que el know-how y los datos se queden en la empresa cuando cambian las personas",
      ],
      typicalOutcome:
        "Los protocolos se ejecutan con consistencia en el terreno, las observaciones regresan estructuradas, y la receta completa, la IP real, se queda dentro de la empresa en lugar del teléfono de alguien.",
    },
  },
  {
    // Hidden until it is relaunched as the Munay-Ki site.
    hidden: true,
    title: "SetaSouls. Sitio web de marca holística",
    desc: "98 en rendimiento. 100 en SEO. 100 en buenas prácticas. Diseño, velocidad y posicionamiento construidos juntos desde el inicio.",
    fullDesc:
      "Un sitio de marca wellness construido y optimizado sobre Vercel. Cada decisión de arquitectura, rendimiento e imagen fue parte del diseño desde el primer día, no un parche al final. El resultado: 98 en rendimiento, 96 en accesibilidad, 100 en buenas prácticas y 100 en SEO técnico.",
    lessons: "Lighthouse no es el objetivo. Es la prueba de que las decisiones correctas se tomaron desde el principio.",
    status: "En desarrollo",
    image: "/landing/photos/project-screenshots/Screenshot_SetaSouls.app.jpeg",
    images: [
      "/landing/photos/project-screenshots/Screenshot_SetaSouls.app.jpeg",
    ],
    url: "https://holisticsoul.vercel.app/",
    tags: ["Web", "Vercel"],
    stats: [
      { label: "Rendimiento", value: "98" },
      { label: "SEO", value: "100" },
      { label: "Buenas Prácticas", value: "100" },
      { label: "Accesibilidad", value: "96" },
    ],
    modal: {
      whatItMeans:
        "Un sitio moderno, rápido y posicionado que representa la marca con claridad y confianza.",
      whyItMatters:
        "98 en rendimiento, 100 en SEO, 100 en buenas prácticas. No es suerte. Es el resultado de construir con criterio desde el inicio.",
      whatsIncluded: [
        "Arquitectura de rendimiento: 98/100 en Lighthouse",
        "SEO técnico completo: 100/100, con estructura, metadatos y schema",
        "Accesibilidad: 96/100",
        "Diseño de marca y experiencia de usuario",
        "Desplegado y optimizado sobre Vercel",
      ],
      idealFit: [
        "Marcas que necesitan presencia digital de nivel premium",
        "Proyectos donde performance y diseño son igual de importantes",
        "Equipos que quieren resultados reales, no solo promesas",
      ],
      typicalOutcome:
        "Un sitio que carga en fracciones de segundo, aparece en búsquedas y se siente bien construido.",
    },
  },
],
};
