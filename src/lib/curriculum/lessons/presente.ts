import { ex, q, verb } from "../build";
import type { Lesson } from "../types";

export const presente: Lesson = {
  slug: "presente",
  order: 1,
  nameIt: "Presente indicativo",
  nameEn: "Present indicative",
  tagline: "Habits, facts, what is happening now, and the Italian way of saying “I have been … for”.",
  image: "/illustrations/caffe.jpg",
  alt: "Watercolor of an Italian espresso bar with cups, a pastry, and morning light",
  overview: [
    "The presente is the tense you live in. Italians use it for routines, facts, actions happening right now, and plans that are already settled. English splits those jobs across “I drink”, “I am drinking”, and “I have been drinking”. Italian often keeps one form.",
    "Regular verbs fall into three families by the infinitive ending: -are, -ere, and -ire. A slice of -ire verbs inserts -isc- in four of the six persons. Everything that refuses the pattern — essere, avere, andare, fare, and the other high-frequency verbs — is irregular, and those are the ones you will say every day.",
  ],
  uses: [
    {
      title: "Habits and repeated actions",
      body: [
        "What you do as a rhythm of life takes the present. Adverbs such as sempre, spesso, di solito, ogni giorno, and mai sit comfortably here. Mai wants non as well: non bevo mai caffè dopo le cinque.",
      ],
      examples: [
        ex("Ogni mattina prendo un caffè al bar.", "Every morning I have a coffee at the bar."),
        ex("Di solito mangiamo tardi.", "We usually eat late."),
      ],
    },
    {
      title: "Right now, without a special continuous tense",
      body: [
        "English reaches for “am / is / are …-ing”. Italian simply uses the present. Sto bevendo exists (stare + gerund) when you want to stress “in the middle of it”, but the plain present is the default.",
      ],
      examples: [
        ex("Cosa fai? — Studio italiano.", "What are you doing? — I’m studying Italian."),
        ex("Adesso piove.", "It’s raining now."),
      ],
    },
    {
      title: "Facts, tastes, and states",
      body: [
        "Identity, location, possession, and opinions that feel stable all take the present. This is also the home of mi piace.",
      ],
      examples: [
        ex("Roma è la capitale d’Italia.", "Rome is the capital of Italy."),
        ex("Mi piace questo quartiere.", "I like this neighborhood."),
      ],
    },
    {
      title: "A settled near future",
      body: [
        "If the plan is fixed and a time word is in the sentence, the present is natural. The futuro is for predictions, promises, and less certain futures.",
      ],
      examples: [
        ex("Domani parto per Firenze.", "Tomorrow I leave for Florence."),
        ex("Stasera ceniamo da Lucia.", "Tonight we’re having dinner at Lucia’s."),
      ],
    },
    {
      title: "Da + present = “have been … for / since”",
      body: [
        "This is the trap that makes English speakers sound translated. Italian does not use a past tense for an action that started in the past and is still true. It uses the present plus da.",
      ],
      examples: [
        ex("Vivo a Roma da tre anni.", "I have been living in Rome for three years."),
        ex("Da quanto tempo studi italiano?", "How long have you been studying Italian?"),
      ],
    },
  ],
  formation: [
    {
      title: "Three conjugations",
      body: [
        "Drop the final -are, -ere, or -ire and add the person ending. The stress usually sits on the stem in the singular and in loro, and moves onto the ending in noi and voi.",
        "-are: -o, -i, -a, -iamo, -ate, -ano. Model: parlare.",
        "-ere: -o, -i, -e, -iamo, -ete, -ono. Model: prendere. Some -ere verbs are regular only in the present and irregular in the past — credere is fully regular (credo, credi, crede…), prendere’s present is regular, its participle is not.",
        "-ire without -isc-: -o, -i, -e, -iamo, -ite, -ono. Model: dormire, sentire, aprire, partire.",
        "-ire with -isc-: -isco, -isci, -isce, -iamo, -ite, -iscono. The -isc- is absent from noi and voi. Model: finire, capire, preferire, pulire.",
      ],
    },
    {
      title: "Spelling changes that protect the sound",
      body: [
        "A hard c or g (as in “cat”, “go”) before e or i is written ch or gh. So cercare: cerco, but tu cerchi and noi cerchiamo. Pagare: pago, paghi, paghiamo.",
        "Verbs in -ciare and -giare drop the i before an ending that already starts with i. Cominciare: cominci, not comincii. Mangiare: mangi, mangiamo.",
      ],
    },
  ],
  regularIntro: [
    "These five are the patterns. Once they are in your ear, hundreds of verbs are the same shape. Listen to the infinitive, then to each person — the ending is the whole lesson.",
  ],
  regulars: [
    verb(
      "parlare",
      "to speak",
      ["io", "parlo", "tu", "parli", "lui / lei", "parla", "noi", "parliamo", "voi", "parlate", "loro", "parlano"],
      ex("Parliamo italiano a cena.", "We speak Italian at dinner."),
      "Model -are verb. The tu ending -i and the lui/lei ending -a are the pair you must not swap.",
    ),
    verb(
      "cercare",
      "to look for",
      ["io", "cerco", "tu", "cerchi", "lui / lei", "cerca", "noi", "cerchiamo", "voi", "cercate", "loro", "cercano"],
      ex("Cerco un bar aperto.", "I’m looking for an open bar."),
      "Hard c stays hard: write ch before e or i (cerchi, cerchiamo). Pagare does the same with gh: paghi, paghiamo.",
    ),
    verb(
      "prendere",
      "to take / to have (food)",
      ["io", "prendo", "tu", "prendi", "lui / lei", "prende", "noi", "prendiamo", "voi", "prendete", "loro", "prendono"],
      ex("Prendo un cornetto.", "I’ll have a croissant."),
      "Regular -ere present. The past participle is irregular: preso. Credere is the fully regular cousin: credo, credi, crede, crediamo, credete, credono.",
    ),
    verb(
      "dormire",
      "to sleep",
      ["io", "dormo", "tu", "dormi", "lui / lei", "dorme", "noi", "dormiamo", "voi", "dormite", "loro", "dormono"],
      ex("Dormo fino alle otto.", "I sleep until eight."),
      "An -ire verb without -isc-. Same family: partire, sentire, aprire, offrire.",
    ),
    verb(
      "finire",
      "to finish",
      ["io", "finisco", "tu", "finisci", "lui / lei", "finisce", "noi", "finiamo", "voi", "finite", "loro", "finiscono"],
      ex("Finisco il lavoro alle sei.", "I finish work at six."),
      "The -isc- group. Noi and voi do not take -isc-. Capire, preferire, and pulire follow finire.",
    ),
  ],
  irregularIntro: [
    "Irregular presents are not a decoration on the course. Essere, avere, andare, fare, stare, and the modal verbs are most of spoken Italian. Learn the whole six-person set, not only io. Several of them share a family resemblance: venire, tenere, and salire all grow a g in io and loro.",
  ],
  irregulars: [
    verb(
      "essere",
      "to be",
      ["io", "sono", "tu", "sei", "lui / lei", "è", "noi", "siamo", "voi", "siete", "loro", "sono"],
      ex("Siamo in piazza.", "We are in the square."),
      "Io and loro share sono. È takes a grave accent so it is not the conjunction e (and).",
    ),
    verb(
      "avere",
      "to have",
      ["io", "ho", "tu", "hai", "lui / lei", "ha", "noi", "abbiamo", "voi", "avete", "loro", "hanno"],
      ex("Ho un tavolo vicino alla finestra.", "I have a table by the window."),
      "The h is silent. It keeps ho, hai, ha, and hanno from looking like o, ai, a, and anno.",
    ),
    verb(
      "andare",
      "to go",
      ["io", "vado", "tu", "vai", "lui / lei", "va", "noi", "andiamo", "voi", "andate", "loro", "vanno"],
      ex("Vado al mercato.", "I’m going to the market."),
      "Singular and loro use the vad- / va- / vann- stem. Noi and voi look regular: andiamo, andate.",
    ),
    verb(
      "fare",
      "to do / to make",
      ["io", "faccio", "tu", "fai", "lui / lei", "fa", "noi", "facciamo", "voi", "fate", "loro", "fanno"],
      ex("Faccio colazione al bar.", "I have breakfast at the bar."),
      "Voi is fate, not facete. Facciamo doubles the c.",
    ),
    verb(
      "stare",
      "to stay / to be (health, location)",
      ["io", "sto", "tu", "stai", "lui / lei", "sta", "noi", "stiamo", "voi", "state", "loro", "stanno"],
      ex("Come stai?", "How are you?"),
      "Use stare for health and for temporary location (sto a casa). Essere is identity and many fixed descriptions.",
    ),
    verb(
      "dare",
      "to give",
      ["io", "do", "tu", "dai", "lui / lei", "dà", "noi", "diamo", "voi", "date", "loro", "danno"],
      ex("Le do il conto.", "I give her the bill."),
      "Lui/lei dà has an accent, so it is not the preposition da (from). Voi is date.",
    ),
    verb(
      "dire",
      "to say",
      ["io", "dico", "tu", "dici", "lui / lei", "dice", "noi", "diciamo", "voi", "dite", "loro", "dicono"],
      ex("Che dici?", "What do you say? / What do you think?"),
      "Voi is dite. The stem dic- shows up again in the imperfect dicevo and the participle detto.",
    ),
    verb(
      "venire",
      "to come",
      ["io", "vengo", "tu", "vieni", "lui / lei", "viene", "noi", "veniamo", "voi", "venite", "loro", "vengono"],
      ex("Vengo anch’io.", "I’m coming too."),
      "Io and loro insert g: vengo, vengono. Tenere and salire do the same (tengo / tengono, salgo / salgono).",
    ),
    verb(
      "uscire",
      "to go out",
      ["io", "esco", "tu", "esci", "lui / lei", "esce", "noi", "usciamo", "voi", "uscite", "loro", "escono"],
      ex("Esco tra dieci minuti.", "I’m going out in ten minutes."),
      "The vowel flips: esc- in the singular and loro, usc- in noi and voi.",
    ),
    verb(
      "bere",
      "to drink",
      ["io", "bevo", "tu", "bevi", "lui / lei", "beve", "noi", "beviamo", "voi", "bevete", "loro", "bevono"],
      ex("Beviamo un bicchiere d’acqua.", "Let’s drink a glass of water. / We drink a glass of water."),
      "Historically bevere, which is why the stem is bev-. The future is irregular: berrò.",
    ),
    verb(
      "volere",
      "to want",
      ["io", "voglio", "tu", "vuoi", "lui / lei", "vuole", "noi", "vogliamo", "voi", "volete", "loro", "vogliono"],
      ex("Voglio un gelato al limone.", "I want a lemon gelato."),
      "A modal. Volere + infinitive: voglio dormire. For a polite request, switch to the conditional: vorrei.",
    ),
    verb(
      "potere",
      "can / to be able",
      ["io", "posso", "tu", "puoi", "lui / lei", "può", "noi", "possiamo", "voi", "potete", "loro", "possono"],
      ex("Puoi ripetere, per favore?", "Can you repeat, please?"),
      "Può needs the accent. Potere + infinitive: non posso venire.",
    ),
    verb(
      "dovere",
      "must / to have to / to owe",
      ["io", "devo", "tu", "devi", "lui / lei", "deve", "noi", "dobbiamo", "voi", "dovete", "loro", "devono"],
      ex("Devo prendere il treno delle otto.", "I have to catch the eight o’clock train."),
      "The older forms debbo and debbono still exist; devo and devono are what you want. Dovere also means to owe: ti devo un caffè.",
    ),
    verb(
      "sapere",
      "to know (a fact or skill)",
      ["io", "so", "tu", "sai", "lui / lei", "sa", "noi", "sappiamo", "voi", "sapete", "loro", "sanno"],
      ex("So dov’è la stazione.", "I know where the station is."),
      "Sapere is facts and skills (so nuotare). Conoscere is people and places (conosco Roma). Conoscere is regular -ere: conosco, conosci, conosce…",
    ),
    verb(
      "piacere",
      "to please / to be pleasing",
      ["io", "piaccio", "tu", "piaci", "lui / lei", "piace", "noi", "piacciamo", "voi", "piacete", "loro", "piacciono"],
      ex("Mi piacciono i limoni.", "I like lemons."),
      "The subject is the thing liked. Mi piace il caffè (one thing), mi piacciono i cornetti (plural). Io piaccio means “people like me”, which is a different sentence.",
    ),
  ],
  pitfalls: [
    {
      title: "Tu and lui/lei of -are verbs",
      body: [
        "Tu parli, lui parla. English speakers often swap them because both feel like “you / he speaks”. Say the pair out loud until the -i / -a contrast is automatic. For -ere and -ire the tu and lui/lei endings are different again: prendi / prende, dormi / dorme.",
      ],
    },
    {
      title: "Stare versus essere",
      body: [
        "Come stai? is health. Dove stai? can mean where you are staying. Sono stanca is a state (I am tired) and uses essere. Sto bene uses stare.",
      ],
      examples: [
        ex("Sto bene, grazie.", "I’m well, thanks."),
        ex("Sono stanca, ma sto bene.", "I’m tired, but I’m fine."),
      ],
    },
    {
      title: "Sapere versus conoscere",
      body: [
        "So la risposta. Conosco tua sorella. You cannot “conoscere” a fact, and you do not “sapere” a city in the sense of being acquainted with it — though so Roma a memoria is a skill, which is sapere again.",
      ],
    },
  ],
  remember:
    "Present for now, for habit, and for “have been doing this since…”. Irregulars first: essere, avere, andare, fare. Then the modals.",
  checks: [
    q(
      "pre-1",
      "Which sentence means “I have been living here for a year”?",
      ["Vivo qui da un anno.", "Ho vissuto qui da un anno.", "Vivevo qui da un anno.", "Vivo qui per un anno."],
      "An action that started in the past and is still true takes the present plus da. Per un anno would mean “for a year” as a finished or planned span, not “up to now”.",
    ),
    q(
      "pre-2",
      "Tu form of cercare?",
      ["cerchi", "cerci", "cerca", "cerco"],
      "Hard c before i is written ch: cerchi. Cerca is lui/lei. Cerco is io.",
      "cerchi",
    ),
    q(
      "pre-3",
      "Why is finiamo not finisciamo?",
      [
        "Noi and voi of -isc- verbs drop -isc-.",
        "Finire is not an -isc- verb.",
        "Noi always uses the infinitive.",
        "-isc- appears only in the past.",
      ],
      "Finisco, finisci, finisce, finiscono take -isc-. Finiamo and finite do not. Capire works the same way: capiamo, capite.",
    ),
    q(
      "pre-4",
      "Mi piacciono le mele. What is the grammatical subject?",
      ["le mele", "io", "mi", "piacciono"],
      "Piacere agrees with the thing that pleases. Mele is plural, so piacciono. Mi is the person who is pleased, an indirect object, not the subject.",
      "Mi piacciono le mele.",
    ),
    q(
      "pre-5",
      "You know a person. Which verb?",
      ["conoscere", "sapere", "potere", "stare"],
      "Conoscere is people and places. Sapere is facts and how-to. Conosco Giulia. So il suo numero.",
    ),
  ],
};
