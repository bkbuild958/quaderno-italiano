import { italianParts } from "@/lib/italian-prose";

export function ItalianText({ text }: { text: string }) {
  return italianParts(text).map((part, index) =>
    part.italic ? (
      <em key={index} lang="it" className="italic">
        {part.text}
      </em>
    ) : (
      <span key={index}>{part.text}</span>
    ),
  );
}
