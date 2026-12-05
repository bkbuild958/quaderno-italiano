import { lessons } from "@/lib/curriculum";
import { phraseGroups } from "@/lib/curriculum/phrases";
import { themes } from "@/lib/curriculum/vocabulary";

/**
 * English words that also show up inside Italian examples or verb tables.
 * They stay roman unless they sit right next to a clearly Italian word.
 */
const AMBIGUOUS = new Set([
  "a",
  "all",
  "also",
  "an",
  "and",
  "any",
  "are",
  "as",
  "at",
  "be",
  "been",
  "before",
  "both",
  "but",
  "by",
  "can",
  "come",
  "could",
  "date",
  "did",
  "do",
  "does",
  "each",
  "even",
  "fine",
  "for",
  "form",
  "from",
  "had",
  "has",
  "have",
  "he",
  "her",
  "here",
  "him",
  "his",
  "how",
  "if",
  "in",
  "into",
  "is",
  "it",
  "its",
  "just",
  "late",
  "like",
  "long",
  "many",
  "may",
  "more",
  "most",
  "much",
  "my",
  "new",
  "no",
  "not",
  "now",
  "of",
  "off",
  "old",
  "on",
  "once",
  "one",
  "only",
  "open",
  "or",
  "other",
  "our",
  "out",
  "own",
  "part",
  "same",
  "she",
  "should",
  "so",
  "some",
  "state",
  "still",
  "such",
  "than",
  "that",
  "the",
  "their",
  "them",
  "then",
  "there",
  "they",
  "this",
  "time",
  "to",
  "too",
  "two",
  "up",
  "us",
  "used",
  "very",
  "was",
  "way",
  "we",
  "well",
  "were",
  "what",
  "when",
  "where",
  "which",
  "while",
  "who",
  "why",
  "will",
  "with",
  "would",
  "yes",
  "you",
  "your",
]);

const ENDING_SKIP = new Set(["ing", "ed", "ly", "s", "es"]);

const WORD =
  /(?:-[a-zàèéìòù]+(?:-[a-zàèéìòù]+)?)|(?:[a-zàèéìòù]{2,}-)|(?:[A-Za-zàèéìòùÀÈÉÌÒÙ]+(?:['’][A-Za-zàèéìòùÀÈÉÌÒÙ]+)?(?:-[A-Za-zàèéìòùÀÈÉÌÒÙ]+)*)/gi;

const TIGHT = new Set(["a", "an", "in", "no"]);
const lexicon = new Set<string>();

function absorb(text: string) {
  for (const match of text.matchAll(/[A-Za-zàèéìòùÀÈÉÌÒÙ]+(?:['’][A-Za-zàèéìòùÀÈÉÌÒÙ]+)?/g)) {
    lexicon.add(match[0].toLowerCase());
  }
}

for (const lesson of lessons) {
  absorb(lesson.nameIt);
  for (const block of [...lesson.uses, ...lesson.formation, ...lesson.pitfalls]) {
    for (const example of block.examples ?? []) absorb(example.it);
  }
  for (const verb of [...lesson.regulars, ...lesson.irregulars]) {
    absorb(verb.infinitive);
    absorb(verb.example.it);
    for (const row of verb.rows) {
      absorb(row.label);
      absorb(row.form);
    }
  }
  for (const item of lesson.reference ?? []) {
    absorb(item.infinitive);
    absorb(item.detail);
    absorb(item.example.it);
  }
  for (const question of lesson.checks) {
    if (question.hear) absorb(question.hear);
  }
}

for (const theme of themes) {
  for (const word of theme.words) {
    absorb(word.it);
    absorb(word.example.it);
  }
}

for (const group of phraseGroups) {
  for (const phrase of group.phrases) absorb(phrase.it);
}

for (const word of [
  "adesso",
  "ancora",
  "anche",
  "bambina",
  "bene",
  "domani",
  "dove",
  "estate",
  "grazie",
  "ieri",
  "già",
  "mai",
  "mentre",
  "ogni",
  "oggi",
  "ora",
  "perché",
  "piccolo",
  "poi",
  "quando",
  "qua",
  "quei",
  "qui",
  "sempre",
  "senza",
  "sera",
  "solito",
  "spesso",
  "stasera",
  "tempi",
  "dopo",
  "prima",
  "bevendo",
  "cinque",
  "quattro",
  "otto",
  "nove",
  "dieci",
]) {
  lexicon.add(word);
}

type Kind = "strong" | "soft" | "plain";

function classify(raw: string): Kind {
  if (raw === "I") return "plain";
  if (raw.startsWith("-")) {
    const body = raw.slice(1).replace(/-/g, "").toLowerCase();
    if (ENDING_SKIP.has(body)) return "plain";
    return "strong";
  }
  if (/^[a-zàèéìòù]{2,}-$/i.test(raw)) {
    const stem = raw.slice(0, -1).toLowerCase();
    if (lexicon.has(stem) && !AMBIGUOUS.has(stem)) return "strong";
    return "plain";
  }
  const key = raw.toLowerCase();
  if (/[àèéìòù]/.test(key)) return "strong";
  if (lexicon.has(key) && !AMBIGUOUS.has(key)) return "strong";
  const tail = key.split(/['’]/).pop() ?? "";
  if (tail && tail !== key && lexicon.has(tail) && !AMBIGUOUS.has(tail)) return "strong";
  if (AMBIGUOUS.has(key) && lexicon.has(key)) return "soft";
  return "plain";
}

function softGap(gap: string) {
  return gap.length > 0 && gap.length <= 8 && /^[\s,;:·/()«»"'’\-–—+]*$/.test(gap);
}

export type ItalianPart = { text: string; italic: boolean };

export function italianParts(text: string): ItalianPart[] {
  const hits: { start: number; end: number; kind: Kind }[] = [];
  for (const match of text.matchAll(WORD)) {
    const raw = match[0];
    if (match.index === undefined) continue;
    hits.push({ start: match.index, end: match.index + raw.length, kind: classify(raw) });
  }

  const italic = hits.map((hit) => hit.kind === "strong");
  const keyOf = (index: number) => text.slice(hits[index].start, hits[index].end).toLowerCase();
  for (let index = 0; index < hits.length; index += 1) {
    if (hits[index].kind !== "soft") continue;
    const previous = hits[index - 1];
    const next = hits[index + 1];
    const besidePrevious =
      previous &&
      previous.kind === "strong" &&
      softGap(text.slice(previous.end, hits[index].start));
    const besideNext =
      next && next.kind === "strong" && softGap(text.slice(hits[index].end, next.start));
    const tight = TIGHT.has(keyOf(index));
    if (tight ? besidePrevious && besideNext : besidePrevious || besideNext) italic[index] = true;
  }

  const parts: ItalianPart[] = [];
  let cursor = 0;
  for (let index = 0; index < hits.length; index += 1) {
    if (!italic[index]) continue;
    let end = hits[index].end;
    let nextIndex = index;
    while (
      nextIndex + 1 < hits.length &&
      italic[nextIndex + 1] &&
      softGap(text.slice(hits[nextIndex].end, hits[nextIndex + 1].start))
    ) {
      nextIndex += 1;
      end = hits[nextIndex].end;
    }
    if (cursor < hits[index].start) {
      parts.push({ text: text.slice(cursor, hits[index].start), italic: false });
    }
    parts.push({ text: text.slice(hits[index].start, end), italic: true });
    cursor = end;
    index = nextIndex;
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor), italic: false });
  return parts.filter((part) => part.text.length > 0);
}
