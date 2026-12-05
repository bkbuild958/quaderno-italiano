import { condizionale } from "./lessons/condizionale";
import { congiuntivo } from "./lessons/congiuntivo";
import { futuro } from "./lessons/futuro";
import { imperativo } from "./lessons/imperativo";
import { imperfetto } from "./lessons/imperfetto";
import { passato } from "./lessons/passato";
import { presente } from "./lessons/presente";
import type { Lesson } from "./types";

export const lessons: Lesson[] = [
  presente,
  passato,
  imperfetto,
  futuro,
  condizionale,
  imperativo,
  congiuntivo,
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
