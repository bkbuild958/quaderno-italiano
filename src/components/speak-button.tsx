import { Ear } from "lucide-react";
import { useSyncExternalStore } from "react";
import { getSpeechId, speakItalian, subscribeSpeech } from "@/lib/speech";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

type SpeakButtonProps = {
  text: string;
  label?: string;
  className?: string;
};

export function SpeakButton({ text, label, className }: SpeakButtonProps) {
  const id = `speak:${text}`;
  const playing = useSyncExternalStore(
    subscribeSpeech,
    () => getSpeechId() === id,
    () => false,
  );
  const slow = useProgress((state) => state.slow);

  return (
    <button
      type="button"
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-gold-deep/30 bg-gold text-ink shadow-sm transition",
        "hover:bg-gold-deep hover:text-paper",
        playing && "bg-terra text-paper",
        className,
      )}
      aria-label={playing ? `Stop ${label ?? text}` : `Listen: ${label ?? text}`}
      aria-pressed={playing}
      onClick={() => speakItalian(id, text, slow)}
    >
      <Ear className="size-5" strokeWidth={2.25} aria-hidden="true" />
    </button>
  );
}
