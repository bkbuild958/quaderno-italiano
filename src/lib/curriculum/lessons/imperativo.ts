import { ex, q, verb } from "../build";
import type { Lesson } from "../types";

export const imperativo: Lesson = {
  slug: "imperativo",
  order: 6,
  nameIt: "Imperativo",
  nameEn: "Imperative",
  tagline: "Orders, invitations, recipes, and the one negative that turns into an infinitive.",
  image: "/illustrations/cucina.jpg",
  alt: "Watercolor of an Italian kitchen with tomato sauce, basil, and a copper pot",
  overview: [
    "The imperative is how a recipe talks, how a friend says “come here”, and how a stranger is told “go straight”. Italian has no io form — you do not give orders to yourself in this tense. You do have tu, noi (let’s), voi, and the formal Lei.",
    "Regular tu commands look almost like the present, with one famous exception: -are verbs use -a, the lui/lei shape, not the tu shape. The negative tu command throws the conjugation out entirely and uses the infinitive. That single rule is half the chapter.",
  ],
  uses: [
    {
      title: "Direct tu, and let’s with noi",
      body: [
        "Tu is a friend, a child, a recipe’s you. Noi is “let’s”. It is identical to the present noi, so parliamo can mean “we speak” or “let’s speak”. Context, and often a rising invitation in the voice, does the work.",
      ],
      examples: [
        ex("Parla più piano.", "Speak more softly."),
        ex("Prendiamo un caffè.", "Let’s have a coffee."),
      ],
    },
    {
      title: "Voi for a group, Lei for respect",
      body: [
        "Voi matches the present voi: parlate, prendete, dormite, finite. Lei, the formal singular, borrows the congiuntivo: parli, prenda, dorma, finisca. You will see it on signs and hear it from clerks.",
      ],
      examples: [
        ex("Entrate pure.", "Come on in. (to a group)"),
        ex("Scusi, dica.", "Excuse me — go ahead / I’m listening. (formal)"),
      ],
    },
    {
      title: "Negative tu is the infinitive",
      body: [
        "Non + infinitive. No ending to choose. This is only for tu. Noi, voi, and Lei stay conjugated and simply add non.",
      ],
      examples: [
        ex("Non parlare con la bocca piena.", "Don’t talk with your mouth full."),
        ex("Non andate via.", "Don’t leave. (you plural)"),
      ],
    },
    {
      title: "Pronouns stick to the affirmative",
      body: [
        "In a positive command, object pronouns attach to the end. Dimmi. Parlami. Dammelo. In a negative tu command they usually step back in front: non mi parlare. A written accent keeps the stress where it was: dà + mi → dammi, but the infinitive plus pronoun can need an accent, as in fàllo is wrong and fallo (from fa’) is the usual spelling. When in doubt, listen, then copy the written form from the verb card.",
      ],
      examples: [
        ex("Dimmi la verità.", "Tell me the truth."),
        ex("Non mi dire bugie.", "Don’t tell me lies."),
      ],
    },
  ],
  formation: [
    {
      title: "Affirmative tu",
      body: [
        "-are: the lui/lei present. parlare → parla. Not parli.",
        "-ere: the tu present. prendere → prendi.",
        "-ire: the tu present. dormire → dormi. finire → finisci.",
        "Negative tu of all of them: non parlare, non prendere, non dormire, non finire.",
      ],
    },
    {
      title: "Noi, voi, Lei",
      body: [
        "Noi and voi copy the present indicative. Lei copies the present subjunctive, which for regular verbs you can treat as a form to memorize beside the others: -i for -are, -a for -ere and -ire.",
        "Negatives: non parliamo, non parlate, non parli (Lei). Only tu collapses to the infinitive.",
      ],
    },
  ],
  regularIntro: [
    "Read each card down the page: affirmative tu, negative tu, let’s, you-plural, formal. The negative tu line is the one that does not look like a conjugation.",
  ],
  regulars: [
    verb(
      "parlare",
      "to speak",
      ["tu", "parla", "tu negativo", "non parlare", "noi", "parliamo", "voi", "parlate", "Lei", "parli"],
      ex("Parla italiano con me.", "Speak Italian with me."),
      "-are tu command is parla, like lui/lei, not parli. Parli is the Lei form. They are easy to swap. Don’t.",
    ),
    verb(
      "prendere",
      "to take",
      ["tu", "prendi", "tu negativo", "non prendere", "noi", "prendiamo", "voi", "prendete", "Lei", "prenda"],
      ex("Prendi ancora un po’ di pane.", "Have a little more bread."),
      "-ere tu matches the present tu. Lei is prenda.",
    ),
    verb(
      "dormire",
      "to sleep",
      ["tu", "dormi", "tu negativo", "non dormire", "noi", "dormiamo", "voi", "dormite", "Lei", "dorma"],
      ex("Dormi, è tardi.", "Sleep, it’s late."),
    ),
    verb(
      "finire",
      "to finish",
      ["tu", "finisci", "tu negativo", "non finire", "noi", "finiamo", "voi", "finite", "Lei", "finisca"],
      ex("Finisci la verdura.", "Finish your vegetables."),
      "Tu keeps -isc-. Noi and voi do not. Lei is finisca.",
    ),
  ],
  irregularIntro: [
    "The irregular tu commands are short, and several have an apostrophe form from an older spelling. Both vai and va’ are accepted; recipes and fast speech love the apostrophe. The negative is almost always the plain infinitive.",
  ],
  irregulars: [
    verb(
      "essere",
      "to be",
      ["tu", "sii", "tu negativo", "non essere", "noi", "siamo", "voi", "siate", "Lei", "sia"],
      ex("Sii paziente.", "Be patient."),
      "Sii is the odd one. There is no “sei” command. Voi is siate, which is also the subjunctive.",
    ),
    verb(
      "avere",
      "to have",
      ["tu", "abbi", "tu negativo", "non avere", "noi", "abbiamo", "voi", "abbiate", "Lei", "abbia"],
      ex("Abbi cura di te.", "Take care of yourself."),
      "Abbi, not hai. Abbi pazienza is a set phrase: be patient.",
    ),
    verb(
      "andare",
      "to go",
      ["tu", "vai / va’", "tu negativo", "non andare", "noi", "andiamo", "voi", "andate", "Lei", "vada"],
      ex("Va’ a casa.", "Go home."),
      "Vai and va’ are both right. Va’ is the one that attaches pronouns: vacci (go there).",
    ),
    verb(
      "fare",
      "to do",
      ["tu", "fai / fa’", "tu negativo", "non fare", "noi", "facciamo", "voi", "fate", "Lei", "faccia"],
      ex("Fa’ piano.", "Be quiet. / Do it softly."),
      "Fa’ attenzione, fa’ presto, fa’ vedere. Pronouns attach to fa’: fammi vedere (show me).",
    ),
    verb(
      "dire",
      "to say",
      ["tu", "di’", "tu negativo", "non dire", "noi", "diciamo", "voi", "dite", "Lei", "dica"],
      ex("Dimmi tutto.", "Tell me everything."),
      "The tu form is di’, with an apostrophe. Dimmi, diccelo. Lei is dica, as in mi dica (formal: tell me / I’m listening).",
    ),
    verb(
      "dare",
      "to give",
      ["tu", "dai / da’", "tu negativo", "non dare", "noi", "diamo", "voi", "date", "Lei", "dia"],
      ex("Dammi la mano.", "Give me your hand."),
      "Da’ is the command. Dà with an accent is the present “he/she gives”. Dammi, daglielo.",
    ),
    verb(
      "stare",
      "to stay",
      ["tu", "stai / sta’", "tu negativo", "non stare", "noi", "stiamo", "voi", "state", "Lei", "stia"],
      ex("Sta’ tranquillo.", "Relax. / Stay calm."),
      "Sta’ zitto (be quiet), stammi a sentire (listen to me).",
    ),
  ],
  pitfalls: [
    {
      title: "Parla versus parli",
      body: [
        "Parla! is tu. Parli is Lei, or the present tu of the indicative (tu parli = you speak). Three different jobs, two shapes. The exclamation point is not in the grammar, but the ending is.",
      ],
    },
    {
      title: "Non parli is not the tu negative",
      body: [
        "Non parlare. Non parli would be a formal negative, or a subjunctive. English “don’t speak” addressed to a friend is always the infinitive.",
      ],
    },
  ],
  remember:
    "Tu -are ends in -a. Negative tu is non + infinitive. Irregular shorts: sii, abbi, va’, fa’, di’, da’, sta’.",
  checks: [
    q(
      "imp-1",
      "Tell a friend not to speak.",
      ["Non parlare.", "Non parla.", "Non parli.", "Non parli tu."],
      "Negative tu commands use the infinitive: non parlare. Non parli is formal or subjunctive.",
      "Non parlare.",
    ),
    q(
      "imp-2",
      "Affirmative tu command of parlare?",
      ["parla", "parli", "parlo", "parlare"],
      "-are commands take the lui/lei shape: parla. Parli is Lei, or the indicative tu.",
    ),
    q(
      "imp-3",
      "“Let’s take a coffee.”",
      ["Prendiamo un caffè.", "Prendi un caffè.", "Prendere un caffè.", "Prenderemo un caffè."],
      "Noi imperative matches noi present: prendiamo. It can also be a statement; here the English “let’s” selects the command.",
      "Prendiamo un caffè.",
    ),
    q(
      "imp-4",
      "Tu command of essere?",
      ["sii", "sei", "sia", "essere"],
      "Sii paziente. Sei is the present. Sia is Lei. Essere appears in the negative: non essere.",
    ),
    q(
      "imp-5",
      "Where does the pronoun go in dimmi?",
      [
        "attached to the affirmative command",
        "always before the verb",
        "only in negative sentences",
        "it replaces the imperative",
      ],
      "Affirmative: dimmi, fammi, vacci. Negative tu: non mi dire. The pronoun steps in front when tu is negative.",
    ),
  ],
};
