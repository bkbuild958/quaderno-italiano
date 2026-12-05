import { lessons } from "./index";
import { allPhrases } from "./phrases";
import type { Lesson, Question, Verb } from "./types";
import { allWords } from "./vocabulary";

function hash(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: readonly T[], seed: string) {
  const rand = hash(seed);
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const swap = copy[i];
    copy[i] = copy[j];
    copy[j] = swap;
  }
  return copy;
}

export type ReadyQuestion = Question & { correct: string };

export function prepare(question: Question): ReadyQuestion {
  const correct = question.choices[0];
  const unique = [...new Set(question.choices)];
  return {
    ...question,
    choices: shuffle(unique, question.id),
    correct,
  };
}

function distractors(verb: Verb, answer: string, pool: string[]) {
  const fromVerb = verb.rows.map((row) => row.form).filter((form) => form !== answer);
  const extra = pool.filter((form) => form !== answer && !fromVerb.includes(form));
  return [...new Set([...fromVerb, ...extra])].slice(0, 3);
}

function hearLine(label: string, form: string) {
  if (label === "tu negativo") return form;
  return `${label} ${form}`;
}

export function formQuestions(lesson: Lesson): Question[] {
  const pool = [...lesson.regulars, ...lesson.irregulars].flatMap((verb) =>
    verb.rows.map((row) => row.form),
  );
  return [...lesson.regulars, ...lesson.irregulars].flatMap((verb) =>
    verb.rows.map((row) => {
      const options = [row.form, ...distractors(verb, row.form, pool)];
      return {
        id: `${lesson.slug}:${verb.infinitive}:${row.label}`,
        prompt: `${lesson.nameIt} · ${row.label} — ${verb.infinitive} (${verb.english})`,
        hear: hearLine(row.label, row.form),
        choices: options,
        why: verb.note
          ? `${verb.note} Here, ${row.label} is «${row.form}».`
          : `The ${row.label} form of ${verb.infinitive} is «${row.form}».`,
      };
    }),
  );
}

export function lessonQuiz(lesson: Lesson) {
  return [...lesson.checks, ...formQuestions(lesson)].map(prepare);
}

export function wordQuestions(): ReadyQuestion[] {
  const words = allWords();
  return words.map((word, index) => {
    const others = words
      .filter((item) => item.en !== word.en)
      .slice(index, index + 8)
      .map((item) => item.en);
    const fallback = words.filter((item) => item.en !== word.en).map((item) => item.en);
    const choices = [word.en, ...[...others, ...fallback].slice(0, 3)];
    return prepare({
      id: `word:${word.it}`,
      prompt: `What does this mean?`,
      hear: word.it,
      choices,
      why: `${word.it} — ${word.en}. ${word.example.it} ${word.example.en}`,
    });
  });
}

export function phraseQuestions(): ReadyQuestion[] {
  const phrases = allPhrases();
  return phrases.map((phrase, index) => {
    const others = phrases
      .filter((item) => item.it !== phrase.it)
      .slice(index, index + 8)
      .map((item) => item.it);
    const fallback = phrases.filter((item) => item.it !== phrase.it).map((item) => item.it);
    return prepare({
      id: `phrase:${phrase.it}`,
      prompt: phrase.en,
      choices: [phrase.it, ...[...others, ...fallback].slice(0, 3)],
      why: `${phrase.it} ${phrase.note}`,
    });
  });
}

export type Deck = {
  id: string;
  title: string;
  blurb: string;
  questions: ReadyQuestion[];
};

export function decks(): Deck[] {
  return [
    ...lessons.map((lesson) => ({
      id: lesson.slug,
      title: lesson.nameIt,
      blurb: lesson.nameEn,
      questions: lessonQuiz(lesson),
    })),
    {
      id: "parole",
      title: "Parole",
      blurb: "Hear the word, pick the meaning",
      questions: shuffle(wordQuestions(), "parole").slice(0, 12),
    },
    {
      id: "frasi",
      title: "Frasi",
      blurb: "Match the situation to the Italian",
      questions: shuffle(phraseQuestions(), "frasi").slice(0, 12),
    },
  ];
}

export function getDeck(id: string) {
  return decks().find((deck) => deck.id === id);
}
