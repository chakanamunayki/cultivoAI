import type { SiteContent } from "../../types";

export const enClosingSectionsContent: Pick<
  SiteContent,
  "values" | "whatHappensNext" | "footer" | "chat" | "contactForm"
> = {
  values: {
    title: "How we work",
    subtitle: "What doesn't change, whatever the project.",
    values: [
      {
        icon: "HeartHandshake",
        title: "AYNI",
        description:
          "An Andean word for reciprocity: I help you, you help me, and the whole community gets stronger. I only take a deal if it's good for everyone in it.",
      },
      {
        icon: "Sprout",
        title: "CULTIVATE, NOT EXTRACT",
        description:
          "I'd rather work with you for years than sell you something once. It has to be good for the land and for the people on it.",
      },
      {
        icon: "Scale",
        title: "HONESTY BEFORE SALES",
        description:
          "If I'm not the right person, I'll tell you. Same if there's a simpler, cheaper way to do it.",
      },
      {
        icon: "Hammer",
        title: "HANDS IN THE DIRT",
        description:
          "You work with me directly, and I come out to the field. You get a first version fast, then I improve it once your team is using it.",
      },
    ],
    closing: "I'm not neutral about what I build.",
  },

  whatHappensNext: {
    title: "What happens after you get in touch?",
    subtitle: "Here's how it goes.",
    steps: [
      {
        number: "1",
        title: "We reply quickly",
        description: "You get a straight answer, and you know what happens next.",
      },
      {
        number: "2",
        title: "If there's a fit, we have a 15-minute chat",
        description: "We work out what's really holding you up and the smallest useful thing to do about it.",
      },
      {
        number: "3",
        title: "If you need a plan, we run a Discovery Sprint",
        description: "It takes as long as it needs, and you keep the costed plan.",
      },
      {
        number: "4",
        title: "We build version one and improve it together",
        description: "",
      },
    ],
    cta: "Let's start the conversation",
    ctaButton: "Let's talk",
  },

  footer: {
    cta: "What are you building?",
    ctaButton: "Let's talk",
    copyright:
      "Cultivo Labs. Tech for projects that care for land, people and communities. Colombia, working worldwide.",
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
      locationSecondary: "Worldwide",
    },
    quickLinks: [
      { label: "Home", href: "#hero" },
      { label: "What we build", href: "#services" },
      { label: "Who we work with", href: "#who-we-help" },
      { label: "Semillero", href: "#semillero" },
      { label: "Projects", href: "#projects" },
      { label: "Our family", href: "/family" },
      { label: "How to start", href: "#partnerships" },
    ],
    quickLinksTitle: "Navigation",
    contactTitle: "Contact",
    socialTitle: "Follow",
  },

  chat: {
    title: "Cultivo Labs Assistant",
    placeholder: "Type your message...",
    sendButton: "Send",
    welcomeMessage:
      "Hi! I'm the Cultivo Labs assistant. Tell me what you're building and I'll help however I can.",
    contextualGreetings: {
      general:
        "Hi! I'm the Cultivo Labs assistant. Tell me what you're building and I'll help however I can.",
      booking:
        "We can set up a 15-minute call with Paul. Tell me a bit about what you're working on and I'll get it ready.",
      story:
        "Paul is a startup co-founder who has shipped products to 70+ countries and built the full platform for a biotech and vertical farming project. You work directly with us. What would you like to know?",
      service:
        "You're looking at {service}. What would you like to know?",
      partnership:
        "So you're thinking about working together. Is it a project or an innovation? Tell me a bit about it and I'll take it from there.",
      partnershipNamed:
        "You're looking at the {partnership} step. Tell me a bit about what you have in mind and I'll explain how it works.",
      project:
        "You were looking at our work on {project}. What are you building? Tell us and we'll see if something similar would work for you.",
      qualification:
        "Happy to see if there's a fit. Tell me a little about what you're building.",
      qualificationSector:
        "You're looking at {sector}. Tell me a little about what you're building and we'll see if there's a fit.",
      impact:
        "Good to meet someone building with a purpose. Tell me about it and I'll help however I can.",
      formFallback: "Prefer a quick call with Paul? Share your details.",
    },
  },

  contactForm: {
    title: "Book a 15-minute project chat",
    subtitle: "Give me the basics and I'll come prepared.",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@email.com",
    whatsappLabel: "WhatsApp (optional)",
    whatsappPlaceholder: "+1 555 123 4567",
    projectTypeLabel: "What kind of project do you have in mind?",
    projectTypes: [
      "Software or platform",
      "Data, knowledge or AI system",
      "Proof, impact tracking or MRV",
      "Startup or investment readiness",
      "Semillero: I have a project",
      "Semillero: I have an innovation",
      "Not sure, I need guidance",
      "Other",
    ],
    descriptionLabel: "Tell me briefly about your project",
    descriptionPlaceholder: "What are you building? What would a good outcome look like?",
    submitButton: "Request 15-minute chat",
    chatPrompt: "Prefer to start in chat first? Use the assistant.",
  },

};
