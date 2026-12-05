import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ItalianText } from "@/components/italian-text";
import { SpeakButton } from "@/components/speak-button";
import type { ReadyQuestion } from "@/lib/curriculum/questions";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export function Quiz({
  deckId,
  title,
  questions,
}: {
  deckId: string;
  title: string;
  questions: ReadyQuestion[];
}) {
  const saveScore = useProgress((state) => state.saveScore);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);
  const total = questions.length;
  const question = questions[index];
  const wide = useMemo(
    () => question?.choices.some((choice) => choice.length > 28) ?? false,
    [question],
  );

  if (total === 0) {
    return <p className="text-muted">No exercises in this set yet.</p>;
  }

  if (done) {
    const ratio = correctCount / total;
    return (
      <section className="rounded-card border border-line bg-card p-6">
        <p className="text-xs font-semibold tracking-wide text-olive uppercase">{title}</p>
        <h3 className="mt-1 font-display text-3xl font-semibold text-ink">
          {correctCount} / {total}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {ratio >= 0.8
            ? "That’s a solid pass. The chapter is marked studied on this device."
            : "Under 80%. The forms are still on the verb cards — listen once more, then run it again."}
        </p>
        <button
          type="button"
          className="mt-4 rounded-full bg-terra px-4 py-3 text-sm font-semibold text-paper"
          onClick={() => {
            setIndex(0);
            setPicked(null);
            setCorrectCount(0);
            setDone(false);
          }}
        >
          Try again
        </button>
      </section>
    );
  }

  const answered = picked !== null;
  const isCorrect = picked === question.correct;

  return (
    <section className="rounded-card border border-line bg-card p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-xs font-semibold tracking-wide text-olive uppercase">{title}</p>
        <p className="text-sm text-muted">
          {index + 1} / {total}
        </p>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper-deep">
        <div
          className="h-full bg-terra"
          style={{ width: `${(index / total) * 100}%` }}
        />
      </div>
      <div className="mt-4 flex items-start gap-3">
        {question.hear ? <SpeakButton text={question.hear} /> : null}
        <h3 className="pt-1 font-display text-2xl leading-snug font-semibold text-ink">
          <ItalianText text={question.prompt} />
        </h3>
      </div>
      <div className={cn("mt-4 grid gap-2", !wide && "sm:grid-cols-2")}>
        {question.choices.map((choice) => {
          const state = !answered
            ? "idle"
            : choice === question.correct
              ? "right"
              : choice === picked
                ? "wrong"
                : "dim";
          return (
            <button
              key={choice}
              type="button"
              disabled={answered}
              onClick={() => {
                setPicked(choice);
                if (choice === question.correct) setCorrectCount((count) => count + 1);
              }}
              className={cn(
                "rounded-2xl border px-3 py-3 text-left text-sm font-semibold",
                state === "idle" && "border-line bg-paper text-ink hover:border-terra",
                state === "right" && "border-olive bg-olive text-paper",
                state === "wrong" && "border-terra bg-terra text-paper",
                state === "dim" && "border-line bg-paper text-muted",
              )}
            >
              <ItalianText text={choice} />
            </button>
          );
        })}
      </div>
      {answered ? (
        <div className="mt-4">
          <p className={cn("text-sm font-semibold", isCorrect ? "text-olive" : "text-terra")}>
            {isCorrect ? "Giusto." : `Not quite. It’s «${question.correct}».`}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            <ItalianText text={question.why} />
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-full bg-ink px-4 py-3 text-sm font-semibold text-paper"
              onClick={() => {
                if (index + 1 >= total) {
                  const score = correctCount;
                  saveScore(deckId, score, total);
                  setDone(true);
                  return;
                }
                setIndex((value) => value + 1);
                setPicked(null);
              }}
            >
              {index + 1 >= total ? "See score" : "Next"}
            </button>
            {deckId !== "parole" && deckId !== "frasi" ? (
              <Link
                to="/tempi/$slug"
                params={{ slug: deckId }}
                className="rounded-full border border-line bg-paper px-4 py-3 text-sm font-semibold text-ink"
              >
                Review the chapter
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
