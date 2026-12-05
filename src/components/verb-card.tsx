import { SpeakButton } from "@/components/speak-button";
import { ExampleLine } from "@/components/example-line";
import { ItalianText } from "@/components/italian-text";
import type { ReferenceItem, Verb } from "@/lib/curriculum/types";

const SUBJECT: Record<string, string> = {
  io: "I",
  tu: "you",
  "lui / lei": "he / she",
  noi: "we",
  voi: "you all",
  loro: "they",
  Lei: "you (formal)",
  "tu negativo": "you, negative",
};

function speakLine(label: string, form: string) {
  if (label === "tu negativo") return form;
  return `${label} ${form}`;
}

export function VerbCard({ verb, tone }: { verb: Verb; tone: "regular" | "irregular" }) {
  return (
    <article className="overflow-hidden rounded-card border border-line bg-card">
      <header
        className={
          tone === "regular"
            ? "flex items-start gap-3 border-b border-line bg-terra/10 px-4 py-3"
            : "flex items-start gap-3 border-b border-line bg-olive/10 px-4 py-3"
        }
      >
        <SpeakButton text={verb.infinitive} label={verb.infinitive} />
        <div className="min-w-0 pt-1">
          <h3 lang="it" className="font-display text-2xl leading-none font-semibold text-ink">
            {verb.infinitive}
          </h3>
          <p className="mt-1 text-sm text-muted">{verb.english}</p>
        </div>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            {verb.infinitive}, {verb.english}: subject and conjugated form
          </caption>
          <thead>
            <tr className="border-b border-line bg-paper-deep/60 text-xs tracking-wide text-muted uppercase">
              <th scope="col" className="px-4 py-2 font-semibold">
                Subject
              </th>
              <th scope="col" className="px-3 py-2 font-semibold">
                <span lang="it" className="normal-case italic">
                  {verb.infinitive}
                </span>
              </th>
              <th scope="col" className="w-14 px-2 py-2">
                <span className="sr-only">Listen</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {verb.rows.map((row) => (
              <tr key={`${verb.infinitive}-${row.label}`} className="border-b border-line last:border-0">
                <th scope="row" className="px-4 py-2.5 align-middle font-normal">
                  <span lang="it" className="text-base italic text-ink">
                    {row.label}
                  </span>
                  {SUBJECT[row.label] ? (
                    <span className="mt-0.5 block text-xs text-muted">{SUBJECT[row.label]}</span>
                  ) : null}
                </th>
                <td className="px-3 py-2.5 align-middle">
                  <span lang="it" className="font-display text-xl leading-snug text-ink">
                    {row.form}
                  </span>
                </td>
                <td className="px-2 py-1.5 align-middle">
                  <SpeakButton
                    text={speakLine(row.label, row.form)}
                    label={`${verb.infinitive}, ${row.label}`}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-4 pb-2">
        <ExampleLine {...verb.example} />
        {verb.note ? (
          <p className="pb-3 text-sm leading-relaxed text-muted">
            <ItalianText text={verb.note} />
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function ReferenceList({ items }: { items: ReferenceItem[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li key={item.infinitive} className="rounded-card border border-line bg-card p-4">
          <div className="flex items-start gap-3">
            <SpeakButton text={item.example.it} label={item.infinitive} />
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold text-ink">
                <span lang="it">{item.infinitive}</span>
                <span className="ml-2 text-sm font-normal text-muted">{item.english}</span>
              </p>
              <p className="text-sm font-semibold text-olive">
                <ItalianText text={item.detail} />
              </p>
              <p lang="it" className="mt-1 font-display text-base italic text-ink">
                {item.example.it}
              </p>
              <p className="text-sm text-muted">{item.example.en}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
