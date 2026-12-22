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
      "Notas de campo desde WhatsApp, datos de sensores y satélite, y los registros que piden tus financiadores, todo en un solo lugar. Antes cofundé dos empresas de tecnología. Hoy vivo y trabajo en Colombia.",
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
      plot: "Lote 4, 2,3 ha",
      satellite: "Cobertura verde: +12% desde marzo",
      sensor: "Humedad del suelo 31%",
      chatName: "Equipo de campo",
      noteFrom: "Ana",
      note: "Listo el lote 4. Dos surcos junto al canal no pegaron, el resto va bien",
      noteTime: "10:42",
      reply: "Guardado en el lote 4. ¿Pongo los dos surcos en la resiembra del jueves?",
      replyTime: "10:42",
      ariaLabel: "Ejemplo: una trabajadora de campo envía un mensaje de WhatsApp sobre el lote 4 y queda guardado en el registro del lote.",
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
