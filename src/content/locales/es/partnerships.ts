import type { SiteContent } from "../../types";

export const esPartnershipsContent: Pick<
  SiteContent,
  "partnershipsTitle" | "partnershipsSubtitle" | "partnerships" | "partnershipsExtras"
> = {
  partnershipsTitle: "Formas de trabajar juntos",
  partnershipsSubtitle:
    "Empieza con una conversación. Después hay tres pasos, y acordamos contigo el alcance y el precio de cada uno antes de empezar.",
  partnershipsExtras: {
    missionLine:
      "¿Es un proyecto con propósito o una innovación para Semillero? Si el encaje es bueno, los términos se pueden ajustar.",
    missionCta: "Cuéntamelo",
  },
  partnerships: [
    {
      name: "Sprint de descubrimiento",
      tagline: "1 · Empieza aquí",
      description:
        "Primero hablamos gratis sobre tu objetivo. Si tiene sentido hacer un sprint, paso con tu equipo el tiempo que haga falta, acordado antes de empezar, y vemos qué tienes, qué falta y qué construir primero. Te llevas un plan con costos, y es tuyo.",
      terms: "Precio fijo, acordado contigo después de esa primera conversación.",
      idealFor: ["Proyectos con IP, tierra o datos que proteger", "Cualquiera que no sepa qué construir primero"],
      icon: "Hourglass",
      modal: {
        whatItMeans:
          "Empieza con una llamada gratis, para entender qué quieres lograr. Si tiene sentido hacer un sprint, es un trabajo corto: reviso tu arquitectura, veo cómo proteger tu IP y defino el alcance del desarrollo. Todo eso pasa antes de que alguien escriba código de producción.",
        whyItMatters:
          "La mayoría de los proyectos se tuercen porque el inicio fue vago. La llamada no te cuesta nada y nos dice a los dos si hay encaje. Después del sprint tienes un plan con costos que puedes defender, sabes qué construir primero y no quedas atado a nada abierto.",
        whatsIncluded: [
          "Una primera llamada gratis para entender tu objetivo y calcular el tamaño del sprint",
          "Un mapa de tu arquitectura: qué tienes, qué falta, qué construir",
          "Cómo proteger tu IP y tus protocolos, y quién puede ver qué",
          "El primer desarrollo más pequeño que ya sería útil",
          "Un plan de construcción con fases, tiempos y precio",
        ],
        idealFit: [
          "Proyectos con IP, tierra o datos que proteger",
          "Fundadores que quieren un plan antes de comprometerse con un desarrollo grande",
          "Equipos que necesitan números reales para que les aprueben el presupuesto",
        ],
        typicalOutcome:
          "Un documento: un plan claro y con costos que puedes llevar a cabo conmigo o con quien quieras.",
      },
    },
    {
      name: "Construcción",
      tagline: "2 · La primera versión",
      description:
        "Construyo la primera versión a partir del plan. Puede ser software o una plataforma, un sistema de datos e IA, o el registro que demuestra tu impacto. Luego mejora a medida que la gente la usa.",
      terms: "Precio fijo, acordado contigo antes de empezar.",
      idealFor: ["Equipos con un plan o una especificación clara"],
      icon: "Briefcase",
      imageUrl: "/landing/photos/partnerships/standard-project.jpg",
      modal: {
        whatItMeans:
          "Construyo la primera versión de lo que planeamos en el sprint. El alcance, el cronograma y un precio fijo se acuerdan contigo antes de empezar.",
        whyItMatters:
          "Sabes qué recibes, cuándo y cuánto cuesta. El precio es fijo, así que la factura no crece a mitad de camino.",
        whatsIncluded: [
          "Construido a partir del plan acordado en el sprint",
          "Avances que puedes ver y probar mientras construyo",
          "Construcción, pruebas y lanzamiento del alcance acordado",
          "Documentación y una entrega bien hecha",
          "Un periodo corto después del lanzamiento para corregir y ajustar",
        ],
        idealFit: [
          "Equipos que terminaron un sprint o ya tienen una especificación clara",
          "Proyectos donde lo que más importa es tener una primera versión funcionando",
          "Organizaciones listas para pagar por hacerlo bien",
        ],
        typicalOutcome:
          "Una primera versión que funciona, documentada y lista para seguir construyendo.",
      },
    },
    {
      name: "Acompañamiento",
      tagline: "3 · Que siga creciendo",
      description:
        "Cuando ya está en marcha, lo mantengo funcionando y lo mejoro mes a mes. En proyectos más grandes, puedo seguir como tu socio tecnológico.",
      terms: "Mensual, acordado contigo. Con 30 días de aviso para ambas partes.",
      idealFor: ["Equipos con un sistema en uso del que dependen"],
      icon: "TrendingUp",
      imageUrl: "/landing/photos/partnerships/partnership-options.jpg",
      modal: {
        whatItMeans:
          "Un acuerdo mensual para mantener tu sistema funcionando, arreglar lo que falle y sumar lo que tu equipo necesite.",
        whyItMatters:
          "Cuando nadie cuida un sistema, la gente deja de usarlo. Un plan mensual pequeño mantiene el tuyo útil mientras cambian tu trabajo y tu equipo.",
        whatsIncluded: [
          "Monitoreo y correcciones",
          "Actualizaciones cuando cambian tus protocolos, tus datos o tu equipo",
          "Una revisión periódica de qué funciona y qué no",
          "Pequeñas mejoras cada mes, acordadas con antelación",
          "En proyectos grandes: yo como tu socio tecnológico",
        ],
        idealFit: [
          "Equipos con un sistema en uso del que dependen",
          "Proyectos que siguen creciendo después de la primera versión",
          "Fundadores que quieren un socio técnico sin contratar a alguien a tiempo completo",
        ],
        typicalOutcome:
          "Un sistema que sigue el ritmo de tu trabajo, y una persona que lo conoce a fondo.",
      },
    },
  ],
};
