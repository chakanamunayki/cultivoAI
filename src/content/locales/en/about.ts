import type { AboutCopy } from "../../types";

export const enAbout: AboutCopy = {
    title: "Who we are",
    subtitle: "A family that went back to the land.",
    intro:
      "We're a family doing what we love together: business, tech and holistic health, for people and projects that care for land and community. Different ages, different skills, the same values. We combine what we know to help that good work take root and grow.",
    viewMoreLabel: "View more",
    footerNote: "**For bigger projects I bring in trusted specialists from my network.**",
    founder: {
      title: "Who you'll work with",
      body: "I'm Paul. I've been building technology and companies for over 20 years. Now I want to put that experience into good projects with good people: those who care for the land and for human health in a natural way. You'll work with me directly. I design the solution, write the software and come out to the field to see it used. We start with a small first version that works, then improve it step by step.",
      facts: [
        { name: "NBN23", text: "Co-founder. Sports data with FIBA, used in 70+ countries." },
        { name: "Nagi Smartpool", text: "Co-founder. Swimmer safety and performance, with live data as people swim. 1 million swimming sessions, with pools in Spain, France, Japan and Saudi Arabia." },
        { name: "Biotech and vertical farming, Colombia", text: "Designed and built the full platform." },
      ],
      familyLink: "Meet the family",
      backLink: "Back to the home page",
    },
    teamMembers: [
      {
        id: "paul",
        name: "Paul Ronayne",
        title: "Founder. Startup builder. Hands in the soil.",
        description:
          "20+ years building companies. I co-founded NBN23, a sports-data platform with FIBA in 70+ countries, and Nagi, swimmer safety and performance tech with live data, used in Spain, France, Japan and Saudi Arabia. Today I live in Colombia and build tech for projects that care for land, people and communities.",
        imageUrl: "/landing/photos/team/paul.jpg",
        accentColor: "bg-primary",
        shadowColor: "bg-black",
        linkedinUrl: "https://www.linkedin.com/in/paul-ronayne-69b37010a/",
        bio: {
          headline:
            "Startup co-founder turned hands-on builder for projects that care for land, people and communities.",
          sections: [
            {
              title: "Where I come from",
              content:
                "Twenty years co-founding and building companies: NBN23 (sports data, FIBA partner, 70+ countries) and Nagi (swimmer safety and performance, with live data as people swim). Nagi has recorded 1 million swimming sessions, with pools in Spain, France, Japan and Saudi Arabia, and is part of the Spanish swimming federation's smart pool network. We also installed it with the YMCA in the USA, and it has been on national Spanish TV.",
            },
            {
              title: "What I do now",
              content:
                "I live in Colombia and build the tech behind good projects: software, data and knowledge systems, impact records, and the business case for investors. I designed and built the full platform for a biotech and vertical farming project.",
            },
            {
              title: "How I work",
              content:
                "You work with me directly. I design it, build it and show up in the field. If a project needs more hands, I bring in specialists I trust. Version one fast, then better with real use.",
            },
            {
              title: "Who I work with",
              content:
                "Good people with good projects in regeneration, self-sufficient communities, holistic health and nature and agritech, across Latin America and worldwide.",
            },
            {
              title: "Beyond the build",
              content:
                "Through Semillero I connect innovators with projects that need them, so good people and good innovations grow together.",
            },
          ],
          linkedinUrl: "https://www.linkedin.com/in/paul-ronayne-69b37010a/",
        },
      },
      {
        id: "rocky",
        name: "Rocky Ronayne",
        title: "Young builder. AI tools. Semilla.",
        description:
          "The next generation. Rocky builds with AI tools alongside Paul: demo apps, websites and video. He's learning how an idea becomes a real business, one real project at a time. He also runs Semilla, his own fund for good projects.",
        imageUrl: "/landing/photos/team/rocky.jpeg",
        accentColor: "bg-primary",
        shadowColor: "bg-black",
        // No pop-up: the card already says everything there is to say.
      },
      {
        id: "marta",
        name: "Marta Ronayne",
        title: "Holistic practitioner. Founder of Munay-Ki.",
        description:
          "Holistic practitioner and founder of Munay-Ki, the power of love. Marta works with Reiki, meditation and natural products she makes by hand, bringing ancestral wisdom and simple science together. She leads the work in holistic and ancestral medicine for wellness.",
        imageUrl: "/landing/photos/team/marta-new.jpg",
        accentColor: "bg-primary",
        shadowColor: "bg-black",
        bio: {
          headline: "Holistic practitioner and founder of Munay-Ki.",
          sections: [
            {
              title: "Munay-Ki",
              content:
                "Munay-Ki means the power of love: the unconditional love the Creator has for all of creation. The name comes from the initiation rites of the Andes. It's where Marta shares Reiki, meditation and the natural products she makes by hand.",
            },
            {
              title: "What she leads",
              content:
                "She leads the work in natural products and holistic and ancestral medicine for wellness, so projects in this world are guided by someone who lives it.",
            },
          ],
        },
      },
    ],
  };
