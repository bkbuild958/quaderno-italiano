import { ex, q, ref, verb } from "../build";
import type { Lesson } from "../types";

export const futuro: Lesson = {
  slug: "futuro",
  order: 4,
  nameIt: "Futuro semplice",
  nameEn: "Simple future",
  tagline: "Predictions, promises, and the very Italian habit of guessing about right now.",
  image: "/illustrations/venezia.jpg",
  alt: "Watercolor of a gondola prow looking down a bright Venice canal",
  overview: [
    "A plan with a ticket and a time is often present: domani parto. The futuro is what you use when you are predicting, promising, threatening a deadline, or simply not sure. It also does a job English gives to “must” or “probably”: Saranno le tre — it’s probably three.",
    "The endings are shared. What changes is the stem. Regular -are verbs switch their a to e (parlare → parler-). Regular -ere and -ire keep the infinitive minus -e. A cluster of common verbs uses a shorter, older stem: sar-, avr-, andr-, verr-, vorr-.",
  ],
  uses: [
    {
      title: "Prediction and promise",
      body: [
        "Something that is not a fixed appointment. Weather guesses, what you think will happen, and promises you are making now.",
      ],
      examples: [
        ex("Domani pioverà.", "Tomorrow it will rain."),
        ex("Ti scriverò stasera.", "I’ll write to you this evening."),
      ],
    },
    {
      title: "A guess about the present",
      body: [
        "This surprises English speakers. The future can mean “I bet that, right now…”. The time is not the future. The certainty is.",
      ],
      examples: [
        ex("Che ore sono? — Saranno le tre.", "What time is it? — It must be about three."),
        ex("Marco non c’è. Sarà in ritardo.", "Marco isn’t here. He’s probably late."),
      ],
    },
    {
      title: "When the present is better",
      body: [
        "Scheduled, decided, on the calendar: the present. Domani ho una visita. Il treno parte alle nove. Use the future when the outcome is still a forecast.",
      ],
      examples: [
        ex("Il treno parte alle nove.", "The train leaves at nine."),
        ex("Forse partirò più tardi.", "Maybe I’ll leave later."),
      ],
    },
  ],
  formation: [
    {
      title: "Endings, then the stem",
      body: [
        "Endings for every verb: -ò, -ai, -à, -emo, -ete, -anno. The accents on -ò and -à matter: parlerò is not the noun “parlero”, and sarà is not sara.",
        "-are drops a and uses e: parlare → parlerò, parlerai, parlerà, parleremo, parlerete, parleranno.",
        "-ere and -ire: drop final -e. prendere → prenderò. dormire → dormirò. finire → finirò. No -isc-.",
        "Spelling: hard c/g needs h before the new e. cercare → cercherò. pagare → pagherò. Verbs in -ciare / -giare drop i: mangiare → mangerò. cominciare → comincerò.",
      ],
    },
  ],
  regularIntro: [
    "Hear the shared endings. The only moving part in this group is the stem vowel of -are verbs, and the h that protects c and g.",
  ],
  regulars: [
    verb(
      "parlare",
      "to speak",
      ["io", "parlerò", "tu", "parlerai", "lui / lei", "parlerà", "noi", "parleremo", "voi", "parlerete", "loro", "parleranno"],
      ex("Ne parleremo domani.", "We’ll talk about it tomorrow."),
      "The a of -are becomes e. This is the model for cantare, lavorare, arrivare (arriverò — the auxiliary question belongs to the past, not here).",
    ),
    verb(
      "cercare",
      "to look for",
      ["io", "cercherò", "tu", "cercherai", "lui / lei", "cercherà", "noi", "cercheremo", "voi", "cercherete", "loro", "cercheranno"],
      ex("Ti cercherò in stazione.", "I’ll look for you at the station."),
      "Ch keeps the c hard before e. Pagare → pagherò.",
    ),
    verb(
      "prendere",
      "to take",
      ["io", "prenderò", "tu", "prenderai", "lui / lei", "prenderà", "noi", "prenderemo", "voi", "prenderete", "loro", "prenderanno"],
      ex("Prenderemo un taxi.", "We’ll take a taxi."),
      "Regular -ere future, even though the participle is preso.",
    ),
    verb(
      "dormire",
      "to sleep",
      ["io", "dormirò", "tu", "dormirai", "lui / lei", "dormirà", "noi", "dormiremo", "voi", "dormirete", "loro", "dormiranno"],
      ex("Stanotte dormirò bene.", "Tonight I’ll sleep well."),
    ),
    verb(
      "finire",
      "to finish",
      ["io", "finirò", "tu", "finirai", "lui / lei", "finirà", "noi", "finiremo", "voi", "finirete", "loro", "finiranno"],
      ex("Finirò entro venerdì.", "I’ll finish by Friday."),
      "No -isc-. Capire → capirò. Preferire → preferirò.",
    ),
  ],
  irregularIntro: [
    "These stems are short and old. Once you know the stem, the endings are the regular ones. The conditional in the next chapter reuses every stem on this page — learn them once.",
  ],
  irregulars: [
    verb(
      "essere",
      "to be",
      ["io", "sarò", "tu", "sarai", "lui / lei", "sarà", "noi", "saremo", "voi", "sarete", "loro", "saranno"],
      ex("Sarà una bella serata.", "It will be a lovely evening."),
      "Stem sar-. Also the “probably” verb: sarà lui.",
    ),
    verb(
      "avere",
      "to have",
      ["io", "avrò", "tu", "avrai", "lui / lei", "avrà", "noi", "avremo", "voi", "avrete", "loro", "avranno"],
      ex("Avrai tempo domani?", "Will you have time tomorrow?"),
      "Stem avr-. Drop the e of avere and contract.",
    ),
    verb(
      "andare",
      "to go",
      ["io", "andrò", "tu", "andrai", "lui / lei", "andrà", "noi", "andremo", "voi", "andrete", "loro", "andranno"],
      ex("Andremo a piedi.", "We’ll walk. / We’ll go on foot."),
      "Stem andr-. Not anderò.",
    ),
    verb(
      "fare",
      "to do",
      ["io", "farò", "tu", "farai", "lui / lei", "farà", "noi", "faremo", "voi", "farete", "loro", "faranno"],
      ex("Cosa farai stasera?", "What will you do this evening?"),
      "Stem far-.",
    ),
    verb(
      "venire",
      "to come",
      ["io", "verrò", "tu", "verrai", "lui / lei", "verrà", "noi", "verremo", "voi", "verrete", "loro", "verranno"],
      ex("Verrò dopo cena.", "I’ll come after dinner."),
      "Stem verr-, with a double r. Volere is vorr-, not a single r.",
    ),
    verb(
      "volere",
      "to want",
      ["io", "vorrò", "tu", "vorrai", "lui / lei", "vorrà", "noi", "vorremo", "voi", "vorrete", "loro", "vorranno"],
      ex("Vorranno restare.", "They will want to stay."),
      "Stem vorr-. The conditional vorrei is this same stem and is more common in daily speech than the future.",
    ),
    verb(
      "potere",
      "can",
      ["io", "potrò", "tu", "potrai", "lui / lei", "potrà", "noi", "potremo", "voi", "potrete", "loro", "potranno"],
      ex("Non potrò venire.", "I won’t be able to come."),
      "Stem potr-.",
    ),
    verb(
      "dovere",
      "must",
      ["io", "dovrò", "tu", "dovrai", "lui / lei", "dovrà", "noi", "dovremo", "voi", "dovrete", "loro", "dovranno"],
      ex("Dovrò partire presto.", "I’ll have to leave early."),
      "Stem dovr-.",
    ),
  ],
  referenceTitle: "More future stems",
  referenceIntro: [
    "Same endings. Only the stem is news. The io form is enough to unlock the other five.",
  ],
  reference: [
    ref("sapere", "to know", "saprò", ex("Lo saprai domani.", "You’ll know tomorrow.")),
    ref("vedere", "to see", "vedrò", ex("Ci vedremo presto.", "We’ll see each other soon.")),
    ref("vivere", "to live", "vivrò", ex("Vivremo vicino al mare.", "We’ll live near the sea.")),
    ref("bere", "to drink", "berrò", ex("Berremo qualcosa dopo.", "We’ll have a drink afterward.")),
    ref("dire", "to say", "dirò", ex("Non dirò niente.", "I won’t say anything.")),
    ref("tenere", "to keep / hold", "terrò", ex("Terrò un posto.", "I’ll save a seat.")),
    ref("rimanere", "to stay", "rimarrò", ex("Rimarrò fino a lunedì.", "I’ll stay until Monday.")),
    ref("stare", "to stay", "starò", ex("Starò attento.", "I’ll be careful.")),
    ref("dare", "to give", "darò", ex("Ti darò l’indirizzo.", "I’ll give you the address.")),
  ],
  pitfalls: [
    {
      title: "Present versus future",
      body: [
        "Domani vado is a decision. Domani andrò is a forecast or a promise that still has air in it. Both are correct. They do not mean the same degree of certainty.",
      ],
    },
    {
      title: "Double consonants",
      body: [
        "Verrò, vorrò, berrò, rimarrò, terrò. The double consonant is the stem, not a decoration. Vorò and verò are not words.",
      ],
    },
  ],
  remember:
    "Endings -ò -ai -à -emo -ete -anno. -are becomes -er-. Irregular stems are shared with the conditional: sar-, avr-, andr-, far-, verr-, vorr-, potr-, dovr-.",
  checks: [
    q(
      "fu-1",
      "Saranno le otto means…",
      [
        "It’s probably eight o’clock.",
        "They will be eight years old, only.",
        "It was eight.",
        "We must leave at eight.",
      ],
      "The future of essere often guesses about the present. Saranno le otto = it must be about eight. Context can also make it a real future, but the classic textbook use is the guess.",
      "Saranno le otto.",
    ),
    q(
      "fu-2",
      "Io form of parlare in the future?",
      ["parlerò", "parlarò", "parlerai", "parlava"],
      "The a becomes e: parlerò. Parlarò keeps the infinitive vowel and is wrong.",
    ),
    q(
      "fu-3",
      "A train that is scheduled to leave at nine.",
      ["Il treno parte alle nove.", "Il treno partirà alle nove, only.", "Il treno partiva alle nove.", "Il treno è partito alle nove."],
      "Timetables and fixed plans prefer the present. The future is possible if you are predicting a delay or an uncertain departure, but the schedule itself is parte.",
    ),
    q(
      "fu-4",
      "Future stem of venire?",
      ["verr-", "venr-", "andr-", "vorr-"],
      "Verrò, verrai, verrà. Vorr- belongs to volere. Andr- belongs to andare.",
    ),
    q(
      "fu-5",
      "Future of cercare, io?",
      ["cercherò", "cercerò", "cercarò", "cerco"],
      "Keep the hard c with ch, and use the -are future vowel e: cercherò.",
    ),
  ],
};
