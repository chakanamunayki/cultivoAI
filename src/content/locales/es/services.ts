import type { SiteContent } from "../../types";

export const esServicesContent: Pick<
  SiteContent,
  "servicesTitle" | "servicesTagline" | "servicesSubtitle" | "services" | "servicesExamples"
> = {
  servicesTitle: "Qué construimos",
  servicesTagline:
    "La tecnología detrás de los buenos proyectos, desde la primera idea hasta la prueba de que funciona.",
  servicesSubtitle:
    "Construyo sistemas prácticos que ayudan a los buenos proyectos a funcionar bien. ¿No sabes por dónde empezar? Dame quince minutos.",
  servicesExamples: {
    title: "Conecta lo que ya mides",
    intro:
      "Seguramente ya tienes los datos, pero en varios sitios. Cuéntame qué está fallando y vemos qué hay que conectar. Algunas cosas que podría montar:",
    items: [
      {
        title: "Cultivo de hongos",
        text: "Un cuarto empieza a secarse a las 3 de la mañana y te llega un mensaje, cuando todavía puedes salvar la cosecha.",
      },
      {
        title: "Granja vertical",
        text: "Poner dos lotes lado a lado y ver qué fue distinto en el que creció mejor.",
      },
      {
        title: "Proyecto de restauración",
        text: "Tener juntas las imágenes satelitales y las visitas de campo, para no andar buscando en carpetas cuando un financiador pida pruebas.",
      },
    ],
  },
  services: [
    {
      icon: "Monitor",
      title: "Software y plataformas",
      eng: "Software and platforms",
      description:
        "Sitios web, apps y herramientas internas, bien hechas y rápido. Tienes una primera versión en semanas, y mejora a medida que la gente la usa.",
      details: [
        "Sitios web que hacen fácil entender tu proyecto y confiar en él.",
        "Apps y herramientas internas que se adaptan a cómo trabaja tu equipo.",
        "Primera versión en semanas. La mejoramos cuando la gente ya la usa.",
      ],
      animationKey: "software-web",
      modal: {
        whatItMeans:
          "Diseño y construyo el software que tu proyecto necesita: un sitio web, una app, una herramienta de campo, un portal para clientes o algo interno. Te digo claro qué construir ahora y qué puede esperar.",
        whyItMatters:
          "La mayoría de los buenos proyectos no tienen un fundador técnico en la mesa, y eso les cuesta meses y caminos equivocados. He cofundado y construido startups, así que puedo tomar las decisiones técnicas y construirlo contigo.",
        whatsIncluded: [
          "Alcance y hoja de ruta: qué construir ahora y qué dejar para después",
          "Sitios web, apps y herramientas internas hechas para tu forma de trabajar",
          "Decisiones técnicas que siguen sirviendo cuando creces",
          "Lanzamiento, analítica básica y un periodo corto de mejoras después",
        ],
        idealFit: [
          "Proyectos que necesitan una herramienta que funcione, no más presentaciones",
          "Fundadores sin socio técnico que quieren avanzar",
          "Equipos cansados del software genérico que encaja a medias",
        ],
        typicalOutcome:
          "Una primera versión que puedes lanzar y de la que puedes aprender, con decisiones técnicas sólidas y menos tiempo y presupuesto perdidos en el camino.",
      },
    },
    {
      icon: "Layers",
      title: "Sistemas de datos, conocimiento e IA",
      eng: "Data, knowledge and AI systems",
      description:
        "Un cerebro del proyecto para tu conocimiento, el negocio y el mercado, tus datos y tus decisiones. Protege tus protocolos, ordena los datos de campo y laboratorio, y usa IA donde ayuda.",
      details: [
        "Acceso por rol: cada persona ve su parte, y quien dirige el proyecto lo ve todo.",
        "Datos de campo, laboratorio y sensores ordenados para que puedas decidir.",
        "Háblale por WhatsApp o Telegram: pregunta, registra notas de campo y recibe el siguiente paso.",
      ],
      animationKey: "company-brain",
      modal: {
        whatItMeans:
          "Es un cerebro del proyecto protegido, hecho con lo que tu proyecto ya sabe: protocolos y procesos, datos de campo y laboratorio, conocimiento del negocio y del mercado, historia. Encima van los dashboards, automatizaciones y asistentes que tu equipo usa en el día a día.",
        whyItMatters:
          "Tu conocimiento suele ser tu activo más valioso, y hoy está en PDFs, en la cabeza de la gente y en WhatsApp. Cuando alguien se va, se lo lleva. Y casi nadie va a abrir otro dashboard, así que el cerebro llega al chat que ya usan. Construí exactamente esto para un proyecto de biotecnología y agricultura vertical.",
        whatsIncluded: [
          "Tus protocolos, procesos, documentos y conocimiento del negocio y del mercado en un solo cerebro ordenado y versionado",
          "Acceso por rol: cada persona ve la parte que necesita, y quien dirige lo ve todo, en uno o varios proyectos",
          "Datos de campo, laboratorio, sensores y satélite en una sola vista en vivo",
          "Háblale por WhatsApp o Telegram, con habilidades para tus propios flujos de trabajo y conexión con tus otras apps y dispositivos",
          "Automatizaciones y asistentes de IA para el trabajo repetitivo",
          "Privacidad desde el inicio: corre en tu propia infraestructura cuando hace falta",
        ],
        idealFit: [
          "Equipos cuyos protocolos o conocimiento son su activo principal",
          "Proyectos con datos repartidos entre archivos, herramientas y equipos de campo",
          "Equipos que no quieren perder lo que saben cuando alguien se va",
        ],
        typicalOutcome:
          "Tu conocimiento queda protegido y fácil de encontrar, puedes decidir con tus datos, y el equipo deja de esperar a la única persona que sabe.",
      },
    },
    {
      icon: "BarChart3",
      title: "Pruebas y registros",
      eng: "Proof and records",
      description:
        "Financiadores, compradores y socios quieren evidencia. Construyo el registro que muestra lo que hiciste y que funcionó: seguimiento de impacto, MRV para carbono y biochar, datos de restauración y supervivencia, todo en un solo historial que pueden auditar.",
      details: [
        "Seguimiento de impacto en el que tus financiadores y socios pueden confiar.",
        "MRV para carbono y biochar, datos de restauración y supervivencia.",
        "Un solo historial de lo que hiciste y lo que lograste, listo para auditar.",
      ],
      animationKey: "dashboards",
      modal: {
        whatItMeans:
          "Un sistema que registra lo que tu proyecto hace en el terreno y lo que logra, para que financiadores, compradores, certificadores y socios lo puedan verificar por su cuenta.",
        whyItMatters:
          "Si no puedes demostrar un buen trabajo, cuesta financiarlo y cuesta venderlo. Los compradores de carbono, los inversores de impacto y los fondos piden evidencia, y con un registro limpio les queda mucho más fácil decir que sí.",
        whatsIncluded: [
          "Qué medir y por qué, según quién lo va a leer",
          "Captura de datos de campo: lotes, siembras, supervivencia, suelo, fotos, GPS",
          "Flujos de MRV para carbono y biochar",
          "Reportes y dashboards para financiadores, compradores y socios",
          "Un solo historial auditable, listo para verificación",
        ],
        idealFit: [
          "Proyectos de restauración, agricultura regenerativa, biochar y carbono",
          "Equipos que reportan a financiadores, compradores o certificadores",
          "Proyectos que tienen que demostrar que la tierra se está recuperando",
        ],
        typicalOutcome:
          "Evidencia que puedes entregar con confianza a un financiador o comprador, y mucho menos tiempo armando reportes a mano.",
      },
    },
    {
      icon: "Rocket",
      title: "Preparación para startups e inversión",
      eng: "Startup and investment readiness",
      description:
        "He sido cofundador, así que conozco ese lado de la mesa. Te ayudo a trabajar el modelo, los números y la historia hasta que inversores y financiadores puedan decir que sí.",
      details: [
        "Un modelo de negocio que aguanta preguntas difíciles.",
        "Números que un inversor o financiador puede seguir.",
        "Una historia clara, una presentación y el plan técnico que las respalda.",
      ],
      animationKey: "startup",
      modal: {
        whatItMeans:
          "Te ayudo a preparar tu proyecto para inversores, financiadores y socios. Trabajamos el modelo, los números y la historia, y el plan técnico que los respalda.",
        whyItMatters:
          "Muchos buenos proyectos se frenan porque la idea es fuerte pero el caso para invertir no. He cofundado y construido startups, así que sé qué preguntan los inversores y cómo responderles con honestidad.",
        whatsIncluded: [
          "Una revisión de tu modelo de negocio y de cómo genera ingresos",
          "Un modelo financiero con los números que importan",
          "Tu historia y tu presentación para inversores",
          "Un plan técnico y una hoja de ruta con costos",
          "Presentaciones a través de mi red cuando el encaje es bueno",
        ],
        idealFit: [
          "Fundadores que se preparan para levantar capital o aplicar a financiación",
          "Proyectos con impacto fuerte y un caso de negocio por trabajar",
          "Equipos que quieren la mirada de un cofundador con experiencia sin contratar uno",
        ],
        typicalOutcome:
          "Un modelo, unos números y una historia que se sostienen frente a inversores y financiadores, y un plan claro de lo que va a construir el dinero.",
      },
    },
  ],
};
