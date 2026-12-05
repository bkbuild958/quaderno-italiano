import type { Example } from "@/lib/curriculum/types";
import { SpeakButton } from "@/components/speak-button";

export function ExampleLine({ it, en }: Example) {
  return (
    <div className="flex items-start gap-3 border-t border-line py-3 first:border-t-0">
      <SpeakButton text={it} />
      <div className="min-w-0 pt-1">
        <p lang="it" className="font-display text-lg leading-snug italic text-ink">
          {it}
        </p>
        <p className="mt-1 text-sm text-muted">{en}</p>
      </div>
    </div>
  );
}
