import { createFileRoute } from "@tanstack/react-router";

const MAX = 220;

async function italianAudio(text: string) {
  const upstream = new URL("https://translate.googleapis.com/translate_tts");
  upstream.searchParams.set("ie", "UTF-8");
  upstream.searchParams.set("client", "gtx");
  upstream.searchParams.set("tl", "it");
  upstream.searchParams.set("q", text);
  const res = await fetch(upstream, {
    headers: {
      "User-Agent": "Mozilla/5.0",
      Referer: "https://translate.google.com/",
    },
  });
  if (!res.ok) return null;
  const bytes = await res.arrayBuffer();
  if (bytes.byteLength < 200) return null;
  return bytes;
}

export const Route = createFileRoute("/api/speak")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const raw = new URL(request.url).searchParams.get("q") ?? "";
        const text = raw.replace(/\s+/g, " ").trim().slice(0, MAX);
        if (!text) return new Response("Missing text", { status: 400 });
        try {
          const bytes = await italianAudio(text);
          if (!bytes) return new Response("No audio", { status: 502 });
          return new Response(bytes, {
            headers: {
              "Content-Type": "audio/mpeg",
              "Cache-Control": "public, max-age=86400",
            },
          });
        } catch {
          return new Response("No audio", { status: 502 });
        }
      },
    },
  },
});
