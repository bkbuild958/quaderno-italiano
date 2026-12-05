import type { Block } from "@/lib/curriculum/types";
import { ExampleLine } from "@/components/example-line";
import { ItalianText } from "@/components/italian-text";

export function BlockList({ blocks }: { blocks: Block[] }) {
  return (
    <div className="grid gap-4">
      {blocks.map((block) => (
        <article key={block.title} className="rounded-card border border-line bg-card p-5">
          <h3 className="font-display text-xl font-semibold text-ink">
            <ItalianText text={block.title} />
          </h3>
          <div className="mt-2 grid gap-2 text-sm leading-relaxed text-ink">
            {block.body.map((paragraph) => (
              <p key={paragraph}>
                <ItalianText text={paragraph} />
              </p>
            ))}
          </div>
          {block.examples && block.examples.length > 0 ? (
            <div className="mt-3">
              {block.examples.map((example) => (
                <ExampleLine key={example.it} {...example} />
              ))}
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}

export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="grid gap-2 text-sm leading-relaxed text-ink">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>
          <ItalianText text={paragraph} />
        </p>
      ))}
    </div>
  );
}
