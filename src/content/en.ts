import { enAbout } from "./locales/en/about";
import { enClosingSectionsContent } from "./locales/en/closing-sections";
import { enPartnershipsContent } from "./locales/en/partnerships";
import { enProjectsContent } from "./locales/en/projects";
import { enServicesContent } from "./locales/en/services";
import { enStoriesContent } from "./locales/en/stories";
import { enUi } from "./locales/en/ui";
import { enWhoWeHelpContent } from "./locales/en/who-we-help";
import type { SiteContent } from "./types";

export const en: SiteContent = {
  nav: [
    { label: "What we build", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Who we work with", href: "#who-we-help" },
    { label: "Semillero", href: "#semillero" },
    { label: "How to start", href: "#partnerships" },
    { label: "Our family", href: "/family" },
  ],

  marquee: [
    "Land and regeneration",
    "Self-sufficient communities",
    "Holistic health",
    "Nature and agritech",
    "Software and data",
    "AI where it helps",
    "Impact you can prove",
    "Investor-ready",
    "Innovation network",
    "Colombia to the world",
  ],

  hero: {
    tagline: "TECH FOR GOOD PROJECTS",
    line1: "I build the tech for projects that look after land and people.",
    subheadline:
      "Plant survival, soil, harvests and field notes from WhatsApp, in one record your team and your funders can use.",
    audience: [],
    audienceLabel: "Built for:",
    audienceChips: [
      "Land and regeneration",
      "Self-sufficient communities",
      "Holistic health and natural products",
      "Nature and agritech",
    ],
    tertiaryCta: "What we build",
    microcopy: "One founder, start to finish. Based in Colombia, working worldwide.",
    cta: "Let's talk",
    secondaryCta: "See projects",
    noDramaText: "Clear scope. Fast version one. Direct iteration.",
    field: {
      sampleLabel: "Example",
      plots: { rows: "Plot 2, 1.1 ha", field: "Plot 4, 2.3 ha" },
      chatName: "Field team",
      stories: [
        {
          rowsFigure: "186 of 200 plants alive (93%)",
          fieldFigure: "Green cover up 12% since March",
          phoneLine: "Plot 2 (example): 186 of 200 plants alive",
          noteFrom: "Ana",
          note: "Two rows by the canal didn't take",
          reply: "Saved. Add them to Thursday's replanting?",
          time: "10:42",
          ariaLabel:
            "Example: a field worker reports on WhatsApp that two rows by the canal didn't take. It is saved, and the reply offers to add them to Thursday's replanting.",
        },
        {
          rowsFigure: "Organic matter 3.1%, was 2.4%",
          spot: { at: "middle", text: "Soil moisture 31%" },
          phoneLine: "Plot 2 (example): organic matter 3.1%",
          noteFrom: "Julián",
          note: "Soil samples from plot 2 are at the lab",
          reply: "Noted. I'll add the results when they arrive",
          time: "08:15",
          ariaLabel:
            "Example: a field worker reports on WhatsApp that the soil samples are at the lab. The reply says the results will be added when they arrive.",
        },
        {
          rowsFigure: "Harvest 1,240 kg, up 8% on last season",
          spot: { at: "north", text: "Weak growth, north corner" },
          phoneLine: "Plot 2 (example): harvest 1,240 kg",
          noteFrom: "Ana",
          note: "Yellow leaves in the north corner, photo attached",
          reply: "Saved with the photo. Shall I tell the agronomist?",
          time: "15:20",
          ariaLabel:
            "Example: a field worker sends a photo of yellow leaves on WhatsApp. It is saved, and the reply offers to tell the agronomist.",
        },
      ],
    },
  },

  about: enAbout,

  ui: enUi,

  // Not rendered on the page; fed to the chat assistant as positioning context.
  whyUs: {
    notTitle: "What I'm NOT",
    notItems: [
      "A big agency with handoffs and junior delivery.",
      "A hype-driven consultant selling you a trend.",
      "Someone who makes things sound complicated on purpose.",
    ],
    yesTitle: "What I AM",
    yesItems: [
      "A startup co-founder who designs and builds the system myself.",
      "A builder who ships version one fast, then improves it with real use.",
      "Someone who only takes deals that are good for everyone in them (ayni).",
      "Based in Colombia, working across Latin America and worldwide.",
    ],
  },

  semillero: {
    title: "Semillero",
    subtitle: "Spanish for seedbed. Where good projects grow together.",
    body:
      "I talk every week with innovators around the world: new energy, soil, water and health technologies looking for real places to work. And I know projects across Latin America that need exactly that. Semillero brings them together, so good people and good innovations get stronger side by side.",
    projectCta: "I have a project",
    innovationCta: "I have an innovation",
  },

  ...enServicesContent,


  ...enWhoWeHelpContent,

  ...enPartnershipsContent,

  ...enProjectsContent,
  projects: enProjectsContent.projects.filter((project) => !project.hidden),

  ...enStoriesContent,

  ...enClosingSectionsContent,
};
