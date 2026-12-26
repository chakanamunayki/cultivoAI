import type { SiteContent } from "../../types";

export const esWhoWeHelpContent: Pick<SiteContent, "whoWeHelp"> = {
  whoWeHelp: {
    title: "Con quién trabajamos",
    subtitle:
      "Buena gente con buenos proyectos y buenas intenciones. Estas son las cuatro áreas que conozco bien:",
    // Las listas de encaje no están en la copia v1; los arrays vacíos ocultan ese bloque.
    idealTitle: "",
    idealItems: [],
    notIdealTitle: "",
    notIdealItems: [],
    sectorsTitle: "", // el subtítulo ya presenta los cuatro mundos
    sectors: [
      {
        name: "Tierra y regeneración",
        description:
          "Restauración, agricultura regenerativa, biochar y carbono, cierre de minas. Si tienes que demostrar que la tierra se está recuperando, en eso te ayudo.",
        icon: "Sprout",
        imageUrl: "/landing/photos/sectors/reforestation-seedlings.jpg",
        chatButtonLabel: "Hablemos",
      },
      {
        name: "Comunidades autosuficientes",
        description:
          "Aldeas fuera de la red, ecocomunidades y cooperativas rurales que producen su propia comida, energía y agua. Ayudo con los sistemas para que todo siga funcionando.",
        icon: "Home",
        imageUrl: "/landing/photos/sectors/communities.jpg",
        chatButtonLabel: "Hablemos",
      },
      {
        name: "Salud holística y productos naturales, con Munay-Ki",
        description:
          "Ideas nuevas en productos naturales y en medicina holística y ancestral para el bienestar. Esta parte la lidera Marta a través de Munay-Ki, el poder del amor.",
        icon: "Heart",
        imageUrl: "/landing/photos/sectors/munayki-logo-dark.jpg",
        chatButtonLabel: "Hablemos",
      },
      {
        name: "Innovadores en naturaleza y agritech",
        description:
          "Biotecnología, agricultura vertical y en ambiente controlado, sensores, herramientas de campo. Tú tienes la ciencia y necesitas a alguien que haga bien la parte de tecnología y datos.",
        icon: "Sprout",
        imageUrl: "/landing/photos/sectors/sustainability-regenerative.webp",
        chatButtonLabel: "Hablemos",
      },
    ],
    cta: "¿No sabes si encajas? Cuéntame qué estás construyendo.",
    ctaButton: "Cuéntame tu proyecto",
  },
};
