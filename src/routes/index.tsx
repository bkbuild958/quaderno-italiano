import { createFileRoute, Link } from "@tanstack/react-router";
import { Ear } from "lucide-react";
import { lessons } from "@/lib/curriculum";
import { SpeakButton } from "@/components/speak-button";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/")({ component: Home });

const CHAPTERS = [
  ...lessons.map((lesson) => lesson.slug),
  "parole",
  "frasi",
];

function Home() {
  const studied = useProgress((state) => state.studied);
  const done = CHAPTERS.filter((id) => studied[id]).length;

  return (
    <div className="grid gap-8">
      <section className="overflow-hidden rounded-card border border-line bg-card">
        <img
          src="/illustrations/piazza.jpg"
          alt="Watercolor of a Roman piazza with a fountain, a Vespa, lemons, and a café"
          className="h-64 w-full object-cover sm:h-80"
        />
        <div className="grid gap-4 p-5 sm:p-7">
          <p className="text-xs font-semibold tracking-wide text-terra uppercase">Un quaderno illustrato</p>
          <div className="flex items-start gap-3">
            <SpeakButton text="Quaderno italiano" label="Quaderno italiano" />
            <h1 className="font-display text-4xl leading-tight font-semibold text-ink sm:text-5xl">
              Italian you can hear
            </h1>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-muted">
            Seven tenses. The present is split: regular verbs in one chapter, each irregular verb on its own. Then the words and the
            phrases people actually say. Every new form has an ear — press it to hear the Italian.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-2 font-semibold text-ink">
              <Ear className="size-4" aria-hidden="true" />
              Ear = listen
            </span>
            <span className="rounded-full border border-line bg-paper px-3 py-2 font-semibold text-ink">
              {done} of {CHAPTERS.length} chapters studied
            </span>
            <Link
              to="/pratica"
              className="rounded-full bg-terra px-4 py-2 font-semibold text-paper"
            >
              Practice
            </Link>
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold text-ink">Tempi verbali</h2>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
          The present is two chapters. Regular conjugations stay together. Irregulars are separate, with a chart and a practice for each verb.
        </p>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {lessons.map((lesson) => (
            <li key={lesson.slug}>
              <Link
                to="/tempi/$slug"
                params={{ slug: lesson.slug }}
                className="flex gap-3 rounded-card border border-line bg-card p-3"
              >
                <img
                  src={lesson.image}
                  alt=""
                  className="h-20 w-24 shrink-0 rounded-2xl object-cover"
                />
                <span className="min-w-0">
                  <span className="text-xs font-semibold text-terra">
                    {String(lesson.order).padStart(2, "0")}
                    {studied[lesson.slug] ? " · studied" : ""}
                  </span>
                  <span lang="it" className="mt-1 block font-display text-xl leading-tight font-semibold text-ink">
                    {lesson.nameIt}
                  </span>
                  <span className="mt-1 block text-sm text-muted">{lesson.nameEn}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <Link to="/parole" className="overflow-hidden rounded-card border border-line bg-card">
          <img src="/illustrations/mercato.jpg" alt="" className="h-40 w-full object-cover" />
          <span className="block p-4">
            <span className="text-xs font-semibold tracking-wide text-olive uppercase">
              {studied.parole ? "Studied" : "Vocabolario"}
            </span>
            <span className="mt-1 block font-display text-2xl font-semibold text-ink">Parole</span>
            <span className="mt-1 block text-sm text-muted">
              Bar, market, travel, city, home, people, numbers, adjectives — with an example you can hear.
            </span>
          </span>
        </Link>
        <Link to="/frasi" className="overflow-hidden rounded-card border border-line bg-card">
          <img src="/illustrations/saluto.jpg" alt="" className="h-40 w-full object-cover" />
          <span className="block p-4">
            <span className="text-xs font-semibold tracking-wide text-olive uppercase">
              {studied.frasi ? "Studied" : "Frasi utili"}
            </span>
            <span className="mt-1 block font-display text-2xl font-semibold text-ink">Frasi</span>
            <span className="mt-1 block text-sm text-muted">
              Greetings, the table, directions, shops, stations, help, and the little words that sound like a person.
            </span>
          </span>
        </Link>
      </section>
    </div>
  );
}
