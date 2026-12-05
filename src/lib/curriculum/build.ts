import type { Example, Question, ReferenceItem, Verb } from "./types";

export function ex(it: string, en: string): Example {
  return { it, en };
}

export function verb(
  infinitive: string,
  english: string,
  pairs: readonly string[],
  example: Example,
  note?: string,
): Verb {
  const rows: Verb["rows"] = [];
  for (let i = 0; i < pairs.length; i += 2) {
    rows.push({ label: pairs[i], form: pairs[i + 1] });
  }
  return { infinitive, english, rows, example, note };
}

export function ref(
  infinitive: string,
  english: string,
  detail: string,
  example: Example,
): ReferenceItem {
  return { infinitive, english, detail, example };
}

export function q(
  id: string,
  prompt: string,
  choices: string[],
  why: string,
  hear?: string,
): Question {
  return { id, prompt, choices, why, hear };
}
