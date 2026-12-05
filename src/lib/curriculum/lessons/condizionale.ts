import { ex, q, verb } from "../build";
import type { Lesson } from "../types";

export const condizionale: Lesson = {
  slug: "condizionale",
  order: 5,
  nameIt: "Condizionale presente",
  nameEn: "Present conditional",
  tagline: "Would, could, should — and the polite voice of Italian.",
  image: "/illustrations/gelato.jpg",
  alt: "Watercolor of a bright Italian gelato counter with many colorful scoops",
  overview: [
    "The condizionale is how you ask for something without grabbing it. Vorrei un caffè is not a tense about the future of wanting. It is courtesy. The same form gives you advice (dovresti), possibility (potrei), wishes (mangerei volentieri), and the result half of a hypothetical.",
    "The stems are exactly the future stems. Only the endings change. If parlerò is in your ear, parlerei is one step away.",
  ],
  uses: [
    {
      title: "Polite requests",
      body: [
        "Vorrei, potresti, potrebbe, mi direbbe. This is the register of bars, shops, and strangers. Voglio un caffè is grammatical and can sound blunt.",
      ],
      examples: [
        ex("Vorrei un gelato al pistacchio.", "I would like a pistachio gelato."),
        ex("Potrebbe ripetere, per favore?", "Could you repeat, please?"),
      ],
    },
    {
      title: "Advice and soft obligation",
      body: [
        "Dovere in the conditional is “should”. Potere is “could”. Volere is “would like”, which is weaker than “want”.",
      ],
      examples: [
        ex("Dovresti dormire.", "You should sleep."),
        ex("Potremmo prendere un taxi.", "We could take a taxi."),
      ],
    },
    {
      title: "Hypothetical results, and reported futures",
      body: [
        "In a present-time hypothetical, the result is conditional: Se avessi tempo, verrei — the “if” clause wants the congiuntivo imperfetto, which this course only points at. You can already use the result half.",
        "When you report what someone said about the future, the future often steps back into the conditional. Ha detto che sarebbe arrivata in ritardo.",
      ],
      examples: [
        ex("Al tuo posto, io non ci andrei.", "If I were you, I wouldn’t go."),
        ex("Ha detto che verrebbe dopo cena.", "She said she would come after dinner."),
      ],
    },
    {
      title: "A rumor, or a guess you are not swearing to",
      body: [
        "Secondo il giornale, il museo sarebbe chiuso. You are passing the information on, not certifying it. Similar to the future-as-guess, but more second-hand.",
      ],
      examples: [
        ex("Secondo me, sarebbe meglio partire presto.", "In my opinion, it would be better to leave early."),
      ],
    },
  ],
  formation: [
    {
      title: "Future stem, conditional endings",
      body: [
        "Endings: -ei, -esti, -ebbe, -emmo, -este, -ebbero.",
        "parlare → parlerei, parleresti, parlerebbe, parleremmo, parlereste, parlerebbero.",
        "prendere → prenderei. dormire → dormirei. finire → finirei. cercare → cercherei. mangiare → mangerei.",
        "Irregular stems do not change from the future: sarei, avrei, andrei, farei, verrei, vorrei, potrei, dovrei, saprei, vedrei, berrei, direi, rimarrei.",
        "Noi -emmo has a double m. Loro -ebbero is the long one. Do not borrow the future’s -anno.",
      ],
    },
  ],
  regularIntro: [
    "Same four families as the future. Listen for -ei and -ebbe — they are the sound of “would”.",
  ],
  regulars: [
    verb(
      "parlare",
      "to speak",
      ["io", "parlerei", "tu", "parleresti", "lui / lei", "parlerebbe", "noi", "parleremmo", "voi", "parlereste", "loro", "parlerebbero"],
      ex("Ne parlerei volentieri.", "I would gladly talk about it."),
      "Future stem parler- plus conditional endings. Not parlarerei.",
    ),
    verb(
      "prendere",
      "to take",
      ["io", "prenderei", "tu", "prenderesti", "lui / lei", "prenderebbe", "noi", "prenderemmo", "voi", "prendereste", "loro", "prenderebbero"],
      ex("Io prenderei il treno.", "I would take the train."),
    ),
    verb(
      "dormire",
      "to sleep",
      ["io", "dormirei", "tu", "dormiresti", "lui / lei", "dormirebbe", "noi", "dormiremmo", "voi", "dormireste", "loro", "dormirebbero"],
      ex("Dormirei tutto il giorno.", "I would sleep all day."),
    ),
    verb(
      "finire",
      "to finish",
      ["io", "finirei", "tu", "finiresti", "lui / lei", "finirebbe", "noi", "finiremmo", "voi", "finireste", "loro", "finirebbero"],
      ex("Finirei prima, se potessi.", "I would finish earlier, if I could."),
      "No -isc-. The se potessi half is congiuntivo imperfetto; the finirei half is what you are learning here.",
    ),
  ],
  irregularIntro: [
    "These are the future stems again. Vorrei, potrei, and dovrei will do more social work than the rest of the tense combined.",
  ],
  irregulars: [
    verb(
      "essere",
      "to be",
      ["io", "sarei", "tu", "saresti", "lui / lei", "sarebbe", "noi", "saremmo", "voi", "sareste", "loro", "sarebbero"],
      ex("Sarebbe perfetto.", "It would be perfect."),
      "Stem sar- + ei. Sarebbe is the form in sarebbe meglio (it would be better).",
    ),
    verb(
      "avere",
      "to have",
      ["io", "avrei", "tu", "avresti", "lui / lei", "avrebbe", "noi", "avremmo", "voi", "avreste", "loro", "avrebbero"],
      ex("Avrei bisogno di aiuto.", "I would need help."),
      "Avrei bisogno di is a set phrase. You do not need a second verb.",
    ),
    verb(
      "volere",
      "to want",
      ["io", "vorrei", "tu", "vorresti", "lui / lei", "vorrebbe", "noi", "vorremmo", "voi", "vorreste", "loro", "vorrebbero"],
      ex("Vorrei un tavolo fuori.", "I would like a table outside."),
      "The polite want. Vorremmo is “we would like”.",
    ),
    verb(
      "potere",
      "can",
      ["io", "potrei", "tu", "potresti", "lui / lei", "potrebbe", "noi", "potremmo", "voi", "potreste", "loro", "potrebbero"],
      ex("Potresti aprire la finestra?", "Could you open the window?"),
      "Potrebbe is the formal you. Potresti is the familiar you.",
    ),
    verb(
      "dovere",
      "must / should",
      ["io", "dovrei", "tu", "dovresti", "lui / lei", "dovrebbe", "noi", "dovremmo", "voi", "dovreste", "loro", "dovrebbero"],
      ex("Dovresti provare la pizza bianca.", "You should try the white pizza."),
      "Advice, not a hard order. A hard order is the imperativo, next chapter.",
    ),
    verb(
      "andare",
      "to go",
      ["io", "andrei", "tu", "andresti", "lui / lei", "andrebbe", "noi", "andremmo", "voi", "andreste", "loro", "andrebbero"],
      ex("Io non ci andrei.", "I wouldn’t go there."),
      "Stem andr-. Ci andrei uses ci for “there”.",
    ),
  ],
  pitfalls: [
    {
      title: "Conditional is not the future",
      body: [
        "Parlerò = I will speak. Parlerei = I would speak. The endings do not overlap if you listen: -ò versus -ei, -à versus -ebbe, -anno versus -ebbero.",
      ],
    },
    {
      title: "Courtesy is not past tense",
      body: [
        "Vorrei does not mean “I wanted” (volevo, or ho voluto). It means “I would like”, said about now.",
      ],
    },
  ],
  remember:
    "Future stem, new endings: -ei, -esti, -ebbe, -emmo, -este, -ebbero. Memorize vorrei, potrei, dovrei, sarebbe as chunks.",
  checks: [
    q(
      "co-1",
      "At a café, the polite way to order:",
      ["Vorrei un caffè.", "Voglio un caffè, only this is correct.", "Volevo un caffè ieri.", "Vorrò un caffè."],
      "Vorrei is the conditional of volere and the normal polite order. Voglio is grammatical but blunt. Volevo can also soften a request, but it is the imperfect, not the conditional. Vorrò is a real future.",
      "Vorrei un caffè.",
    ),
    q(
      "co-2",
      "Conditional of essere, lui/lei?",
      ["sarebbe", "sarà", "era", "sarei"],
      "Sarebbe. Sarà is the future. Era is the imperfect. Sarei is io.",
    ),
    q(
      "co-3",
      "Which ending belongs to the conditional, not the future?",
      ["-ebbero", "-anno", "-ò", "-emo"],
      "Loro conditional is -ebbero (parlerebbero). Loro future is -anno (parleranno).",
    ),
    q(
      "co-4",
      "“You should rest” to a friend.",
      ["Dovresti riposarti.", "Devi riposarti, the only option.", "Dovrai riposarti, as advice.", "Dovevi riposarti, meaning should."],
      "Dovresti is should. Devi is must. Dovrai is you will have to. Dovevi is you were supposed to, looking backward.",
      "Dovresti riposarti.",
    ),
    q(
      "co-5",
      "The conditional reuses which stems?",
      [
        "the same stems as the futuro semplice",
        "the same stems as the imperfetto",
        "the past participles",
        "only infinitives",
      ],
      "Parler-, sar-, avr-, andr-, verr-, vorr- are shared. Change the ending, not the stem.",
    ),
  ],
};
