import { ex } from "./build";
import type { Theme } from "./types";

export const themes: Theme[] = [
  {
    slug: "bar",
    title: "Al bar",
    kicker: "Coffee, standing up",
    image: "/illustrations/caffe.jpg",
    alt: "Watercolor of an Italian coffee bar",
    intro: [
      "The bar is a room with its own grammar. You do not linger over a cappuccino after eleven, you pay at the cassa in many cities before you order, and un caffè is an espresso unless you say otherwise.",
    ],
    words: [
      {
        it: "il caffè",
        en: "espresso",
        example: ex("Un caffè, per favore.", "An espresso, please."),
        note: "Accent on the end. Un caffè americano is the long one.",
      },
      {
        it: "il cappuccino",
        en: "cappuccino",
        example: ex("Prendo un cappuccino.", "I’ll have a cappuccino."),
        note: "A morning drink. Ordering one after dinner marks you as a visitor.",
      },
      {
        it: "il cornetto",
        en: "croissant / breakfast pastry",
        example: ex("Un cornetto vuoto, grazie.", "A plain croissant, thanks."),
        note: "Also called un brioche in parts of the north.",
      },
      {
        it: "la colazione",
        en: "breakfast",
        example: ex("Faccio colazione al bar.", "I have breakfast at the bar."),
      },
      {
        it: "l’acqua",
        en: "water",
        example: ex("Un bicchiere d’acqua, per favore.", "A glass of water, please."),
        note: "Feminine: l’acqua fredda. Naturale or frizzante.",
      },
      {
        it: "il conto",
        en: "the bill",
        example: ex("Il conto, per favore.", "The bill, please."),
      },
      {
        it: "lo scontrino",
        en: "the receipt",
        example: ex("Mi dà lo scontrino?", "Could you give me the receipt?"),
        note: "Lo, not il, because it starts with s + consonant.",
      },
      {
        it: "il banco",
        en: "the counter",
        example: ex("Beviamo al banco.", "We’re drinking at the counter."),
        note: "Al banco is cheaper and faster than al tavolo.",
      },
    ],
  },
  {
    slug: "mercato",
    title: "Al mercato",
    kicker: "Food you can point at",
    image: "/illustrations/mercato.jpg",
    alt: "Watercolor of a market stall with tomatoes, lemons, and basil",
    intro: [
      "Articles are part of the word while you are learning. Il, lo, la, l’, i, gli, le change with gender, number, and the first letters. Listen to the whole chunk, not the bare noun.",
    ],
    words: [
      {
        it: "il pomodoro",
        en: "tomato",
        example: ex("I pomodori sono maturi.", "The tomatoes are ripe."),
      },
      {
        it: "il limone",
        en: "lemon",
        example: ex("Vorrei un limone.", "I would like a lemon."),
      },
      {
        it: "il basilico",
        en: "basil",
        example: ex("Aggiungi il basilico alla fine.", "Add the basil at the end."),
      },
      {
        it: "l’olio d’oliva",
        en: "olive oil",
        example: ex("Un filo d’olio.", "A drizzle of oil."),
      },
      {
        it: "il pane",
        en: "bread",
        example: ex("Il pane è fresco.", "The bread is fresh."),
      },
      {
        it: "la pasta",
        en: "pasta",
        example: ex("La pasta è pronta.", "The pasta is ready."),
      },
      {
        it: "il formaggio",
        en: "cheese",
        example: ex("Un etto di formaggio.", "A hundred grams of cheese."),
        note: "Un etto — 100 grams — is how markets talk.",
      },
      {
        it: "le olive",
        en: "olives",
        example: ex("Le olive sono nel piatto.", "The olives are on the plate."),
      },
    ],
  },
  {
    slug: "viaggio",
    title: "In viaggio",
    kicker: "Trains, tickets, delays",
    image: "/illustrations/treno.jpg",
    alt: "Watercolor of a train waiting at an Italian platform",
    intro: [
      "Stations run on a few nouns. Learn them with the question they belong to, and you can move through a city before your verbs feel fluent.",
    ],
    words: [
      {
        it: "il treno",
        en: "train",
        example: ex("Il treno è in ritardo.", "The train is late."),
      },
      {
        it: "il binario",
        en: "platform / track",
        example: ex("Da quale binario parte?", "Which platform does it leave from?"),
      },
      {
        it: "il biglietto",
        en: "ticket",
        example: ex("Un biglietto per Firenze.", "A ticket to Florence."),
      },
      {
        it: "l’andata e il ritorno",
        en: "round trip",
        example: ex("Andata e ritorno, per favore.", "Round trip, please."),
      },
      {
        it: "la stazione",
        en: "station",
        example: ex("La stazione è qui vicino.", "The station is nearby."),
      },
      {
        it: "la valigia",
        en: "suitcase",
        example: ex("La valigia è pesante.", "The suitcase is heavy."),
      },
      {
        it: "l’orario",
        en: "timetable / the time (schedule)",
        example: ex("Controlla l’orario.", "Check the timetable."),
      },
      {
        it: "il ritardo",
        en: "delay",
        example: ex("C’è un ritardo di venti minuti.", "There’s a twenty-minute delay."),
      },
    ],
  },
  {
    slug: "citta",
    title: "Per la città",
    kicker: "Streets and landmarks",
    image: "/illustrations/piazza.jpg",
    alt: "Watercolor of an Italian piazza with a fountain, a Vespa, and a café",
    intro: [
      "Directions are prepositions plus these nouns. A destra, a sinistra, sempre dritto, all’angolo, di fronte a, accanto a.",
    ],
    words: [
      {
        it: "la piazza",
        en: "square",
        example: ex("Ci vediamo in piazza.", "Let’s meet in the square."),
      },
      {
        it: "la fontana",
        en: "fountain",
        example: ex("La fontana è al centro.", "The fountain is in the middle."),
      },
      {
        it: "la chiesa",
        en: "church",
        example: ex("La chiesa è chiusa.", "The church is closed."),
      },
      {
        it: "il ponte",
        en: "bridge",
        example: ex("Attraversiamo il ponte.", "Let’s cross the bridge."),
      },
      {
        it: "la strada",
        en: "street",
        example: ex("Questa strada è stretta.", "This street is narrow."),
      },
      {
        it: "l’angolo",
        en: "corner",
        example: ex("È all’angolo.", "It’s on the corner."),
      },
      {
        it: "la fermata",
        en: "stop (bus)",
        example: ex("La fermata è laggiù.", "The stop is down there."),
      },
      {
        it: "la mappa",
        en: "map",
        example: ex("Posso vedere la mappa?", "Can I see the map?"),
      },
    ],
  },
  {
    slug: "casa",
    title: "A casa",
    kicker: "Rooms and the table",
    image: "/illustrations/pranzo.jpg",
    alt: "Watercolor of a long Italian Sunday lunch table",
    intro: [
      "Home vocabulary is where articles become habit. Hang the noun on a room you can picture, then listen to the example as a full sentence.",
    ],
    words: [
      {
        it: "la cucina",
        en: "kitchen",
        example: ex("Sono in cucina.", "I’m in the kitchen."),
      },
      {
        it: "il tavolo",
        en: "table",
        example: ex("Apparecchia il tavolo.", "Set the table."),
      },
      {
        it: "la sedia",
        en: "chair",
        example: ex("C’è una sedia libera.", "There’s a free chair."),
      },
      {
        it: "la finestra",
        en: "window",
        example: ex("Apri la finestra.", "Open the window."),
      },
      {
        it: "la chiave",
        en: "key",
        example: ex("Ho dimenticato le chiavi.", "I forgot the keys."),
      },
      {
        it: "il letto",
        en: "bed",
        example: ex("Il letto è comodo.", "The bed is comfortable."),
      },
      {
        it: "il vicino",
        en: "neighbor (m.)",
        example: ex("Il vicino è gentile.", "The neighbor is kind."),
        note: "La vicina for a woman. I vicini for the neighbors.",
      },
      {
        it: "il pranzo",
        en: "lunch",
        example: ex("Il pranzo è all'una.", "Lunch is at one."),
        note: "La cena is dinner. Il pranzo della domenica is the long one.",
      },
    ],
  },
  {
    slug: "persone",
    title: "Le persone",
    kicker: "Family and friends",
    image: "/illustrations/saluto.jpg",
    alt: "Watercolor of two people greeting at a flower-framed doorway",
    intro: [
      "Family nouns drop the article with singular possessives in the closest set: mia madre, not la mia madre. The plural comes back: le mie sorelle. It is an exception you will hear constantly.",
    ],
    words: [
      {
        it: "la madre",
        en: "mother",
        example: ex("Mia madre cucina bene.", "My mother cooks well."),
        note: "Also mamma. Il padre / papà for father.",
      },
      {
        it: "il fratello",
        en: "brother",
        example: ex("Mio fratello vive a Torino.", "My brother lives in Turin."),
        note: "La sorella is sister.",
      },
      {
        it: "il figlio",
        en: "son",
        example: ex("Suo figlio ha dieci anni.", "His/her son is ten."),
        note: "La figlia, i figli (children, or sons).",
      },
      {
        it: "l’amico",
        en: "friend (m.)",
        example: ex("È un amico di Luca.", "He’s a friend of Luca’s."),
        note: "Un’amica, gli amici, le amiche.",
      },
      {
        it: "il marito",
        en: "husband",
        example: ex("Suo marito arriva dopo.", "Her husband is arriving later."),
        note: "La moglie is wife. Il compagno / la compagna is partner.",
      },
      {
        it: "il bambino",
        en: "little boy / child",
        example: ex("Il bambino dorme.", "The child is sleeping."),
        note: "La bambina. I bambini for children.",
      },
      {
        it: "la gente",
        en: "people",
        example: ex("C’è tanta gente.", "There are a lot of people."),
        note: "Singular noun, plural idea. La gente è simpatica.",
      },
      {
        it: "il nome",
        en: "name",
        example: ex("Come ti chiami?", "What’s your name?"),
        note: "Mi chiamo… literally “I call myself”.",
      },
    ],
  },
  {
    slug: "tempo",
    title: "Tempo e numeri",
    kicker: "Weather, clock, amounts",
    image: "/illustrations/mare.jpg",
    alt: "Watercolor of colorful cliffside houses above the sea",
    intro: [
      "Tempo is both weather and time. Che tempo fa? is the sky. Che ore sono? is the clock. Numbers 1–16 are irregular enough to memorize as words; from 17 they start to add up.",
    ],
    words: [
      {
        it: "oggi",
        en: "today",
        example: ex("Oggi fa caldo.", "Today it’s hot."),
      },
      {
        it: "ieri",
        en: "yesterday",
        example: ex("Ieri pioveva.", "Yesterday it was raining."),
      },
      {
        it: "domani",
        en: "tomorrow",
        example: ex("Domani parto.", "I leave tomorrow."),
      },
      {
        it: "adesso",
        en: "now",
        example: ex("Adesso non posso.", "I can’t right now."),
      },
      {
        it: "l’ora",
        en: "hour / the time",
        example: ex("Che ore sono?", "What time is it?"),
        note: "È l’una. Sono le due, le tre… Mezzogiorno, mezzanotte.",
      },
      {
        it: "uno, due, tre",
        en: "one, two, three",
        example: ex("Un tavolo per tre.", "A table for three."),
        note: "Quattro, cinque, sei, sette, otto, nove, dieci.",
      },
      {
        it: "venti",
        en: "twenty",
        example: ex("Sono le venti.", "It’s 20:00."),
        note: "Ventuno, ventidue. Trenta, quaranta, cento, mille.",
      },
      {
        it: "il sole",
        en: "sun",
        example: ex("C’è il sole.", "It’s sunny."),
        note: "La pioggia, il vento, le nuvole, la neve.",
      },
    ],
  },
  {
    slug: "aggettivi",
    title: "Aggettivi utili",
    kicker: "Color, size, judgment",
    image: "/illustrations/gelato.jpg",
    alt: "Watercolor of bright gelato flavors",
    intro: [
      "Most adjectives agree: rosso, rossa, rossi, rosse. A few end in -e and only change for number: grande, grandi. Colors of materials — rosa, blu, viola — often stay put.",
    ],
    words: [
      {
        it: "rosso",
        en: "red",
        example: ex("Il vino rosso.", "Red wine."),
        note: "Rossa, rossi, rosse.",
      },
      {
        it: "giallo",
        en: "yellow",
        example: ex("Un limone giallo.", "A yellow lemon."),
      },
      {
        it: "verde",
        en: "green",
        example: ex("Il pesto è verde.", "Pesto is green."),
        note: "Verde / verdi. No -a form.",
      },
      {
        it: "bianco",
        en: "white",
        example: ex("Una camicia bianca.", "A white shirt."),
      },
      {
        it: "grande",
        en: "big",
        example: ex("Una piazza grande.", "A big square."),
      },
      {
        it: "piccolo",
        en: "small",
        example: ex("Un caffè piccolo.", "A small coffee."),
      },
      {
        it: "buono",
        en: "good",
        example: ex("È buonissimo.", "It’s really good."),
        note: "Before a noun, buono shortens like the article: un buon caffè, una buona idea.",
      },
      {
        it: "aperto",
        en: "open",
        example: ex("È aperto fino alle otto.", "It’s open until eight."),
        note: "Chiuso is closed. Aperto agrees: aperta, aperti, aperte.",
      },
    ],
  },
];

export function allWords() {
  return themes.flatMap((theme) =>
    theme.words.map((word) => ({ ...word, theme: theme.title, themeSlug: theme.slug })),
  );
}
