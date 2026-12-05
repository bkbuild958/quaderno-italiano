import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ItalianText } from "@/components/italian-text";
import { ExampleLine } from "@/components/example-line";
import { SpeakButton } from "@/components/speak-button";
import { themes } from "@/lib/curriculum/vocabulary";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/parole")({
  component: WordsPage,
  head: () => ({ meta: [{ title: "Parole · Quaderno Italiano" }] }),
});

function WordsPage() {
  const [slug, setSlug] = useState(themes[0].slug);
  const [query, setQuery] = useState("");
  const markStudied = useProgress((state) => state.markStudied);
  const studied = useProgress((state) => state.studied.parole);
  const theme = themes.find((item) => item.slug === slug) ?? themes[0];
  const needle = query.trim().toLowerCase();
  const words = useMemo(() => {
    if (!needle) return theme.words;
    return theme.words.filter((word) =>
      `${word.it} ${word.en} ${word.example.it} ${word.example.en}`.toLowerCase().includes(needle),
    );
  }, [theme, needle]);

  return (
    <div className="grid gap-6">
      <header className="overflow-hidden rounded-card border border-line bg-card">
        <img src={theme.image} alt={theme.alt} className="h-52 w-full object-cover sm:h-64" />
        <div className="grid gap-3 p-5 sm:p-6">
          <p className="text-xs font-semibold tracking-wide text-olive uppercase">{theme.kicker}</p>
          <div className="flex items-start gap-3">
            <SpeakButton text={theme.title} />
            <h1 lang="it" className="font-display text-4xl font-semibold text-ink">
              {theme.title}
            </h1>
          </div>
          {theme.intro.map((paragraph) => (
            <p key={paragraph} className="max-w-2xl text-sm leading-relaxed text-ink">
              {paragraph}
            </p>
          ))}
        </div>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {themes.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => setSlug(item.slug)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold",
              item.slug === theme.slug
                ? "border-ink bg-ink text-paper"
                : "border-line bg-card text-ink",
            )}
          >
            {item.title}
          </button>
        ))}
      </div>

      <label className="block">
        <span className="text-xs font-semibold tracking-wide text-muted uppercase">Search this shelf</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="limone, train, rosso…"
          className="mt-1 w-full rounded-2xl border border-line bg-card px-4 py-3 text-base text-ink"
        />
      </label>

      <ul className="grid gap-3">
        {words.map((word) => (
          <li key={word.it} className="rounded-card border border-line bg-card p-4">
            <div className="flex items-start gap-3">
              <SpeakButton text={word.it} label={word.it} />
              <div className="min-w-0">
                <h2 lang="it" className="font-display text-2xl leading-tight font-semibold text-ink">
                  {word.it}
                </h2>
                <p className="text-sm text-muted">{word.en}</p>
                {word.note ? (
                  <p className="mt-1 text-sm leading-relaxed text-ink">
                    <ItalianText text={word.note} />
                  </p>
                ) : null}
              </div>
            </div>
            <div className="mt-2 pl-0 sm:pl-14">
              <ExampleLine {...word.example} />
            </div>
          </li>
        ))}
        {words.length === 0 ? (
          <li className="rounded-card border border-line bg-card p-4 text-sm text-muted">
            Nothing on this shelf matches. Try another theme, or clear the search.
          </li>
        ) : null}
      </ul>

      <button
        type="button"
        onClick={() => markStudied("parole")}
        className="justify-self-start rounded-full border border-line bg-card px-4 py-3 text-sm font-semibold text-ink"
      >
        {studied ? "Vocabulary marked studied" : "Mark vocabulary studied"}
      </button>
    </div>
  );
}
