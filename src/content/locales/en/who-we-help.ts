import type { SiteContent } from "../../types";

export const enWhoWeHelpContent: Pick<SiteContent, "whoWeHelp"> = {
  whoWeHelp: {
    title: "Who we work with",
    subtitle: "Good people with good projects and good intentions. These are the four areas I know well:",
    // Fit lists are not in the v1 copy; empty arrays hide that block.
    idealTitle: "",
    idealItems: [],
    notIdealTitle: "",
    notIdealItems: [],
    sectorsTitle: "", // the subtitle already introduces the four worlds
    sectors: [
      {
        name: "Land and regeneration",
        description:
          "Restoration, regenerative farming, biochar and carbon, mine closure. If you have to prove the land is coming back, that's what I help with.",
        icon: "Sprout",
        imageUrl: "/landing/photos/sectors/reforestation-seedlings.jpg",
        chatButtonLabel: "Let's talk",
      },
      {
        name: "Self-sufficient communities",
        description:
          "Off-grid villages, eco-communities and rural cooperatives building their own food, energy and water. I help with the systems that keep it all running.",
        icon: "Home",
        imageUrl: "/landing/photos/sectors/communities.jpg",
        chatButtonLabel: "Let's talk",
      },
      {
        name: "Holistic health and natural products, with Munay-Ki",
        description:
          "New ideas in natural products and in holistic and ancestral medicine for wellness. Marta leads this one through Munay-Ki, the power of love.",
        icon: "Heart",
        imageUrl: "/landing/photos/sectors/munayki-logo-dark.jpg",
        chatButtonLabel: "Let's talk",
      },
      {
        name: "Nature and agritech innovators",
        description:
          "Biotech, vertical and controlled-environment farming, sensors, field tools. You have the science, and you need someone to build the tech and data side properly.",
        icon: "Sprout",
        imageUrl: "/landing/photos/sectors/sustainability-regenerative.webp",
        chatButtonLabel: "Let's talk",
      },
    ],
    cta: "Not sure you fit? Tell me what you're building.",
    ctaButton: "Tell me about your project",
  },
};
