import { condizionale } from "./lessons/condizionale";
import { congiuntivo } from "./lessons/congiuntivo";
import { futuro } from "./lessons/futuro";
import { imperativo } from "./lessons/imperativo";
import { imperfetto } from "./lessons/imperfetto";
import { passato } from "./lessons/passato";
import { presente } from "./lessons/presente";
import type { Lesson } from "./types";

const presenteRegolare: Lesson = {
  ...presente,
  nameIt: "Presente regolare",
  nameEn: "Present regular",
  tagline: "The three regular families — -are, -ere, -ire — conjugated for every pronoun.",
  overview: [
    presente.overview[0],
    "Regular verbs fall into three families by the infinitive ending: -are, -ere, and -ire. A slice of -ire verbs inserts -isc- in four of the six persons. The verbs that refuse the pattern live in the next chapter, Presente irregolare.",
  ],
  irregulars: [],
  irregularIntro: [],
  pitfalls: presente.pitfalls.filter((item) => item.title.startsWith("Tu")),
  checks: presente.checks.filter((item) => ["pre-1", "pre-2", "pre-3"].includes(item.id)),
  remember:
    "Endings do the work. -are: -o, -i, -a, -iamo, -ate, -ano. -ere and -ire swap the lui/lei vowel. -isc- verbs drop -isc- for noi and voi.",
};

const presenteIrregolare: Lesson = {
  ...presente,
  slug: "presente-irregolare",
  order: 2,
  nameIt: "Presente irregolare",
  nameEn: "Present irregular",
  tagline: "One verb at a time: the chart, why it misbehaves, then a drill of every pronoun.",
  image: "/illustrations/mercato.jpg",
  alt: "Watercolor of an Italian street market with fruit, greens, and awnings",
  overview: [
    ...presente.irregularIntro,
    "Each verb below has its own chart and its own practice. Do not mix them. Twelve items is enough to say the six subjects, then recognize them again.",
  ],
  uses: [],
  formation: [],
  regularIntro: [],
  regulars: [],
  pitfalls: presente.pitfalls.filter((item) => !item.title.startsWith("Tu")),
  checks: presente.checks.filter((item) => ["pre-4", "pre-5"].includes(item.id)),
  remember: "Say the whole set out loud: io, tu, lui/lei, noi, voi, loro. Essere, avere, andare, and fare first. Then the modals.",
};

export const lessons: Lesson[] = [
  presenteRegolare,
  presenteIrregolare,
  { ...passato, order: 3 },
  { ...imperfetto, order: 4 },
  { ...futuro, order: 5 },
  { ...condizionale, order: 6 },
  { ...imperativo, order: 7 },
  { ...congiuntivo, order: 8 },
];

export function getLesson(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function neighborLessons(slug: string) {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  return {
    prev: index > 0 ? lessons[index - 1] : undefined,
    next: index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : undefined,
  };
}

export type { Lesson } from "./types";