import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Quiz } from "@/components/quiz";
import { decks } from "@/lib/curriculum/questions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pratica")({
  component: PracticePage,
  head: () => ({ meta: [{ title: "Pratica · Quaderno Italiano" }] }),
});

function PracticePage() {
  const sets = decks();
  const [id, setId] = useState(sets[0]?.id ?? "presente");
  const deck = sets.find((item) => item.id === id) ?? sets[0];

  return (
    <div className="grid gap-6">
      <header className="overflow-hidden rounded-card border border-line bg-card">
        <img
          src="/illustrations/vino.jpg"
          alt="Watercolor of friends talking at a small table"
          className="h-48 w-full object-cover sm:h-60"
        />
        <div className="grid gap-2 p-5 sm:p-6">
          <p className="text-xs font-semibold tracking-wide text-terra uppercase">Pratica</p>
          <h1 className="font-display text-4xl font-semibold text-ink">Check what stuck</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted">
            Pick a tense, the vocabulary shelf, or the phrase book. Answers explain themselves.
            A score of 80% marks that set studied on this device. Vocabulary and phrase
            practice is a dozen at a time; the tense sets use every verb in the chapter.
          </p>
        </div>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {sets.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setId(item.id)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold",
              item.id === deck.id ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink",
            )}
          >
            {item.title}
          </button>
        ))}
      </div>

      <p className="text-sm text-muted">{deck.blurb}</p>
      <Quiz key={deck.id} deckId={deck.id} title={deck.title} questions={deck.questions} />
    </div>
  );
}
