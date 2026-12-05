import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ItalianText } from "@/components/italian-text";
import { SpeakButton } from "@/components/speak-button";
import { phraseGroups } from "@/lib/curriculum/phrases";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/frasi")({
  component: PhrasesPage,
  head: () => ({ meta: [{ title: "Frasi · Quaderno Italiano" }] }),
});

function PhrasesPage() {
  const [slug, setSlug] = useState(phraseGroups[0].slug);
  const [query, setQuery] = useState("");
  const markStudied = useProgress((state) => state.markStudied);
  const studied = useProgress((state) => state.studied.frasi);
  const group = phraseGroups.find((item) => item.slug === slug) ?? phraseGroups[0];
  const needle = query.trim().toLowerCase();
  const phrases = useMemo(() => {
    if (!needle) return group.phrases;
    return group.phrases.filter((phrase) =>
      `${phrase.it} ${phrase.en} ${phrase.note}`.toLowerCase().includes(needle),
    );
  }, [group, needle]);

  return (
    <div className="grid gap-6">
      <header className="overflow-hidden rounded-card border border-line bg-card">
        <img src={group.image} alt={group.alt} className="h-52 w-full object-cover sm:h-64" />
        <div className="grid gap-3 p-5 sm:p-6">
          <p className="text-xs font-semibold tracking-wide text-terra uppercase">{group.kicker}</p>
          <div className="flex items-start gap-3">
            <SpeakButton text={group.title} />
            <h1 lang="it" className="font-display text-4xl font-semibold text-ink">
              {group.title}
            </h1>
          </div>
          {group.intro.map((paragraph) => (
            <p key={paragraph} className="max-w-2xl text-sm leading-relaxed text-ink">
              {paragraph}
            </p>
          ))}
        </div>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {phraseGroups.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => setSlug(item.slug)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold",
              item.slug === group.slug
                ? "border-ink bg-ink text-paper"
                : "border-line bg-card text-ink",
            )}
          >
            {item.title}
          </button>
        ))}
      </div>

      <label className="block">
        <span className="text-xs font-semibold tracking-wide text-muted uppercase">Search this set</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="bill, luck, scusi…"
          className="mt-1 w-full rounded-2xl border border-line bg-card px-4 py-3 text-base text-ink"
        />
      </label>

      <ul className="grid gap-3">
        {phrases.map((phrase) => (
          <li key={phrase.it} className="rounded-card border border-line bg-card p-4">
            <div className="flex items-start gap-3">
              <SpeakButton text={phrase.it} label={phrase.it} />
              <div className="min-w-0 pt-1">
                <h2 lang="it" className="font-display text-xl leading-snug font-semibold text-ink italic">
                  {phrase.it}
                </h2>
                <p className="mt-1 text-sm text-ink">{phrase.en}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  <ItalianText text={phrase.note} />
                </p>
              </div>
            </div>
          </li>
        ))}
        {phrases.length === 0 ? (
          <li className="rounded-card border border-line bg-card p-4 text-sm text-muted">
            No phrase matches. Try another set.
          </li>
        ) : null}
      </ul>

      <button
        type="button"
        onClick={() => markStudied("frasi")}
        className="justify-self-start rounded-full border border-line bg-card px-4 py-3 text-sm font-semibold text-ink"
      >
        {studied ? "Phrases marked studied" : "Mark phrases studied"}
      </button>
    </div>
  );
}
