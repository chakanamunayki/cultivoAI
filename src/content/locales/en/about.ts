import type { AboutCopy } from "../../types";

export const enAbout: AboutCopy = {
    title: "Who we are",
    subtitle: "A family that went back to the land.",
    intro:
      "We're a family and we work together. Between us we cover business, tech and holistic health, and we use it to help people and projects that look after the land and their community. We're different ages with different skills, but we care about the same things.",
    viewMoreLabel: "View more",
    footerNote: "**For bigger projects I bring in trusted specialists from my network.**",
    founder: {
      title: "Who you'll work with",
      body: "I'm Paul. I've been building technology and companies for over 20 years, and now I want to use that on good projects with good people: the ones who care for the land and for human health in a natural way. You'll work with me directly. I design the solution, write the software and come out to the field to see it used. We start with a small first version that works, then improve it step by step.",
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
        title: "Founder and startup builder, hands in the soil",
        description:
          "I've been building companies for 20+ years. I co-founded NBN23, a sports-data platform with FIBA in 70+ countries, and Nagi, swimmer safety and performance tech with live data, used in Spain, France, Japan and Saudi Arabia. These days I live in Colombia and build tech for projects that care for land, people and communities.",
        imageUrl: "/landing/photos/team/paul.jpg",
        accentColor: "bg-primary",
        shadowColor: "bg-black",
        linkedinUrl: "https://www.linkedin.com/in/paul-ronayne-69b37010a/",
        bio: {
          headline:
            "I co-founded startups. These days I build tech for projects that care for land, people and communities.",
          sections: [
            {
              title: "Where I come from",
              content:
                "I've spent twenty years co-founding and building companies. NBN23 is sports data: a FIBA partner, in 70+ countries. Nagi is swimmer safety and performance, with live data as people swim. It has recorded 1 million swimming sessions, with pools in Spain, France, Japan and Saudi Arabia, and it's part of the Spanish swimming federation's smart pool network. We also installed it with the YMCA in the USA, and it's been on national Spanish TV.",
            },
            {
              title: "What I do now",
              content:
                "I live in Colombia and build the tech behind good projects. That might be software, a data and knowledge system, an impact record or the business case for investors. For one biotech and vertical farming project, I designed and built the full platform.",
            },
            {
              title: "How I work",
              content:
                "You work with me directly. I design it, build it and come out to the field. If a project needs more hands, I bring in specialists I trust. I get a first version running fast, then improve it once people are using it.",
            },
            {
              title: "Who I work with",
              content:
                "Good people with good projects, across Latin America and worldwide. The areas I know are regeneration, self-sufficient communities, holistic health, and nature and agritech.",
            },
            {
              title: "Beyond the build",
              content:
                "I also run Semillero, where I introduce people with new technology to projects that need it.",
            },
          ],
          linkedinUrl: "https://www.linkedin.com/in/paul-ronayne-69b37010a/",
        },
      },
      {
        id: "rocky",
        name: "Rocky Ronayne",
        title: "Builds with AI tools and runs Semilla",
        description:
          "Rocky builds with AI tools alongside Paul: demo apps, websites and video. He's learning how an idea becomes a real business by working on real projects. He also runs Semilla, his own fund for good projects.",
        imageUrl: "/landing/photos/team/rocky.jpeg",
        accentColor: "bg-primary",
        shadowColor: "bg-black",
        // No pop-up: the card already says everything there is to say.
      },
      {
        id: "marta",
        name: "Marta Ronayne",
        title: "Holistic practitioner and founder of Munay-Ki",
        description:
          "Marta is a holistic practitioner and the founder of Munay-Ki, the power of love. She works with Reiki, meditation and natural products she makes by hand, and mixes ancestral wisdom with simple science. She leads our work in holistic and ancestral medicine for wellness.",
        imageUrl: "/landing/photos/team/marta-new.jpg",
        accentColor: "bg-primary",
        shadowColor: "bg-black",
        bio: {
          headline: "Holistic practitioner and founder of Munay-Ki.",
          sections: [
            {
              title: "Munay-Ki",
              content:
                "Munay-Ki means the power of love: the unconditional love the Creator has for all of creation. The name comes from the initiation rites of the Andes. Through it, Marta shares Reiki, meditation and the natural products she makes by hand.",
            },
            {
              title: "What she leads",
              content:
                "Marta leads our work in natural products and in holistic and ancestral medicine for wellness. It's how she lives, so if your project is in this world, you'll be talking to someone who knows it.",
            },
          ],
        },
      },
    ],
  };
