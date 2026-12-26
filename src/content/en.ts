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
      "Field notes, lab results, satellite, soil sensors and drones, joined in one project brain that suggests the next step on WhatsApp.",
    audience: [],
    audienceLabel: "Built for:",
    audienceChips: [
      "Land and regeneration",
      "Self-sufficient communities",
      "Holistic health and natural products",
      "Nature and agritech",
    ],
    tertiaryCta: "What we build",
    microcopy: "You work directly with Paul. Based in Colombia, working worldwide.",
    cta: "Let's talk",
    secondaryCta: "See projects",
    noDramaText: "Clear scope. Fast version one. Direct iteration.",
    field: {
      sampleLabel: "Example",
      plots: { rows: "Plot 2, 1.1 ha", field: "Plot 4, 2.3 ha" },
      chatName: "Field team",
      brainName: "Project brain",
      stories: [
        {
          rowsFigure: "Field count: 186 of 200 plants alive",
          fieldFigure: "Satellite: green cover up 12% since March",
          phoneLine: "Count, plot 2 (example): 186 of 200 alive",
          noteFrom: "Ana",
          note: "Two rows by the canal didn't take",
          reply: "The count shows 14 lost of 200, most by the canal. Add them to Thursday's replanting?",
          time: "10:42",
          ariaLabel:
            "Example: a field worker reports on WhatsApp that two rows by the canal didn't take. The project brain replies that the count shows 14 lost of 200, most by the canal, and offers to add them to Thursday's replanting.",
        },
        {
          rowsFigure: "Lab: organic matter 3.1%, was 2.4%",
          fieldFigure: "Soil sensor: moisture 31%",
          fieldSpot: true,
          phoneLine: "Lab, plot 2 (example): organic matter 3.1%",
          noteFrom: "Julián",
          note: "Compost left over from plot 2",
          reply: "Organic matter there rose to 3.1%. Use the rest on plot\u00a04? The sensor shows moist soil, 31%",
          time: "08:15",
          ariaLabel:
            "Example: a field worker reports on WhatsApp that there is compost left over from plot 2. The project brain replies that organic matter there rose to 3.1%, and suggests using the rest on plot 4, where the sensor shows moist soil at 31%.",
        },
        {
          rowsFigure: "Field team: harvest 1,240 kg, up 8%",
          fieldFigure: "Drone: weak growth, north corner",
          fieldSpot: true,
          phoneLine: "Team, plot 2 (example): harvest 1,240 kg",
          noteFrom: "Ana",
          note: "Yellow leaves in the north corner, photo attached",
          reply: "The drone shows weak growth there too. Shall I tell the agronomist?",
          time: "15:20",
          ariaLabel:
            "Example: a field worker sends a photo of yellow leaves in the north corner on WhatsApp. The project brain replies that the drone shows weak growth there too, and offers to tell the agronomist.",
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
      "A big agency that passes you from person to person.",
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
    innovationTitle: "Got a technology you think would work in Latin America?",
    innovationBody:
      "Let's check before you spend money on expanding. I can help you find out who needs it and what they'd pay, and what's likely to get in the way.",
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
