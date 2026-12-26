import type { SiteContent } from "../../types";

export const esClosingSectionsContent: Pick<
  SiteContent,
  "values" | "whatHappensNext" | "footer" | "chat" | "contactForm"
> = {
  values: {
    title: "Cómo trabajamos",
    subtitle: "Lo que no cambia, sea cual sea el proyecto.",
    values: [
      {
        icon: "HeartHandshake",
        title: "AYNI",
        description:
          "Es la palabra andina para la reciprocidad: yo te ayudo, tú me ayudas y toda la comunidad se fortalece. Solo acepto un acuerdo si es bueno para todos.",
      },
      {
        icon: "Sprout",
        title: "CULTIVAR, NO EXTRAER",
        description:
          "Prefiero trabajar contigo durante años que venderte algo una sola vez. Tiene que ser bueno para la tierra y para la gente que vive en ella.",
      },
      {
        icon: "Scale",
        title: "HONESTIDAD ANTES QUE VENTAS",
        description:
          "Si no soy la persona indicada, te lo digo. Y si hay una forma más simple y barata de hacerlo, también.",
      },
      {
        icon: "Hammer",
        title: "LAS MANOS EN LA TIERRA",
        description:
          "Trabajas directamente conmigo, y voy al terreno. Te entrego rápido una primera versión y la mejoro cuando tu equipo ya la está usando.",
      },
    ],
    closing: "No soy neutral sobre lo que construyo.",
  },

  whatHappensNext: {
    title: "¿Qué pasa cuando nos escribes?",
    subtitle: "Así funciona.",
    steps: [
      {
        number: "1",
        title: "Respondemos rápido",
        description: "Te damos una respuesta directa y sabes qué sigue.",
      },
      {
        number: "2",
        title: "Si hay encaje, hablamos 15 minutos",
        description: "Vemos qué te está frenando de verdad y qué es lo más pequeño que ya te serviría.",
      },
      {
        number: "3",
        title: "Si hace falta un plan, hacemos un Sprint de descubrimiento",
        description: "Dura lo que haga falta, y el plan con costos es tuyo.",
      },
      {
        number: "4",
        title: "Construimos la primera versión y la mejoramos juntos",
        description: "",
      },
    ],
    cta: "Empecemos la conversación",
    ctaButton: "Hablemos",
  },

  footer: {
    cta: "¿Qué estás construyendo?",
    ctaButton: "Hablemos",
    copyright:
      "Cultivo Labs. Tecnología para proyectos que cuidan la tierra, las personas y las comunidades. Desde Colombia, para el mundo.",
    socialLinks: [
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/in/paul-ronayne-69b37010a/",
        label: "LinkedIn",
      },
      {
        platform: "whatsapp",
        url: "https://wa.me/573106172607",
        label: "WhatsApp",
      },
    ],
    contactInfo: {
      whatsapp: "+573106172607",
      whatsappDisplay: "+57 310 617 2607",
      location: "Medellín, Colombia",
      locationSecondary: "Todo el mundo",
    },
    quickLinks: [
      { label: "Inicio", href: "#hero" },
      { label: "Qué construimos", href: "#services" },
      { label: "Con quién trabajamos", href: "#who-we-help" },
      { label: "Semillero", href: "#semillero" },
      { label: "Proyectos", href: "#projects" },
      { label: "Nuestra familia", href: "/family" },
      { label: "Cómo empezar", href: "#partnerships" },
    ],
    quickLinksTitle: "Navegación",
    contactTitle: "Contacto",
    socialTitle: "Síguenos",
  },

  chat: {
    title: "Asistente Cultivo Labs",
    placeholder: "Escribe tu mensaje...",
    sendButton: "Enviar",
    welcomeMessage:
      "¡Hola! Soy el asistente de Cultivo Labs. Cuéntame qué estás construyendo y te ayudo en lo que pueda.",
    contextualGreetings: {
      general:
        "¡Hola! Soy el asistente de Cultivo Labs. Cuéntame qué estás construyendo y te ayudo en lo que pueda.",
      booking:
        "Podemos agendar una llamada de 15 minutos con Paul. Cuéntame un poco en qué estás trabajando y lo dejo listo.",
      story:
        "Paul es un cofundador de startups que ha lanzado productos a más de 70 países y construyó toda la plataforma de un proyecto de biotecnología y agricultura vertical. Trabajas directamente con nosotros. ¿Qué te gustaría saber?",
      service:
        "Estás viendo {service}. ¿Qué te gustaría saber?",
      partnership:
        "Así que estás pensando en trabajar con nosotros. ¿Es un proyecto o una innovación? Cuéntame un poco y seguimos desde ahí.",
      partnershipNamed:
        "Estás viendo el paso {partnership}. Cuéntame un poco qué tienes en mente y te explico cómo funciona.",
      project:
        "Estabas viendo nuestro trabajo en {project}. ¿Qué estás construyendo tú? Cuéntanos y vemos si algo parecido te sirve.",
      qualification:
        "Con gusto vemos si hay encaje. Cuéntame un poco qué estás construyendo.",
      qualificationSector:
        "Estás viendo {sector}. Cuéntame un poco qué estás construyendo y vemos si hay encaje.",
      impact:
        "Qué bueno conocer a alguien que construye con un propósito. Cuéntame de qué se trata y te ayudo en lo que pueda.",
      formFallback: "¿Prefieres una llamada rápida con Paul? Deja tus datos.",
    },
  },

  contactForm: {
    title: "Agenda una charla de 15 minutos",
    subtitle: "Cuéntame lo básico y llego preparado.",
    nameLabel: "Nombre",
    namePlaceholder: "Tu nombre",
    emailLabel: "Email",
    emailPlaceholder: "tu@email.com",
    whatsappLabel: "WhatsApp (opcional)",
    whatsappPlaceholder: "+57 300 123 4567",
    projectTypeLabel: "¿Qué tipo de proyecto tienes en mente?",
    projectTypes: [
      "Software o plataforma",
      "Sistema de datos, conocimiento o IA",
      "Pruebas, seguimiento de impacto o MRV",
      "Preparación para startup o inversión",
      "Semillero: tengo un proyecto",
      "Semillero: tengo una innovación",
      "No estoy seguro, necesito orientación",
      "Otro",
    ],
    descriptionLabel: "Cuéntame brevemente sobre tu proyecto",
    descriptionPlaceholder: "¿Qué estás construyendo? ¿Cómo se vería un buen resultado?",
    submitButton: "Solicitar charla de 15 minutos",
    chatPrompt: "¿Prefieres empezar por chat? Usa el asistente.",
  },

};
