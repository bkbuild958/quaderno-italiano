export type Example = {
  it: string;
  en: string;
};

export type Block = {
  title: string;
  body: string[];
  examples?: Example[];
};

export type Verb = {
  infinitive: string;
  english: string;
  rows: { label: string; form: string }[];
  example: Example;
  note?: string;
};

export type ReferenceItem = {
  infinitive: string;
  english: string;
  detail: string;
  example: Example;
};

/** `choices[0]` is the correct answer. The quiz shuffles them. */
export type Question = {
  id: string;
  prompt: string;
  hear?: string;
  choices: string[];
  why: string;
};

export type Lesson = {
  slug: string;
  order: number;
  nameIt: string;
  nameEn: string;
  tagline: string;
  image: string;
  alt: string;
  overview: string[];
  uses: Block[];
  formation: Block[];
  regularIntro: string[];
  regulars: Verb[];
  irregularIntro: string[];
  irregulars: Verb[];
  referenceTitle?: string;
  referenceIntro?: string[];
  reference?: ReferenceItem[];
  pitfalls: Block[];
  remember: string;
  checks: Question[];
};

export type Word = {
  it: string;
  en: string;
  example: Example;
  note?: string;
};

export type Theme = {
  slug: string;
  title: string;
  kicker: string;
  image: string;
  alt: string;
  intro: string[];
  words: Word[];
};

export type Phrase = {
  it: string;
  en: string;
  note: string;
};

export type PhraseGroup = {
  slug: string;
  title: string;
  kicker: string;
  image: string;
  alt: string;
  intro: string[];
  phrases: Phrase[];
};
