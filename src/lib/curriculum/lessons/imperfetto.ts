import { ex, q, verb } from "../build";
import type { Lesson } from "../types";

export const imperfetto: Lesson = {
  slug: "imperfetto",
  order: 3,
  nameIt: "Imperfetto",
  nameEn: "Imperfect",
  tagline: "The unfinished past: habits, descriptions, age, weather, and what was already going on.",
  image: "/illustrations/finestra.jpg",
  alt: "Watercolor of a Tuscan window, a table with bread and olives, and soft afternoon light",
  overview: [
    "The imperfetto does not tell you that something finished. It tells you what things were like, what used to happen, and what was already in progress when something else occurred. English spreads this across “used to”, “would” (the habitual kind), and “was …-ing”.",
    "It is the easy irregular tense. Drop -re from the infinitive and add one set of endings for almost every verb. Essere, fare, dire, and bere are the ones that refuse. Avere, which is wild in the present, is calm here: avevo.",
  ],
  uses: [
    {
      title: "What used to happen",
      body: [
        "Habits with no single date. Signal words: da piccolo, da bambina, di solito, sempre, ogni estate, spesso, mentre, a quei tempi.",
      ],
      examples: [
        ex("D’estate mangiavamo fuori.", "In the summer we used to eat outside."),
        ex("Da piccola parlavo solo dialetto.", "As a little girl I only spoke dialect."),
      ],
    },
    {
      title: "Description and scene-setting",
      body: [
        "Age, time, weather, feelings as a backdrop, what a place was like. These are not events. They are the room the events walk into.",
      ],
      examples: [
        ex("Erano le otto e pioveva.", "It was eight o’clock and it was raining."),
        ex("La casa era piccola, ma aveva un giardino.", "The house was small, but it had a garden."),
      ],
    },
    {
      title: "An action already in progress",
      body: [
        "Mentre plus the imperfetto, and the interrupting event in the passato prossimo. This pairing is the heart of Italian past-tense storytelling.",
      ],
      examples: [
        ex("Mentre cucinavo, è arrivata Giulia.", "While I was cooking, Giulia arrived."),
        ex("Dormivamo quando ha suonato il telefono.", "We were sleeping when the phone rang."),
      ],
    },
    {
      title: "Polite softening",
      body: [
        "Volevo un caffè and potevi aiutarmi feel softer than voglio and puoi, the way English “I was wondering” is softer than “I want”. You have not shifted the event into the past. You have lowered the volume.",
      ],
      examples: [
        ex("Volevo chiedere un’informazione.", "I wanted to ask for some information."),
      ],
    },
  ],
  formation: [
    {
      title: "One set of endings",
      body: [
        "Take the infinitive, drop -re, add: -vo, -vi, -va, -vamo, -vate, -vano.",
        "parlare → parla- → parlavo. credere → crede- → credevo. dormire → dormi- → dormivo. finire → fini- → finivo. The -isc- of finire does not appear in the imperfect.",
        "Noi is -vamo, not -vavamo. The stress falls on the ending: par-LA-vo, par-la-VA-mo.",
        "Verbs in -care and -gare do not need h here, because the ending starts with v, not e or i: cercavo, pagavo.",
      ],
    },
  ],
  regularIntro: [
    "If you can say the infinitive, you can build these. Listen for the -vo / -va music. It is the same for -are, -ere, and -ire.",
  ],
  regulars: [
    verb(
      "parlare",
      "to speak",
      ["io", "parlavo", "tu", "parlavi", "lui / lei", "parlava", "noi", "parlavamo", "voi", "parlavate", "loro", "parlavano"],
      ex("Parlavamo per ore.", "We used to talk for hours."),
      "Model for every regular verb. The stem is the infinitive minus -re.",
    ),
    verb(
      "prendere",
      "to take",
      ["io", "prendevo", "tu", "prendevi", "lui / lei", "prendeva", "noi", "prendevamo", "voi", "prendevate", "loro", "prendevano"],
      ex("Prendevo sempre il treno.", "I always used to take the train."),
      "Regular here, even though the participle is preso. Do not mix prendevo (used to take) with ho preso (took).",
    ),
    verb(
      "dormire",
      "to sleep",
      ["io", "dormivo", "tu", "dormivi", "lui / lei", "dormiva", "noi", "dormivamo", "voi", "dormivate", "loro", "dormivano"],
      ex("Dormivo con la finestra aperta.", "I used to sleep with the window open."),
    ),
    verb(
      "finire",
      "to finish",
      ["io", "finivo", "tu", "finivi", "lui / lei", "finiva", "noi", "finivamo", "voi", "finivate", "loro", "finivano"],
      ex("Finivamo tardi.", "We used to finish late."),
      "No -isc- in the imperfect. Capivo, preferivo, pulivo.",
    ),
    verb(
      "avere",
      "to have",
      ["io", "avevo", "tu", "avevi", "lui / lei", "aveva", "noi", "avevamo", "voi", "avevate", "loro", "avevano"],
      ex("Avevo fame.", "I was hungry."),
      "Regular in the imperfect. The present (ho, hai, ha…) does not predict this, and that is a relief.",
    ),
  ],
  irregularIntro: [
    "Four verbs are worth knowing as exceptions. Their stems are not the infinitive minus -re. Everything else you meet at this level is regular.",
  ],
  irregulars: [
    verb(
      "essere",
      "to be",
      ["io", "ero", "tu", "eri", "lui / lei", "era", "noi", "eravamo", "voi", "eravate", "loro", "erano"],
      ex("Era una giornata bellissima.", "It was a beautiful day."),
      "There is no “esserevo”. Ero, eri, era is its own little song. C’era / c’erano (there was / there were) comes from here.",
    ),
    verb(
      "fare",
      "to do",
      ["io", "facevo", "tu", "facevi", "lui / lei", "faceva", "noi", "facevamo", "voi", "facevate", "loro", "facevano"],
      ex("Cosa facevi da piccolo?", "What did you used to do as a kid?"),
      "Stem face-, not fa-. Same stem family as dire and bere.",
    ),
    verb(
      "dire",
      "to say",
      ["io", "dicevo", "tu", "dicevi", "lui / lei", "diceva", "noi", "dicevamo", "voi", "dicevate", "loro", "dicevano"],
      ex("Dicevi sempre di sì.", "You always used to say yes."),
      "Not direvo. The participle remains detto; dicevo is only the imperfect.",
    ),
    verb(
      "bere",
      "to drink",
      ["io", "bevevo", "tu", "bevevi", "lui / lei", "beveva", "noi", "bevevamo", "voi", "bevevate", "loro", "bevevano"],
      ex("Bevevamo il caffè in piedi.", "We used to drink coffee standing up."),
      "From the old infinitive bevere. Porre and tradurre follow the same idea: ponevo, traducevo.",
    ),
  ],
  pitfalls: [
    {
      title: "Do not use the imperfetto for a counted, finished event",
      body: [
        "Ieri prendevo il treno sounds like “yesterday I was in the habit of taking the train” or “I was taking the train”, not “I took it”. Ieri ho preso il treno is the finished trip.",
      ],
    },
    {
      title: "Age, clock, and weather",
      body: [
        "Avevo vent’anni. Erano le tre. Faceva caldo. These are almost never passato prossimo unless you are reporting a sudden change that then ended.",
      ],
      examples: [
        ex("Quando ci siamo conosciuti, avevi i capelli lunghi.", "When we met, you had long hair."),
      ],
    },
  ],
  remember:
    "If you can draw the scene but not put a pin on the moment it ended, it is probably the imperfetto. Pin it, and you need the passato prossimo.",
  checks: [
    q(
      "im-1",
      "While I was reading, Luca arrived.",
      [
        "Mentre leggevo, Luca è arrivato.",
        "Mentre ho letto, Luca arrivava.",
        "Mentre leggevo, Luca arrivava.",
        "Mentre ho letto, Luca è arrivato.",
      ],
      "The ongoing frame is imperfetto (leggevo). The interruption that finishes is passato prossimo (è arrivato). Arrivare also takes essere.",
      "Mentre leggevo, Luca è arrivato.",
    ),
    q(
      "im-2",
      "Imperfetto of essere, for io?",
      ["ero", "sono stato", "esserevo", "ero stato"],
      "Ero. Sono stato is the passato prossimo. There is no esserevo.",
    ),
    q(
      "im-3",
      "Which verb is regular in the imperfetto?",
      ["avere", "essere", "dire", "fare"],
      "Avevo is regular. Essere, fare, dire, and bere are the common exceptions.",
    ),
    q(
      "im-4",
      "Da bambina ___ il gelato ogni giorno.",
      ["mangiavo", "ho mangiato", "mangio", "mangerò"],
      "A childhood habit with no single date is imperfetto. Ho mangiato would be one finished act of eating.",
      "mangiavo",
    ),
    q(
      "im-5",
      "Volevo un’informazione is usually…",
      [
        "a softer way to ask, not a story about yesterday",
        "the passato prossimo of volere",
        "a future plan",
        "incorrect, because volere cannot be imperfect",
      ],
      "The imperfect of volere, potere, and dovere often softens a request in the present moment. The passato prossimo would be ho voluto.",
    ),
  ],
};
