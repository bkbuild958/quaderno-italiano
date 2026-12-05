import { previewPathPrefix } from "@/lib/preview-path-prefix";

type Listener = () => void;

let token = 0;
let activeId: string | null = null;
let audio: HTMLAudioElement | null = null;
let native: SpeechSynthesisUtterance | null = null;
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

export function getSpeechId() {
  return activeId;
}

export function subscribeSpeech(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function clearAudio() {
  if (!audio) return;
  audio.onended = null;
  audio.onerror = null;
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
  audio = null;
}

export function stopSpeech() {
  token += 1;
  clearAudio();
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  native = null;
  if (activeId) {
    activeId = null;
    emit();
  }
}

function clipUrl(text: string) {
  const prefix =
    typeof window === "undefined"
      ? ""
      : (previewPathPrefix(window.location.hostname, window.location.pathname) ?? "");
  return `${prefix}/api/speak?q=${encodeURIComponent(text)}`;
}

function chunksFor(text: string, slow: boolean) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!slow) {
    if (clean.length <= 180) return [clean];
    const parts = clean.split(/(?<=[,.;:—])\s+/);
    const out: string[] = [];
    let buf = "";
    for (const part of parts) {
      if ((buf + " " + part).trim().length > 170) {
        if (buf) out.push(buf);
        buf = part;
      } else {
        buf = buf ? `${buf} ${part}` : part;
      }
    }
    if (buf) out.push(buf);
    return out.length ? out : [clean.slice(0, 180)];
  }
  return clean.split(" ").filter(Boolean);
}

function playClip(text: string) {
  const el = new Audio(clipUrl(text));
  el.preload = "auto";
  audio = el;
  return new Promise<void>((resolve, reject) => {
    const fail = () => reject(new Error("clip"));
    el.onended = () => resolve();
    el.onerror = fail;
    void el.play().catch(fail);
  });
}

function italianVoice() {
  const synth = window.speechSynthesis;
  const voices = synth.getVoices();
  return (
    voices.find((item) => item.lang.toLowerCase() === "it-it") ??
    voices.find((item) => item.lang.toLowerCase().startsWith("it"))
  );
}

function speakNative(text: string, slow: boolean) {
  return new Promise<void>((resolve) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      resolve();
      return;
    }
    const synth = window.speechSynthesis;
    const utter = new SpeechSynthesisUtterance(text);
    native = utter;
    utter.lang = "it-IT";
    utter.rate = slow ? 0.72 : 0.92;
    const voice = italianVoice();
    if (voice) utter.voice = voice;
    utter.onend = () => resolve();
    utter.onerror = () => resolve();
    window.setTimeout(resolve, Math.min(12000, 1200 + text.length * 90));
    synth.resume();
    synth.cancel();
    window.setTimeout(() => {
      synth.resume();
      synth.speak(utter);
    }, 60);
  });
}

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

if (typeof window !== "undefined" && window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    window.speechSynthesis.getVoices();
  });
}

export function speakItalian(id: string, text: string, slow: boolean) {
  if (!text.trim()) return;
  if (activeId === id) {
    stopSpeech();
    return;
  }
  stopSpeech();
  const mine = token;
  activeId = id;
  emit();
  const parts = chunksFor(text, slow);

  void (async () => {
    let heard = false;
    try {
      for (let index = 0; index < parts.length; index += 1) {
        if (mine !== token) return;
        await playClip(parts[index]);
        heard = true;
        if (slow && index < parts.length - 1) await wait(140);
      }
    } catch {
      if (mine !== token || heard) return;
      await speakNative(text, slow);
    } finally {
      if (mine === token) {
        activeId = null;
        audio = null;
        emit();
      }
    }
  })();
}
