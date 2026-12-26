import type { SiteContent } from "../../types";

export const enServicesContent: Pick<
  SiteContent,
  "servicesTitle" | "servicesTagline" | "servicesSubtitle" | "services" | "servicesExamples"
> = {
  servicesTitle: "What we build",
  servicesTagline: "The tech behind good projects, from first idea to proof that it works.",
  servicesSubtitle:
    "I build practical systems that help good projects work well. Not sure where to start? Give me fifteen minutes.",
  servicesExamples: {
    title: "Connect what you already measure",
    intro:
      "Your data is probably in a few different places already. Tell me what's going wrong and I'll work out what to connect. A few things I could set up:",
    items: [
      {
        title: "Mushroom farm",
        text: "A room starts drying out at 3am and you get a message, while there's still time to save the harvest.",
      },
      {
        title: "Vertical farm",
        text: "Put two batches side by side and see what was different about the one that grew better.",
      },
      {
        title: "Restoration project",
        text: "Keep the satellite images and field visits together, so you're not digging through folders when a funder asks for proof.",
      },
    ],
  },
  services: [
    {
      icon: "Monitor",
      title: "Software and platforms",
      eng: "Software and platforms",
      description:
        "Websites, apps and internal tools, built properly and fast. You get version one in weeks, and it improves as people use it.",
      details: [
        "Websites that make your project easy to understand and trust.",
        "Apps and internal tools that fit the way your team works.",
        "Version one in weeks. We improve it once people are using it.",
      ],
      animationKey: "software-web",
      modal: {
        whatItMeans:
          "I design and build the software your project needs, whether that's a website, an app, a field tool, a client portal or something internal. I'll tell you straight what to build now and what can wait.",
        whyItMatters:
          "Most good projects don't have a technical founder in the room, and that costs them months and wrong turns. I've co-founded and built startups, so I can make the technical calls and build it with you.",
        whatsIncluded: [
          "A scope and roadmap: what to build now and what to leave for later",
          "Websites, apps and internal tools built around the way you work",
          "Technical choices that still hold up as you grow",
          "Launch, basic analytics and a short period of improvements afterwards",
        ],
        idealFit: [
          "Projects that need a working tool, not more slides",
          "Founders without a technical partner who want to get moving",
          "Teams tired of off-the-shelf software that half fits",
        ],
        typicalOutcome:
          "A version one you can launch and learn from, built on sound technical choices, with less time and budget wasted along the way.",
      },
    },
    {
      icon: "Layers",
      title: "Data, knowledge and AI systems",
      eng: "Data, knowledge and AI systems",
      description:
        "One project brain for your know-how, your business and market knowledge, your data and your decisions. It protects your protocols, organises your field and lab data, and uses AI where it helps.",
      details: [
        "Access by role: each person sees their part, and whoever runs the project sees all of it.",
        "Field, lab and sensor data laid out so you can make a decision from it.",
        "Talk to it on WhatsApp or Telegram: ask, log field notes and get the next step.",
      ],
      animationKey: "company-brain",
      modal: {
        whatItMeans:
          "It's a protected project brain, built on what your project already knows: protocols and processes, field and lab data, business and market knowledge, history. On top go the dashboards, automations and assistants your team uses day to day.",
        whyItMatters:
          "Your know-how is often your most valuable asset, and right now it's in PDFs, in people's heads and in WhatsApp. When someone leaves, it goes with them. Most people won't open another dashboard either, so the brain comes to the chat app they already use. I built exactly this for a biotech and vertical farming project.",
        whatsIncluded: [
          "Your protocols, processes, documents and business and market knowledge in one organised, versioned brain",
          "Access by role: each person sees the part they need, and whoever runs it sees everything, across one project or several",
          "Field, lab, sensor and satellite data in one live view",
          "Talk to it on WhatsApp or Telegram, with skills for your own workflows and connections to your other apps and devices",
          "Automations and AI assistants for the repetitive work",
          "Privacy from the start: it runs on your own infrastructure when it needs to",
        ],
        idealFit: [
          "Teams whose protocols or know-how are their main asset",
          "Projects with data spread across files, tools and field devices",
          "Teams that don't want to lose what they know when people leave",
        ],
        typicalOutcome:
          "Your know-how is protected and easy to find, you can make decisions from your data, and the team stops waiting on the one person who knows.",
      },
    },
    {
      icon: "BarChart3",
      title: "Proof and records",
      eng: "Proof and records",
      description:
        "Funders, buyers and partners want evidence. I build the record that shows what you did and that it worked: impact tracking, MRV for carbon and biochar, restoration and survival data, all in one history they can audit.",
      details: [
        "Impact tracking your funders and partners can trust.",
        "MRV for carbon and biochar, restoration and survival data.",
        "One history of what you did and what came of it, ready to audit.",
      ],
      animationKey: "dashboards",
      modal: {
        whatItMeans:
          "A system that records what your project does in the field and what it achieves, so funders, buyers, certifiers and partners can check it for themselves.",
        whyItMatters:
          "If you can't prove good work, it's hard to fund and hard to sell. Carbon buyers, impact investors and grant makers all ask for evidence, and a clean record makes it much easier for them to say yes.",
        whatsIncluded: [
          "What to measure and why, depending on who will read it",
          "Field data capture: plots, plantings, survival, soil, photos, GPS",
          "MRV workflows for carbon and biochar",
          "Reports and dashboards for funders, buyers and partners",
          "One auditable history, ready for verification",
        ],
        idealFit: [
          "Restoration, regenerative farming, biochar and carbon projects",
          "Teams reporting to funders, buyers or certifiers",
          "Projects that need to show the land is coming back",
        ],
        typicalOutcome:
          "Evidence you can hand to a funder or buyer with confidence, and far less time putting reports together by hand.",
      },
    },
    {
      icon: "Rocket",
      title: "Startup and investment readiness",
      eng: "Startup and investment readiness",
      description:
        "I've been a co-founder, so I know that side of the table. I help you work on the model, the numbers and the story until investors and funders can say yes.",
      details: [
        "A business model that survives hard questions.",
        "Numbers an investor or funder can follow.",
        "A clear story, a deck and the tech plan behind them.",
      ],
      animationKey: "startup",
      modal: {
        whatItMeans:
          "I help you get your project ready for investors, funders and partners. We work on the model, the numbers and the story, and on the technical plan that backs them up.",
        whyItMatters:
          "A lot of good projects stall because the idea is strong but the case for investing isn't. I've co-founded and built startups, so I know what investors ask and how to answer them honestly.",
        whatsIncluded: [
          "A review of your business model and how it makes money",
          "A financial model with the numbers that matter",
          "Your pitch story and deck",
          "A technical plan and costed roadmap",
          "Introductions through my network when the fit is right",
        ],
        idealFit: [
          "Founders preparing to raise or apply for funding",
          "Projects with strong impact and a business case that needs work",
          "Teams that want an experienced co-founder's view without hiring one",
        ],
        typicalOutcome:
          "A model, numbers and a story that hold up in front of investors and funders, and a clear plan for what the money will build.",
      },
    },
  ],
};
