import type { SiteContent } from "../../types";

export const enPartnershipsContent: Pick<
  SiteContent,
  "partnershipsTitle" | "partnershipsSubtitle" | "partnerships" | "partnershipsExtras"
> = {
  partnershipsTitle: "Ways to work together",
  partnershipsSubtitle:
    "It starts with a conversation. After that there are three steps, and we agree the scope and price of each one before any work begins.",
  partnershipsExtras: {
    missionLine:
      "Is yours a mission-led project or a Semillero innovation? If the fit is right, the terms can flex.",
    missionCta: "Tell me about it",
  },
  partnerships: [
    {
      name: "Discovery Sprint",
      tagline: "1 · Start here",
      description:
        "First we have a free conversation about your goal. If a sprint makes sense, I spend time with your team, as long as it needs and agreed up front, working out what you have, what's missing and what to build first. You get a costed plan, and it's yours to keep.",
      terms: "Fixed price, agreed with you after that first conversation.",
      idealFor: ["Projects with real IP, land or data to protect", "Anyone unsure what to build first"],
      icon: "Hourglass",
      modal: {
        whatItMeans:
          "It starts with a free call, so I can understand what you're trying to do. If a sprint makes sense, it's a short piece of work: I map your architecture, work out how to protect your IP and scope the build. All of that happens before anyone writes production code.",
        whyItMatters:
          "Most projects go wrong because the start was vague. The call costs you nothing and tells us both whether there's a fit. After the sprint you have a costed plan you can defend, you know what to build first, and you haven't signed up to anything open-ended.",
        whatsIncluded: [
          "A free first call to understand your goal and size the sprint",
          "A map of your architecture: what you have, what's missing, what to build",
          "How to protect your IP and protocols, and who gets to see what",
          "The smallest first build that would be useful",
          "A costed build plan with phases, timeline and price",
        ],
        idealFit: [
          "Projects with real IP, land or data to protect",
          "Founders who want a plan before committing to a big build",
          "Teams that need real numbers to get a budget approved",
        ],
        typicalOutcome:
          "One document: a clear, costed plan you can act on, with me or with anyone else.",
      },
    },
    {
      name: "Build",
      tagline: "2 · Version one",
      description:
        "I build version one from the plan. That could be software or a platform, a data and AI system, or the record that proves your impact. Then it gets better as people use it.",
      terms: "Fixed price, agreed with you before I start.",
      idealFor: ["Teams with a plan or a clear spec"],
      icon: "Briefcase",
      imageUrl: "/landing/photos/partnerships/standard-project.jpg",
      modal: {
        whatItMeans:
          "I build version one of what we planned in the sprint. The scope, the timeline and a fixed price are agreed with you before I start.",
        whyItMatters:
          "You know what you're getting, when, and what it costs. The price is fixed, so the bill doesn't grow halfway through.",
        whatsIncluded: [
          "Built from the plan agreed in the sprint",
          "Milestones you can see and test as I go",
          "Build, testing and launch of the agreed scope",
          "Documentation and a proper handover",
          "A short window after launch to fix and tune",
        ],
        idealFit: [
          "Teams that have finished a sprint, or already have a clear spec",
          "Projects where a working version one matters most",
          "Organisations ready to pay for doing it properly",
        ],
        typicalOutcome:
          "A version one that works, with documentation, ready to build on.",
      },
    },
    {
      name: "Ongoing support",
      tagline: "3 · Keep it growing",
      description:
        "Once it's live, I keep it running and improve it month by month. On bigger projects, I can stay on as your hands-on tech partner.",
      terms: "Monthly, agreed with you. 30 days' notice either side.",
      idealFor: ["Teams with a live system they rely on"],
      icon: "TrendingUp",
      imageUrl: "/landing/photos/partnerships/partnership-options.jpg",
      modal: {
        whatItMeans:
          "A monthly arrangement to keep your system running, fix what breaks and add what your team needs next.",
        whyItMatters:
          "When nobody looks after a system, people stop using it. A small monthly plan keeps yours useful as your work and your team change.",
        whatsIncluded: [
          "Monitoring and fixes",
          "Updates as your protocols, data or team change",
          "A regular look at what's working and what isn't",
          "Small improvements each month, agreed in advance",
          "For bigger projects: me as your hands-on tech partner",
        ],
        idealFit: [
          "Teams with a live system they rely on",
          "Projects that keep growing after version one",
          "Founders who want a technical partner without a full-time hire",
        ],
        typicalOutcome:
          "A system that keeps up with your work, and one person who knows it inside out.",
      },
    },
  ],
};
