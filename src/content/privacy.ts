import type { Locale } from "./types";

// DRAFT for legal review. Written from Ley 1581 de 2012 (arts. 12, 14, 15) and
// Decreto 1377 de 2013 (arts. 7, 13). Keep it true: if the site starts storing
// chats, or changes AI or email provider, change this text and the version.
export const PRIVACY_VERSION = "2026-12-23";

export interface PrivacySection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export interface PrivacyContent {
  title: string;
  status: string;
  intro: string;
  sections: PrivacySection[];
  whatsappCta: string;
}

const es: PrivacyContent = {
  title: "Política de privacidad",
  status: "Versión del 23 de diciembre de 2026. En revisión legal.",
  intro:
    "Uso tus datos para responderte y para preparar una conversación contigo. No los vendo ni los uso para publicidad.",
  sections: [
    {
      title: "Quién responde por tus datos",
      paragraphs: [
        "Paul Ronayne, de Cultivo Labs, en Envigado, Antioquia, Colombia. Me puedes escribir por WhatsApp al {whatsapp}. Yo mismo atiendo todo lo relacionado con tus datos.",
      ],
    },
    {
      title: "Qué datos recibo",
      items: [
        "En el formulario: tu nombre, tu correo, tu WhatsApp si lo das, el tipo de proyecto y lo que me cuentes.",
        "Si dejas tus datos dentro del chat: tu nombre, tu correo y el texto de esa conversación.",
        "Si me escribes por WhatsApp: tu número y tus mensajes, con las condiciones de WhatsApp.",
      ],
    },
    {
      title: "Cómo funciona el chat",
      paragraphs: [
        "En el chat responde una inteligencia artificial, no una persona. Para responder, tus mensajes, tu idioma, tu zona horaria y la página donde estás pasan por OpenRouter y por el proveedor del modelo, que normalmente es Google. Si ese modelo falla, puede responder otro, Qwen.",
        "El sitio no guarda tus chats en una base de datos. Si no dejas tus datos, yo no veo la conversación. Esos proveedores pueden conservar registros según sus propias condiciones.",
        "No escribas en el chat contraseñas, datos de salud ni información confidencial de tu proyecto.",
      ],
    },
    {
      title: "Para qué los uso",
      items: [
        "Responder tu mensaje y coordinar una llamada.",
        "Entender tu proyecto y ver si te puedo ayudar.",
        "Darle seguimiento a esa conversación.",
      ],
    },
    {
      title: "Quién más los procesa",
      paragraphs: [
        "Uso servicios de otras empresas: Vercel aloja el sitio, Formspree recibe el formulario, guarda una copia y me lo manda por correo, y OpenRouter y los proveedores de modelos hacen funcionar el chat. Algunos están fuera de Colombia, por ejemplo en Estados Unidos.",
      ],
    },
    {
      title: "Cookies y navegador",
      paragraphs: [
        "El sitio no usa cookies de publicidad ni de analítica. Tu navegador recuerda el idioma que elegiste.",
      ],
    },
    {
      title: "Cuánto tiempo los guardo",
      paragraphs: [
        "Hasta 12 meses después de nuestro último contacto. Si trabajamos juntos, mientras dure el trabajo y lo que exija la ley. Puedes pedirme que los borre antes.",
      ],
    },
    {
      title: "Tus derechos",
      items: [
        "Conocer, actualizar y corregir tus datos.",
        "Pedir prueba de la autorización que me diste.",
        "Saber cómo he usado tus datos.",
        "Retirar tu autorización o pedir que los borre.",
        "Presentar una queja ante la Superintendencia de Industria y Comercio (SIC), después de haberme hecho el reclamo.",
        "Ver tus datos gratis.",
      ],
    },
    {
      title: "Cómo pedirlo",
      paragraphs: [
        "Escríbeme por WhatsApp al {whatsapp} y dime qué necesitas. Las consultas las respondo en máximo 10 días hábiles, y los reclamos en máximo 15. Si necesito más tiempo, te digo por qué: hasta 5 días hábiles más para consultas y 8 para reclamos.",
      ],
    },
    {
      title: "Menores de edad",
      paragraphs: ["Este sitio es para adultos. Si eres menor de 18 años, no dejes tus datos aquí."],
    },
  ],
  whatsappCta: "Escríbeme por WhatsApp",
};

const en: PrivacyContent = {
  title: "Privacy policy",
  status: "Version of 23 December 2026. Under legal review.",
  intro:
    "I use your details to reply to you and to prepare a conversation with you. I don't sell them or use them for advertising.",
  sections: [
    {
      title: "Who is responsible for your data",
      paragraphs: [
        "Paul Ronayne, of Cultivo Labs, in Envigado, Antioquia, Colombia. You can message me on WhatsApp at {whatsapp}. I handle everything about your data myself.",
      ],
    },
    {
      title: "What I receive",
      items: [
        "From the form: your name, your email, your WhatsApp if you give it, the type of project and what you tell me.",
        "If you leave your details inside the chat: your name, your email and the text of that conversation.",
        "If you message me on WhatsApp: your number and your messages, under WhatsApp's own terms.",
      ],
    },
    {
      title: "How the chat works",
      paragraphs: [
        "An artificial intelligence answers in the chat, not a person. To answer, your messages, your language, your time zone and the page you are on go through OpenRouter and the model's provider, which is normally Google. If that model fails, another one, Qwen, may answer.",
        "The site does not store your chats in a database. If you don't leave your details, I don't see the conversation. Those providers may keep records under their own terms.",
        "Please don't type passwords, health data or confidential project information into the chat.",
      ],
    },
    {
      title: "What I use it for",
      items: [
        "Replying to your message and arranging a call.",
        "Understanding your project and seeing whether I can help.",
        "Following up on that conversation.",
      ],
    },
    {
      title: "Who else processes it",
      paragraphs: [
        "I use other companies' services: Vercel hosts the site, Formspree receives the form, keeps a copy and sends it to me by email, and OpenRouter and the model providers run the chat. Some are outside Colombia, for example in the United States.",
      ],
    },
    {
      title: "Cookies and your browser",
      paragraphs: [
        "The site uses no advertising or analytics cookies. Your browser remembers the language you chose.",
      ],
    },
    {
      title: "How long I keep it",
      paragraphs: [
        "Up to 12 months after our last contact. If we work together, for as long as the work lasts and the law requires. You can ask me to delete it sooner.",
      ],
    },
    {
      title: "Your rights",
      items: [
        "See, update and correct your data.",
        "Ask for proof of the permission you gave me.",
        "Know how I have used your data.",
        "Withdraw your permission or ask me to delete your data.",
        "Complain to Colombia's data protection authority, the Superintendencia de Industria y Comercio (SIC), after raising it with me first.",
        "See your data free of charge.",
      ],
    },
    {
      title: "How to ask",
      paragraphs: [
        "Message me on WhatsApp at {whatsapp} and tell me what you need. I answer requests to see your data within 10 working days, and complaints within 15. If I need longer I'll tell you why: up to 5 more working days for requests and 8 for complaints.",
      ],
    },
    {
      title: "Under 18s",
      paragraphs: ["This site is for adults. If you are under 18, please don't leave your details here."],
    },
  ],
  whatsappCta: "Message me on WhatsApp",
};

/** Portuguese is hidden, so it reads the Spanish text. */
export const PRIVACY: Record<Locale, PrivacyContent> = { es, en, pt: es };
