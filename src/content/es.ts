import { esAbout } from "./locales/es/about";
import { esClosingSectionsContent } from "./locales/es/closing-sections";
import { esPartnershipsContent } from "./locales/es/partnerships";
import { esProjectsContent } from "./locales/es/projects";
import { esServicesContent } from "./locales/es/services";
import { esStoriesContent } from "./locales/es/stories";
import { esUi } from "./locales/es/ui";
import { esWhoWeHelpContent } from "./locales/es/who-we-help";
import type { SiteContent } from "./types";

export const es: SiteContent = {
  nav: [
    { label: "Qué construimos", href: "#services" },
    { label: "Proyectos", href: "#projects" },
    { label: "Con quién trabajamos", href: "#who-we-help" },
    { label: "Semillero", href: "#semillero" },
    { label: "Cómo empezar", href: "#partnerships" },
    { label: "Nuestra familia", href: "/family" },
  ],

  marquee: [
    "Tierra y regeneración",
    "Comunidades autosuficientes",
    "Salud holística",
    "Naturaleza y agritech",
    "Software y datos",
    "IA donde sirve",
    "Impacto que se puede demostrar",
    "Listos para invertir",
    "Red de innovación",
    "De Colombia al mundo",
  ],

  hero: {
    tagline: "TECNOLOGÍA PARA BUENOS PROYECTOS",
    line1: "Construyo la tecnología para proyectos que cuidan la tierra y a su gente.",
    subheadline:
      "Notas de campo, laboratorio, satélite, sensores de suelo y drones, unidos en un cerebro del proyecto que sugiere el siguiente paso por WhatsApp.",
    audience: [],
    audienceLabel: "Para:",
    audienceChips: [
      "Tierra y regeneración",
      "Comunidades autosuficientes",
      "Salud holística y productos naturales",
      "Naturaleza y agritech",
    ],
    tertiaryCta: "Qué construimos",
    microcopy: "Trabajas directamente con Paul. Desde Colombia, para el mundo.",
    cta: "Hablemos",
    secondaryCta: "Ver proyectos",
    noDramaText: "Alcance claro. Primera versión rápida. Iteración directa.",
    field: {
      sampleLabel: "Ejemplo",
      plots: { rows: "Lote 2, 1,1 ha", field: "Lote 4, 2,3 ha" },
      chatName: "Equipo de campo",
      brainName: "Cerebro del proyecto",
      stories: [
        {
          rowsFigure: "Conteo en campo: 186 de 200 plantas vivas",
          fieldFigure: "Satélite: cobertura verde +12% desde marzo",
          phoneLine: "Conteo, lote 2 (ejemplo): 186 de 200 vivas",
          noteFrom: "Ana",
          note: "Dos surcos junto al canal no pegaron",
          reply: "El conteo da 14 perdidas de 200, casi todas junto al canal. ¿Las sumo a la resiembra del jueves?",
          time: "10:42",
          ariaLabel:
            "Ejemplo: alguien del equipo de campo avisa por WhatsApp que dos surcos junto al canal no pegaron. El cerebro del proyecto responde que el conteo da 14 perdidas de 200, casi todas junto al canal, y ofrece sumarlas a la resiembra del jueves.",
        },
        {
          rowsFigure: "Laboratorio: materia orgánica 3,1%, antes 2,4%",
          fieldFigure: "Sensor de suelo: humedad 31%",
          fieldSpot: true,
          phoneLine: "Lab, lote 2 (ejemplo): materia orgánica 3,1%",
          noteFrom: "Julián",
          note: "Nos sobró compost del lote 2",
          reply: "Allá la materia orgánica subió a 3,1%. ¿Usamos el resto en el lote\u00a04? El sensor marca suelo húmedo, 31%",
          time: "08:15",
          ariaLabel:
            "Ejemplo: alguien del equipo de campo avisa por WhatsApp que sobró compost del lote 2. El cerebro del proyecto responde que allá la materia orgánica subió a 3,1% y propone usar el resto en el lote 4, donde el sensor marca suelo húmedo, 31%.",
        },
        {
          rowsFigure: "Equipo de campo: cosecha 1.240 kg, +8%",
          fieldFigure: "Dron: crecimiento débil, esquina norte",
          fieldSpot: true,
          phoneLine: "Equipo, lote 2 (ejemplo): cosecha 1.240 kg",
          noteFrom: "Ana",
          note: "Hojas amarillas en la esquina norte, va la foto",
          reply: "El dron también ve crecimiento débil ahí. ¿Le aviso al agrónomo?",
          time: "15:20",
          ariaLabel:
            "Ejemplo: alguien del equipo de campo envía por WhatsApp una foto de hojas amarillas en la esquina norte. El cerebro del proyecto responde que el dron también ve crecimiento débil ahí y ofrece avisar al agrónomo.",
        },
      ],
    },
  },

  about: esAbout,

  ui: esUi,

  // No se muestra en la página; se le pasa al asistente del chat como contexto.
  whyUs: {
    notTitle: "Lo que NO soy",
    notItems: [
      "Una agencia grande que te pasa de una persona a otra.",
      "Un consultor que vende la moda del momento.",
      "Alguien que complica las cosas a propósito.",
    ],
    yesTitle: "Lo que SÍ soy",
    yesItems: [
      "Un cofundador de startups que diseña y construye el sistema él mismo.",
      "Alguien que lanza una primera versión rápido y la mejora con el uso real.",
      "Alguien que solo acepta acuerdos buenos para todos (ayni).",
      "Desde Colombia, para Latinoamérica y el mundo.",
    ],
  },

  semillero: {
    title: "Semillero",
    subtitle: "Donde los buenos proyectos crecen juntos.",
    body:
      "Hablo cada semana con innovadores de todo el mundo: nuevas tecnologías de energía, suelo, agua y salud que buscan lugares reales donde funcionar. Y conozco proyectos en Latinoamérica que necesitan justo eso. Semillero los une, para que la buena gente y las buenas innovaciones se fortalezcan juntas.",
    innovationTitle: "¿Tienes una tecnología que crees que funcionaría en Latinoamérica?",
    innovationBody:
      "Mejor comprobarlo antes de gastar en expandirte. Te ayudo a averiguar quién la necesita y cuánto pagaría, y qué te puede complicar el camino.",
    projectCta: "Tengo un proyecto",
    innovationCta: "Tengo una innovación",
  },

  ...esServicesContent,


  ...esWhoWeHelpContent,

  ...esPartnershipsContent,

  ...esProjectsContent,
  projects: esProjectsContent.projects.filter((project) => !project.hidden),

  ...esStoriesContent,

  ...esClosingSectionsContent,
};
