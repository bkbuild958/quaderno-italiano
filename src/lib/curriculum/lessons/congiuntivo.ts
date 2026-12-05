import { ex, q, verb } from "../build";
import type { Lesson } from "../types";

export const congiuntivo: Lesson = {
  slug: "congiuntivo",
  order: 7,
  nameIt: "Congiuntivo presente",
  nameEn: "Present subjunctive",
  tagline: "The mood after opinion, emotion, doubt, and desire — the verb that follows che.",
  image: "/illustrations/vino.jpg",
  alt: "Watercolor of two friends talking over wine at a small outdoor table",
  overview: [
    "The congiuntivo is a mood, not a time. The present subjunctive sits inside a subordinate clause, usually after che, when the main clause is about wanting, feeling, doubting, or judging rather than reporting a flat fact. Penso che sia tardi. Voglio che tu venga. Sono contenta che ci sia.",
    "Italians do drop it in very casual speech, especially in some regions. Write it, use it with strangers, and you will sound precise. The forms are closer to the indicative than rumors suggest. The irregulars are, once again, the verbs you already know.",
  ],
  uses: [
    {
      title: "After a verb of wanting or needing",
      body: [
        "The subject of the two verbs is different. Voglio dormire is one subject, so you use the infinitive. Voglio che tu dorma is two subjects, so you need che plus the subjunctive. Same pattern with preferire, aspettare, impedire, and the impersonals bisogna che, è necessario che, è meglio che.",
      ],
      examples: [
        ex("Voglio che tu venga.", "I want you to come."),
        ex("Bisogna che partiamo presto.", "We need to leave early. / It’s necessary that we leave early."),
      ],
    },
    {
      title: "Opinion, doubt, and emotion",
      body: [
        "Credo che, penso che, spero che, dubito che, non sono sicuro che, mi dispiace che, sono felice che, ho paura che. The subjunctive marks that you are inside someone’s head, not on a timetable.",
      ],
      examples: [
        ex("Credo che sia chiuso.", "I think it’s closed."),
        ex("Sono felice che tu sia qui.", "I’m happy you’re here."),
      ],
    },
    {
      title: "When you do not use it",
      body: [
        "Certainty and reporting take the indicative. So che è chiuso. È vero che piove. Ha detto che viene. If you know it, you do not wrap it in the subjunctive. Also, when the subject does not change, prefer the infinitive: spero di arrivare, not spero che io arrivi.",
      ],
      examples: [
        ex("So che il treno è in ritardo.", "I know the train is late."),
        ex("Spero di arrivare in tempo.", "I hope to arrive on time."),
      ],
    },
  ],
  formation: [
    {
      title: "Regular endings",
      body: [
        "-are flips toward i: parli, parli, parli, parliamo, parliate, parlino. Io, tu, and lui/lei are identical. Noi matches the indicative. Voi is -iate.",
        "-ere and -ire flip toward a: prenda, creda, dorma, finisca. Again io, tu, and lui/lei match. Noi is prendiamo, dormiamo, finiamo. Voi is prendiate, dormiate, finiate.",
        "The -isc- verbs keep -isc- in io, tu, lui/lei, and loro: finisca, finiscano. Not in noi and voi.",
        "Because three persons look the same, Italian keeps the subject pronoun more often than usual. Penso che tu abbia ragione. Without tu, abbia could be anybody.",
      ],
    },
  ],
  regularIntro: [
    "The pattern is a vowel swap. -are takes an i-flavor. -ere and -ire take an a-flavor. Loro is the ending that always looks different: -ino or -ano.",
  ],
  regulars: [
    verb(
      "parlare",
      "to speak",
      ["io", "parli", "tu", "parli", "lui / lei", "parli", "noi", "parliamo", "voi", "parliate", "loro", "parlino"],
      ex("Penso che parli troppo in fretta.", "I think he/she speaks too fast."),
      "Io, tu, and lui/lei share parli. Say the pronoun. Loro is parlino.",
    ),
    verb(
      "prendere",
      "to take",
      ["io", "prenda", "tu", "prenda", "lui / lei", "prenda", "noi", "prendiamo", "voi", "prendiate", "loro", "prendano"],
      ex("Spero che tu prenda il treno giusto.", "I hope you take the right train."),
      "A-flavor. Voi prendiate is the form that does not match the indicative prendete.",
    ),
    verb(
      "dormire",
      "to sleep",
      ["io", "dorma", "tu", "dorma", "lui / lei", "dorma", "noi", "dormiamo", "voi", "dormiate", "loro", "dormano"],
      ex("È meglio che tu dorma.", "You’d better sleep. / It’s better that you sleep."),
    ),
    verb(
      "finire",
      "to finish",
      ["io", "finisca", "tu", "finisca", "lui / lei", "finisca", "noi", "finiamo", "voi", "finiate", "loro", "finiscano"],
      ex("Credo che finisca oggi.", "I think it finishes today."),
      "-isc- stays in four persons and skips noi and voi, just as in the indicative.",
    ),
  ],
  irregularIntro: [
    "If a verb was irregular in the present indicative, expect a private subjunctive. These are the ones that show up after che in real sentences. Several match the formal imperative you already met: sia, abbia, vada, faccia, dica.",
  ],
  irregulars: [
    verb(
      "essere",
      "to be",
      ["io", "sia", "tu", "sia", "lui / lei", "sia", "noi", "siamo", "voi", "siate", "loro", "siano"],
      ex("Penso che sia una buona idea.", "I think it’s a good idea."),
      "Sia / siano is the most common subjunctive in the language. Non credo che sia vero.",
    ),
    verb(
      "avere",
      "to have",
      ["io", "abbia", "tu", "abbia", "lui / lei", "abbia", "noi", "abbiamo", "voi", "abbiate", "loro", "abbiano"],
      ex("Spero che tu abbia ragione.", "I hope you’re right."),
      "Abbia, not abbia from a regular pattern of ho. Double b.",
    ),
    verb(
      "andare",
      "to go",
      ["io", "vada", "tu", "vada", "lui / lei", "vada", "noi", "andiamo", "voi", "andiate", "loro", "vadano"],
      ex("Vuole che io vada?", "Does he/she want me to go?"),
      "Vada in the singular and loro. Noi and voi keep the and- stem: andiamo, andiate.",
    ),
    verb(
      "fare",
      "to do",
      ["io", "faccia", "tu", "faccia", "lui / lei", "faccia", "noi", "facciamo", "voi", "facciate", "loro", "facciano"],
      ex("Bisogna che tu faccia attenzione.", "You need to pay attention."),
      "Faccia, with the soft c. Same form as the Lei imperative.",
    ),
    verb(
      "volere",
      "to want",
      ["io", "voglia", "tu", "voglia", "lui / lei", "voglia", "noi", "vogliamo", "voi", "vogliate", "loro", "vogliano"],
      ex("Non credo che voglia uscire.", "I don’t think he/she wants to go out."),
    ),
    verb(
      "potere",
      "can",
      ["io", "possa", "tu", "possa", "lui / lei", "possa", "noi", "possiamo", "voi", "possiate", "loro", "possano"],
      ex("Spero che tu possa restare.", "I hope you can stay."),
      "Possa is the one to memorize as a chunk.",
    ),
    verb(
      "dovere",
      "must",
      ["io", "debba", "tu", "debba", "lui / lei", "debba", "noi", "dobbiamo", "voi", "dobbiate", "loro", "debbano"],
      ex("Credo che debba partire.", "I think he/she has to leave."),
      "The subjunctive prefers the older debba stem, even if the indicative is devo.",
    ),
    verb(
      "sapere",
      "to know",
      ["io", "sappia", "tu", "sappia", "lui / lei", "sappia", "noi", "sappiamo", "voi", "sappiate", "loro", "sappiano"],
      ex("Non penso che sappia l’indirizzo.", "I don’t think he/she knows the address."),
    ),
    verb(
      "dire",
      "to say",
      ["io", "dica", "tu", "dica", "lui / lei", "dica", "noi", "diciamo", "voi", "diciate", "loro", "dicano"],
      ex("Vuole che io dica la verità.", "He/she wants me to tell the truth."),
    ),
    verb(
      "venire",
      "to come",
      ["io", "venga", "tu", "venga", "lui / lei", "venga", "noi", "veniamo", "voi", "veniate", "loro", "vengano"],
      ex("Aspetto che venga Giulia.", "I’m waiting for Giulia to come."),
      "Venga / vengano. Noi and voi stay close to the indicative: veniamo, veniate.",
    ),
  ],
  pitfalls: [
    {
      title: "One subject, infinitive. Two subjects, che + subjunctive.",
      body: [
        "Voglio partire. Voglio che tu parta. Mixing them — voglio che partire, or voglio che io parto — is the error to retire first.",
      ],
    },
    {
      title: "So che takes the indicative",
      body: [
        "Knowledge is not doubt. So che hai ragione. Credo che tu abbia ragione. The verb in front of che chooses the mood.",
      ],
    },
    {
      title: "Identical forms need pronouns",
      body: [
        "Penso che parla is understandable and non-standard. Penso che parli is the careful form, and pensa che tu parli needs tu because parli does not show the person.",
      ],
    },
  ],
  remember:
    "Wanting, feeling, doubting, judging + che + a different subject → congiuntivo. Essere becomes sia. One subject → infinitive, no che.",
  checks: [
    q(
      "cg-1",
      "I want you to come.",
      ["Voglio che tu venga.", "Voglio che tu vieni.", "Voglio tu venire.", "Voglio che io venga, addressed to you."],
      "Two different subjects, so che + subjunctive: venga, not the indicative vieni. The infinitive would be voglio venire, which means I want to come, myself.",
      "Voglio che tu venga.",
    ),
    q(
      "cg-2",
      "I know that you are right.",
      ["So che hai ragione.", "So che tu abbia ragione.", "Credo che hai ragione, as the careful form.", "Spero che hai ragione, as the careful form."],
      "Sapere takes the indicative. Credo and spero take the subjunctive: credo che tu abbia ragione, spero che tu abbia ragione.",
      "So che hai ragione.",
    ),
    q(
      "cg-3",
      "Congiuntivo of essere, lui/lei?",
      ["sia", "è", "era", "sarà"],
      "Penso che sia tardi. È is indicative, era imperfect, sarà future.",
    ),
    q(
      "cg-4",
      "Why prefer spero di finire over spero che io finisca?",
      [
        "The subject does not change, so Italian uses di + infinitive.",
        "Sperare cannot be followed by che.",
        "Finire has no subjunctive.",
        "Di is the future marker.",
      ],
      "Same subject: infinitive (spero di finire). Different subject: spero che tu finisca.",
    ),
    q(
      "cg-5",
      "Loro form of parlare in the congiuntivo?",
      ["parlino", "parlano", "parliamo", "parlate"],
      "Parlino. Parlano is the indicative. The subjunctive loro ending for -are is -ino.",
    ),
  ],
};
