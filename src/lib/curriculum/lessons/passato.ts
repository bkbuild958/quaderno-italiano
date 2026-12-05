import { ex, q, ref, verb } from "../build";
import type { Lesson } from "../types";

export const passato: Lesson = {
  slug: "passato-prossimo",
  order: 2,
  nameIt: "Passato prossimo",
  nameEn: "Present perfect / conversational past",
  tagline: "The spoken past for finished events: auxiliary avere or essere, plus a participle.",
  image: "/illustrations/treno.jpg",
  alt: "Watercolor of an Italian train at a sunlit platform with a suitcase",
  overview: [
    "If something happened and it is over — yesterday, a minute ago, once last summer — spoken Italian reaches for the passato prossimo. It is a compound tense: a present-tense auxiliary plus a past participle. English “I ate”, “I have eaten”, and “I did eat” can all collapse into ho mangiato.",
    "The real decision is the auxiliary. Most verbs take avere. A closed, learnable set takes essere: movement and change of state, all reflexive verbs, and essere itself. With essere, the participle agrees with the subject. With avere, it usually does not.",
  ],
  uses: [
    {
      title: "A finished event",
      body: [
        "One action, with a boundary. Trigger words: ieri, l’altro ieri, stamattina (if the morning is over), una volta, all’improvviso, due volte, nel 2019, un’ora fa.",
      ],
      examples: [
        ex("Ieri ho preso il treno delle sette.", "Yesterday I took the seven o’clock train."),
        ex("Abbiamo mangiato tardi.", "We ate late."),
      ],
    },
    {
      title: "A sequence of completed actions",
      body: [
        "Story beats that happen one after another are passato prossimo. The background they happen against — weather, age, what was usually true — is the imperfetto, in the next chapter.",
      ],
      examples: [
        ex("Sono arrivata, ho lasciato la valigia e ho chiamato Marco.", "I arrived, left the suitcase, and called Marco."),
      ],
    },
    {
      title: "Still relevant, but completed",
      body: [
        "English “have you ever” and “I have just” also land here. Non ho mai visto Venezia. Ho appena finito.",
      ],
      examples: [
        ex("Sei mai stato a Napoli?", "Have you ever been to Naples?"),
        ex("Ho appena pagato il conto.", "I just paid the bill."),
      ],
    },
  ],
  formation: [
    {
      title: "Avere or essere in the present, then the participle",
      body: [
        "Regular participles: -are → -ato (parlato), -ere → -uto (creduto, venduto), -ire → -ito (dormito, finito). Many common -ere verbs refuse -uto. Those participles are listed with the irregulars.",
        "Avere verbs do not agree with the subject: Maria ha mangiato, Marco ha mangiato. They agree with a direct-object pronoun placed before the verb: la pizza? L’ho mangiata. That agreement can wait until pronouns feel easy. Ignore it for now and you will still be understood.",
        "Essere verbs agree with the subject in gender and number. Maria è andata. Marco è andato. Noi (mixed or masculine) siamo andati. Noi (all women) siamo andate. Loro works the same way.",
      ],
    },
    {
      title: "Which verbs take essere",
      body: [
        "Learn them as a list, not as a vague feeling. Movement and change: andare, venire, arrivare, partire, entrare, uscire, tornare, cadere, salire, scendere, nascere, morire, diventare, restare, rimanere, essere, stare.",
        "All reflexives, even when the verb would take avere on its own: lavarsi → mi sono lavato / lavata. Svegliarsi → mi sono svegliato / svegliata.",
        "A few verbs change meaning with the auxiliary. Ho corso for an hour (I ran, activity, avere). Sono corso a casa (I ran home, destination, essere). Ha vissuto a lungo. È vissuto a Roma for ten years is also heard — when in doubt with vivere, ho vissuto is the safe choice.",
      ],
    },
  ],
  regularIntro: [
    "Four regular shapes: three with avere, one with essere so you can hear the agreement. The participle itself is regular in all four. Arrivare is not “irregular” — only its auxiliary is essere.",
  ],
  regulars: [
    verb(
      "parlare",
      "to speak",
      ["io", "ho parlato", "tu", "hai parlato", "lui / lei", "ha parlato", "noi", "abbiamo parlato", "voi", "avete parlato", "loro", "hanno parlato"],
      ex("Ho parlato con il cameriere.", "I spoke with the waiter."),
      "Model -are with avere. The participle never changes for the subject.",
    ),
    verb(
      "credere",
      "to believe",
      ["io", "ho creduto", "tu", "hai creduto", "lui / lei", "ha creduto", "noi", "abbiamo creduto", "voi", "avete creduto", "loro", "hanno creduto"],
      ex("Non ci ho creduto.", "I didn’t believe it."),
      "A truly regular -ere participle, -uto. Do not assume this of prendere, scrivere, or vedere.",
    ),
    verb(
      "dormire",
      "to sleep",
      ["io", "ho dormito", "tu", "hai dormito", "lui / lei", "ha dormito", "noi", "abbiamo dormito", "voi", "avete dormito", "loro", "hanno dormito"],
      ex("Ho dormito male.", "I slept badly."),
      "Regular -ire, including the -isc- verbs: ho finito, ho capito, ho preferito.",
    ),
    verb(
      "arrivare",
      "to arrive",
      ["io", "sono arrivato / arrivata", "tu", "sei arrivato / arrivata", "lui / lei", "è arrivato / arrivata", "noi", "siamo arrivati / arrivate", "voi", "siete arrivati / arrivate", "loro", "sono arrivati / arrivate"],
      ex("Siamo arrivati in ritardo.", "We arrived late."),
      "Regular participle, essere auxiliary, agreement required. Partire, entrare, and tornare follow the same shape.",
    ),
  ],
  irregularIntro: [
    "Irregular here means the participle is not the ending you would predict, or the verb is essere / andare, which every learner needs as a full paradigm. The auxiliary is part of the form. Say ho fatto, not fatto alone, until the pair is one beat.",
  ],
  irregulars: [
    verb(
      "essere",
      "to be",
      ["io", "sono stato / stata", "tu", "sei stato / stata", "lui / lei", "è stato / stata", "noi", "siamo stati / state", "voi", "siete stati / state", "loro", "sono stati / state"],
      ex("Sono stata a casa tutto il giorno.", "I was at home all day."),
      "Essere takes essere. The participle is stato, and it agrees. This is also “I have been” for a finished visit: sono stato a Firenze.",
    ),
    verb(
      "fare",
      "to do / to make",
      ["io", "ho fatto", "tu", "hai fatto", "lui / lei", "ha fatto", "noi", "abbiamo fatto", "voi", "avete fatto", "loro", "hanno fatto"],
      ex("Cosa hai fatto ieri?", "What did you do yesterday?"),
      "Participle fatto. Avere. One of the most common sentences in the language.",
    ),
    verb(
      "dire",
      "to say",
      ["io", "ho detto", "tu", "hai detto", "lui / lei", "ha detto", "noi", "abbiamo detto", "voi", "avete detto", "loro", "hanno detto"],
      ex("Te l’ho detto.", "I told you."),
      "Participle detto, not dicuto and not dicevo — dicevo is the imperfect.",
    ),
    verb(
      "prendere",
      "to take",
      ["io", "ho preso", "tu", "hai preso", "lui / lei", "ha preso", "noi", "abbiamo preso", "voi", "avete preso", "loro", "hanno preso"],
      ex("Ho preso un caffè.", "I had a coffee."),
      "Present prendo is regular. The participle preso is not. Same family of participles: chiesto, risposto, chiuso.",
    ),
    verb(
      "scrivere",
      "to write",
      ["io", "ho scritto", "tu", "hai scritto", "lui / lei", "ha scritto", "noi", "abbiamo scritto", "voi", "avete scritto", "loro", "hanno scritto"],
      ex("Ti ho scritto ieri.", "I wrote to you yesterday."),
      "Participle scritto. Leggere → letto. The -ivere / -eggere group is almost never -uto.",
    ),
    verb(
      "andare",
      "to go",
      ["io", "sono andato / andata", "tu", "sei andato / andata", "lui / lei", "è andato / andata", "noi", "siamo andati / andate", "voi", "siete andati / andate", "loro", "sono andati / andate"],
      ex("Sono andata a piedi.", "I went on foot."),
      "Essere + andato, with agreement. Venire is sono venuto / venuta. Uscire is sono uscito / uscita.",
    ),
  ],
  referenceTitle: "More irregular participles",
  referenceIntro: [
    "You do not need a six-person table for each of these. You need the auxiliary, the participle, and one sentence in your ear. If a line says essere, remember the agreement.",
  ],
  reference: [
    ref("vedere", "to see", "avere · visto", ex("Hai visto il duomo?", "Have you seen the cathedral?")),
    ref("leggere", "to read", "avere · letto", ex("Ho letto la ricetta.", "I read the recipe.")),
    ref("bere", "to drink", "avere · bevuto", ex("Abbiamo bevuto un’aranciata.", "We drank an orange soda.")),
    ref("aprire", "to open", "avere · aperto", ex("Chi ha aperto la finestra?", "Who opened the window?")),
    ref("chiudere", "to close", "avere · chiuso", ex("Ho chiuso io.", "I closed it.")),
    ref("mettere", "to put", "avere · messo", ex("Dove hai messo le chiavi?", "Where did you put the keys?")),
    ref("chiedere", "to ask", "avere · chiesto", ex("Gliel’ho chiesto.", "I asked him/her.")),
    ref("rispondere", "to answer", "avere · risposto", ex("Non mi ha risposto.", "He/she didn’t answer me.")),
    ref("decidere", "to decide", "avere · deciso", ex("Abbiamo deciso di restare.", "We decided to stay.")),
    ref("scegliere", "to choose", "avere · scelto", ex("Ho scelto il limone.", "I chose lemon.")),
    ref("rimanere", "to stay / remain", "essere · rimasto", ex("Sono rimasta a cena.", "I stayed for dinner.")),
    ref("nascere", "to be born", "essere · nato", ex("Sono nata a marzo.", "I was born in March.")),
    ref("venire", "to come", "essere · venuto", ex("È venuto anche Luca.", "Luca came too.")),
    ref("succedere", "to happen", "essere · successo", ex("Cos’è successo?", "What happened?")),
  ],
  pitfalls: [
    {
      title: "Passato prossimo is not the same job as the imperfetto",
      body: [
        "Ho vivevo is not a tense. Finished event: passato prossimo. Description, habit, or something already in progress: imperfetto. Mentre dormivo, ha suonato il telefono. Both are past. They are not interchangeable.",
      ],
    },
    {
      title: "Piacere in the past",
      body: [
        "The thing is still the subject, and piacere takes essere. Mi è piaciuto il film. Mi sono piaciute le scarpe — piaciute agrees with scarpe, feminine plural, not with me.",
      ],
      examples: [
        ex("Ti è piaciuta la pasta?", "Did you like the pasta?"),
      ],
    },
    {
      title: "Reflexives always take essere",
      body: [
        "Even lavare (ho lavato la camicia) becomes essere when it is lavarsi. The pronoun sits in front: mi sono lavato, ti sei lavata, si è svegliato, ci siamo persi.",
      ],
    },
  ],
  remember:
    "Auxiliary first. Avere, participle still. Essere, participle agrees. Finished events live here; background lives in the imperfetto.",
  checks: [
    q(
      "pp-1",
      "Maria ___ a casa tardi.",
      ["è tornata", "ha tornata", "è tornato", "ha tornato"],
      "Tornare takes essere, and Maria is feminine singular, so è tornata. Ha tornata stacks two mistakes: the wrong auxiliary and an agreement that avere does not want.",
      "è tornata",
    ),
    q(
      "pp-2",
      "Past participle of scrivere?",
      ["scritto", "scrivuto", "scrivevo", "scrivato"],
      "Ho scritto. Scrivevo is the imperfect. -ere verbs are not reliably -uto.",
    ),
    q(
      "pp-3",
      "Which auxiliary does lavarsi take?",
      ["essere", "avere", "either, with no change of meaning", "neither — it is one word"],
      "Every reflexive takes essere: mi sono lavato / mi sono lavata. The non-reflexive lavare takes avere.",
    ),
    q(
      "pp-4",
      "Mi ___ le scarpe. (I liked the shoes.)",
      ["sono piaciute", "è piaciuto", "ho piaciuto", "sono piaciuto"],
      "Piacere takes essere and agrees with scarpe, feminine plural: mi sono piaciute le scarpe.",
      "Mi sono piaciute le scarpe.",
    ),
    q(
      "pp-5",
      "You want a single finished event yesterday. Which tense?",
      ["passato prossimo", "imperfetto", "presente with da", "condizionale"],
      "Ieri ho visto Luca is a closed event. The imperfetto would paint a habit or a background: da piccolo vedevo Luca ogni estate.",
    ),
  ],
};
