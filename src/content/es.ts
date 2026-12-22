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
      "Supervivencia de las plantas, suelo, cosechas y notas de campo desde WhatsApp, en un solo registro que tu equipo y tus financiadores pueden usar.",
    audience: [],
    audienceLabel: "Para:",
    audienceChips: [
      "Tierra y regeneración",
      "Comunidades autosuficientes",
      "Salud holística y productos naturales",
      "Naturaleza y agritech",
    ],
    tertiaryCta: "Qué construimos",
    microcopy: "Un fundador, de principio a fin. Desde Colombia, para el mundo.",
    cta: "Hablemos",
    secondaryCta: "Ver proyectos",
    noDramaText: "Alcance claro. Primera versión rápida. Iteración directa.",
    field: {
      sampleLabel: "Ejemplo",
      plots: { rows: "Lote 2, 1,1 ha", field: "Lote 4, 2,3 ha" },
      chatName: "Equipo de campo",
      stories: [
        {
          rowsFigure: "186 de 200 plantas vivas (93%)",
          fieldFigure: "Cobertura verde: +12% desde marzo",
          phoneLine: "Lote 2 (ejemplo): 186 de 200 plantas vivas",
          noteFrom: "Ana",
          note: "Dos surcos junto al canal no pegaron",
          reply: "Guardado. ¿Los sumo a la resiembra del jueves?",
          time: "10:42",
          ariaLabel:
            "Ejemplo: alguien del equipo de campo avisa por WhatsApp que dos surcos junto al canal no pegaron. Queda guardado y la respuesta ofrece sumarlos a la resiembra del jueves.",
        },
        {
          rowsFigure: "Materia orgánica 3,1%, antes 2,4%",
          spot: { at: "middle", text: "Humedad del suelo 31%" },
          phoneLine: "Lote 2 (ejemplo): materia orgánica 3,1%",
          noteFrom: "Julián",
          note: "Las muestras de suelo del lote 2 ya están en el laboratorio",
          reply: "Anotado. Agrego los resultados cuando lleguen",
          time: "08:15",
          ariaLabel:
            "Ejemplo: alguien del equipo de campo avisa por WhatsApp que las muestras de suelo están en el laboratorio. La respuesta dice que los resultados se agregan cuando lleguen.",
        },
        {
          rowsFigure: "Cosecha: 1.240 kg, 8% más que la anterior",
          spot: { at: "north", text: "Crecimiento débil, esquina norte" },
          phoneLine: "Lote 2 (ejemplo): cosecha de 1.240 kg",
          noteFrom: "Ana",
          note: "Hojas amarillas en la esquina norte, va la foto",
          reply: "Guardado con la foto. ¿Le aviso al agrónomo?",
          time: "15:20",
          ariaLabel:
            "Ejemplo: alguien del equipo de campo envía por WhatsApp una foto de hojas amarillas. Queda guardada y la respuesta ofrece avisar al agrónomo.",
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
      "Una agencia grande con traspasos y un equipo junior.",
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
