import { createFileRoute, Link } from "@tanstack/react-router";
import * as Tabs from "@radix-ui/react-tabs";
import { useState } from "react";
import { getLesson, lessons, neighborLessons } from "@/lib/curriculum";
import { lessonDrills } from "@/lib/curriculum/questions";
import { BlockList, Prose } from "@/components/blocks";
import { ItalianText } from "@/components/italian-text";
import { Quiz } from "@/components/quiz";
import { SpeakButton } from "@/components/speak-button";
import { ReferenceList, VerbCard } from "@/components/verb-card";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/tempi/$slug")({
  component: TensePage,
  head: ({ params }) => {
    const lesson = getLesson(params.slug);
    return {
      meta: [{ title: lesson ? `${lesson.nameIt} · Quaderno Italiano` : "Quaderno Italiano" }],
    };
  },
});

const TABS = [
  { id: "uso", label: "Come si usa" },
  { id: "regolari", label: "Regolari" },
  { id: "irregolari", label: "Irregolari" },
  { id: "esercizi", label: "Esercizi" },
] as const;

function visibleTabs(lesson: { regulars: unknown[]; irregulars: unknown[] }) {
  return TABS.filter((tab) => {
    if (tab.id === "regolari") return lesson.regulars.length > 0;
    if (tab.id === "irregolari") return lesson.irregulars.length > 0;
    return true;
  });
}

function TensePage() {
  const { slug } = Route.useParams();
  const lesson = getLesson(slug);
  const markStudied = useProgress((state) => state.markStudied);
  const studied = useProgress((state) => state.studied[slug]);

  if (!lesson) {
    return (
      <div className="py-12">
        <h1 className="font-display text-4xl font-semibold text-ink">That tense isn’t in the notebook.</h1>
        <Link to="/" className="mt-4 inline-block font-semibold text-terra">
          Back to the course
        </Link>
      </div>
    );
  }

  const { prev, next } = neighborLessons(lesson.slug);
  const drills = lessonDrills(lesson);
  const [pickedDrill, setPickedDrill] = useState<string | null>(null);
  const drill = drills.find((item) => item.id === pickedDrill) ?? drills[0];
  const tabs = visibleTabs(lesson);

  return (
    <article className="grid gap-6">
      <header className="overflow-hidden rounded-card border border-line bg-card">
        <img src={lesson.image} alt={lesson.alt} className="h-56 w-full object-cover sm:h-72" />
        <div className="grid gap-3 p-5 sm:p-6">
          <p className="text-xs font-semibold tracking-wide text-terra uppercase">
            {String(lesson.order).padStart(2, "0")} / {String(lessons.length).padStart(2, "0")}
            {studied ? " · studied" : ""}
          </p>
          <div className="flex items-start gap-3">
            <SpeakButton text={lesson.nameIt} label={lesson.nameIt} />
            <div>
              <h1 lang="it" className="font-display text-4xl leading-tight font-semibold text-ink">
                {lesson.nameIt}
              </h1>
              <p className="mt-1 text-sm text-muted">{lesson.nameEn}</p>
            </div>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-ink">
            <ItalianText text={lesson.tagline} />
          </p>
        </div>
      </header>

      <Tabs.Root defaultValue="uso" className="grid gap-4">
        <Tabs.List className="flex gap-2 overflow-x-auto pb-1" aria-label="Chapter sections">
          {tabs.map((tab) => (
            <Tabs.Trigger
              key={tab.id}
              value={tab.id}
              className={cn(
                "shrink-0 rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold text-ink",
                "data-[state=active]:border-ink data-[state=active]:bg-ink data-[state=active]:text-paper",
              )}
            >
              {tab.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <Tabs.Content value="uso" className="grid gap-4">
          <Prose paragraphs={lesson.overview} />
          <BlockList blocks={lesson.uses} />
          <h2 className="font-display text-2xl font-semibold text-ink">How it’s built</h2>
          <BlockList blocks={lesson.formation} />
          <h2 className="font-display text-2xl font-semibold text-ink">Watch outs</h2>
          <BlockList blocks={lesson.pitfalls} />
          <p className="rounded-card border border-gold-deep/30 bg-gold/30 px-4 py-3 text-sm leading-relaxed text-ink">
            <ItalianText text={lesson.remember} />
          </p>
        </Tabs.Content>

        <Tabs.Content value="regolari" className="grid gap-4">
          <div className="rounded-card border border-terra/30 bg-terra/10 p-4">
            <p className="text-xs font-semibold tracking-wide text-terra uppercase">Verbi regolari</p>
            <div className="mt-2">
              <Prose paragraphs={lesson.regularIntro} />
            </div>
          </div>
          {lesson.regulars.map((verb) => (
            <VerbCard key={verb.infinitive} verb={verb} tone="regular" />
          ))}
        </Tabs.Content>

        <Tabs.Content value="irregolari" className="grid gap-4">
          <div className="rounded-card border border-olive/30 bg-olive/10 p-4">
            <p className="text-xs font-semibold tracking-wide text-olive uppercase">Verbi irregolari</p>
            <div className="mt-2">
              <Prose paragraphs={lesson.irregularIntro} />
            </div>
          </div>
          {lesson.irregulars.map((verb) => (
            <VerbCard key={verb.infinitive} verb={verb} tone="irregular" />
          ))}
          {lesson.reference && lesson.reference.length > 0 ? (
            <div className="grid gap-3">
              <h2 className="font-display text-2xl font-semibold text-ink">
                {lesson.referenceTitle}
              </h2>
              {lesson.referenceIntro ? <Prose paragraphs={lesson.referenceIntro} /> : null}
              <ReferenceList items={lesson.reference} />
            </div>
          ) : null}
        </Tabs.Content>

        <Tabs.Content value="esercizi" className="grid gap-4">
          <p className="text-sm leading-relaxed text-muted">
            {lesson.slug === "presente"
              ? "One practice for the regular patterns, every pronoun from io to loro."
              : lesson.slug === "presente-irregolare"
                ? "Each irregular verb has its own chart above and its own practice here, about twelve items."
                : "Usage questions first, then every subject on each verb card — io, tu, lui/lei, noi, voi, and loro. Eighty percent marks the chapter studied."}
          </p>
          {drills.length > 1 ? (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {drills.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPickedDrill(item.id)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold",
                    item.id === drill.id
                      ? "border-ink bg-ink text-paper"
                      : "border-line bg-card text-ink",
                  )}
                >
                  {item.title}
                </button>
              ))}
            </div>
          ) : null}
          <p className="text-sm text-muted">{drill.blurb}</p>
          <Quiz key={drill.id} deckId={drill.id} title={drill.title} questions={drill.questions} />
        </Tabs.Content>
      </Tabs.Root>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          className="rounded-full border border-line bg-card px-4 py-3 text-sm font-semibold text-ink"
          onClick={() => markStudied(lesson.slug)}
        >
          {studied ? "Studied" : "Mark chapter studied"}
        </button>
        <div className="flex gap-2">
          {prev ? (
            <Link
              to="/tempi/$slug"
              params={{ slug: prev.slug }}
              className="rounded-full border border-line bg-card px-4 py-3 text-sm font-semibold text-ink"
            >
              {prev.nameIt}
            </Link>
          ) : null}
          {next ? (
            <Link
              to="/tempi/$slug"
              params={{ slug: next.slug }}
              className="rounded-full bg-terra px-4 py-3 text-sm font-semibold text-paper"
            >
              {next.nameIt}
            </Link>
          ) : (
            <Link to="/parole" className="rounded-full bg-terra px-4 py-3 text-sm font-semibold text-paper">
              Parole
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
