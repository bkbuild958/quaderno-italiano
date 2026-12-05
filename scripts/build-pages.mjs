import { createHash } from "node:crypto";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "vite";

const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

const curriculum = await vite.ssrLoadModule("/src/lib/curriculum/index.ts");
const phrasesMod = await vite.ssrLoadModule("/src/lib/curriculum/phrases.ts");
const vocabMod = await vite.ssrLoadModule("/src/lib/curriculum/vocabulary.ts");
const questions = await vite.ssrLoadModule("/src/lib/curriculum/questions.ts");
const prose = await vite.ssrLoadModule("/src/lib/italian-prose.ts");
await vite.close();

function esc(value) {
  return String(value)
    .replaceAll("&", "\u0026amp;")
    .replaceAll("<", "\u0026lt;")
    .replaceAll(">", "\u0026gt;")
    .replaceAll('"', "\u0026quot;");
}

function htmlProse(text) {
  return prose
    .italianParts(String(text))
    .map((part) => (part.italic ? `<em lang="it">${esc(part.text)}</em>` : esc(part.text)))
    .join("");
}

function image(path) {
  return String(path ?? "").replace(/^\//, "public/");
}

function blocks(list) {
  return (list ?? []).map((block) => ({
    title: block.title,
    body: block.body.map(htmlProse),
    examples: block.examples ?? [],
  }));
}

function verbs(list) {
  return list.map((verb) => ({
    infinitive: verb.infinitive,
    english: verb.english,
    note: verb.note ? htmlProse(verb.note) : "",
    example: verb.example,
    rows: verb.rows,
  }));
}

const data = {
  lessons: curriculum.lessons.map((lesson) => ({
    slug: lesson.slug,
    nameIt: lesson.nameIt,
    nameEn: lesson.nameEn,
    tagline: lesson.tagline,
    image: image(lesson.image),
    alt: lesson.alt,
    overview: lesson.overview.map(htmlProse),
    uses: blocks(lesson.uses),
    formation: blocks(lesson.formation),
    regularIntro: lesson.regularIntro.map(htmlProse),
    regulars: verbs(lesson.regulars),
    irregularIntro: lesson.irregularIntro.map(htmlProse),
    irregulars: verbs(lesson.irregulars),
    pitfalls: blocks(lesson.pitfalls),
    remember: htmlProse(lesson.remember),
    referenceTitle: lesson.referenceTitle ?? "",
    referenceIntro: (lesson.referenceIntro ?? []).map(htmlProse),
    reference: (lesson.reference ?? []).map((item) => ({
      infinitive: item.infinitive,
      english: item.english,
      detail: htmlProse(item.detail),
      example: item.example,
    })),
    questions: questions.lessonDrills(lesson).map((drill) => ({
      id: drill.id,
      title: drill.title,
      blurb: drill.blurb,
      questions: drill.questions.map((item) => ({
        id: item.id,
        prompt: item.prompt,
        hear: item.hear ?? "",
        choices: item.choices,
        correct: item.correct,
        why: htmlProse(item.why),
      })),
    })),
  })),
  themes: vocabMod.themes.map((theme) => ({
    slug: theme.slug,
    title: theme.title,
    kicker: theme.kicker,
    image: image(theme.image),
    alt: theme.alt,
    intro: theme.intro.map(htmlProse),
    words: theme.words,
  })),
  phrases: phrasesMod.phraseGroups.map((group) => ({
    slug: group.slug,
    title: group.title,
    kicker: group.kicker,
    image: image(group.image),
    alt: group.alt,
    intro: group.intro.map(htmlProse),
    phrases: group.phrases,
  })),
};

function cleanLine(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

function clipPath(text) {
  const id = createHash("sha256").update(text).digest("hex").slice(0, 16);
  return `audio/${id}.mp3`;
}

const spoken = new Set();
function keep(text) {
  const line = cleanLine(text);
  if (line) spoken.add(line);
}
for (const lesson of data.lessons) {
  for (const verb of [...lesson.regulars, ...lesson.irregulars]) {
    for (const row of verb.rows) {
      keep(row.label === "tu negativo" ? row.form : `${row.label} ${row.form}`);
    }
    keep(verb.example?.it);
  }
  for (const block of [...lesson.uses, ...lesson.formation, ...lesson.pitfalls]) {
    for (const example of block.examples ?? []) keep(example.it);
  }
  for (const item of lesson.reference ?? []) keep(item.example?.it);
  for (const drill of lesson.questions) {
    for (const item of drill.questions) keep(item.hear);
  }
}
for (const theme of data.themes) {
  for (const word of theme.words) keep(word.it);
}
for (const group of data.phrases) {
  for (const phrase of group.phrases) keep(phrase.it);
}

mkdirSync(new URL("../audio/", import.meta.url), { recursive: true });
const clips = {};
let fetched = 0;
for (const line of spoken) {
  const rel = clipPath(line);
  clips[line] = rel;
  const dest = new URL(`../${rel}`, import.meta.url);
  if (existsSync(dest) && statSync(dest).size > 400) continue;
  const upstream = new URL("https://translate.googleapis.com/translate_tts");
  upstream.searchParams.set("ie", "UTF-8");
  upstream.searchParams.set("client", "gtx");
  upstream.searchParams.set("tl", "it");
  upstream.searchParams.set("q", line.slice(0, 180));
  let bytes = null;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const res = await fetch(upstream, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Referer: "https://translate.google.com/",
      },
    });
    const buf = Buffer.from(await res.arrayBuffer());
    if (res.ok && buf.length > 400) {
      bytes = buf;
      break;
    }
    await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
  }
  if (!bytes) throw new Error(`No audio for ${line}`);
  writeFileSync(dest, bytes);
  fetched += 1;
  if (fetched % 20 === 0) console.log("audio", fetched);
  await new Promise((resolve) => setTimeout(resolve, 40));
}
console.log("clips", spoken.size, "fetched", fetched);

const json = JSON.stringify(data).replaceAll("<", "\\u003c");
const clipJson = JSON.stringify(clips).replaceAll("<", "\\u003c");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Quaderno Italiano</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Outfit:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" rel="stylesheet">
<style>
:root {
  --areia: #f4efe6;
  --marfim: #fbf8f1;
  --tinta: #17241c;
  --musgo: #445046;
  --fio: #e0d8c8;
  --folha: #1e5c3f;
  --folha-soft: #e3f0e7;
  --ouro: #8a6a2f;
  --barro: #8f3d2c;
  --barro-soft: #f8ebe6;
  color: var(--tinta);
  background: var(--areia);
  font-family: Outfit, ui-sans-serif, system-ui, sans-serif;
  line-height: 1.5;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--areia); }
button { font: inherit; cursor: pointer; }
h1, h2, h3 { font-family: Fraunces, Georgia, serif; font-weight: 560; text-wrap: balance; }
h1 { margin: 4px 0 0; font-size: 2.35rem; line-height: 1.05; }
h2 { margin: 1.5rem 0 0.35rem; font-size: 1.45rem; }
h3 { margin: 1.1rem 0 0.25rem; font-size: 1.15rem; }
p { margin: 0.45rem 0 0; }
em { font-style: italic; }
.page { max-width: 40rem; margin: 0 auto; padding: 1.25rem 1.15rem 3rem; }
.kicker { margin: 0; color: var(--ouro); font-size: 0.78rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; }
.lede, .hint { color: var(--musgo); }
.hero, .card-img { width: 100%; height: 11rem; object-fit: cover; border: 1px solid var(--fio); border-radius: 1.2rem; background: var(--marfim); }
.hero { margin-top: 1rem; }
.list { list-style: none; margin: 0.8rem 0 0; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; }
.row { width: 100%; display: flex; align-items: center; gap: 0.75rem; text-align: left; border: 1px solid var(--fio); background: var(--marfim); border-radius: 1rem; padding: 0.65rem; color: inherit; text-decoration: none; }
.thumb { width: 3.4rem; height: 3.4rem; object-fit: cover; border-radius: 0.7rem; border: 1px solid var(--fio); flex: none; }
.row b { display: block; font-weight: 560; }
.row span { display: block; color: var(--musgo); font-size: 0.88rem; }
.back { display: inline-flex; margin: 0 0 0.8rem; color: var(--musgo); text-decoration: none; min-height: 2.5rem; align-items: center; }
.note { margin-top: 0.8rem; border: 1px solid var(--fio); background: var(--marfim); border-radius: 1rem; padding: 0.9rem 1rem; }
.note-k { margin: 0; color: var(--ouro); font-weight: 600; font-size: 0.92rem; }
.line { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.75rem; margin-top: 0.75rem; }
.it { margin: 0; font-family: Fraunces, Georgia, serif; font-size: 1.2rem; }
.en, .hint { margin: 0.15rem 0 0; color: var(--musgo); font-size: 0.92rem; }
.hear { flex: none; min-height: 2.5rem; border-radius: 999px; border: 1px solid var(--fio); background: #f3ead4; color: var(--tinta); padding: 0 0.8rem; }
.hear.on { background: var(--folha); color: var(--areia); border-color: var(--folha); }
table { width: 100%; border-collapse: collapse; margin-top: 0.45rem; }
caption { text-align: left; font-family: Fraunces, Georgia, serif; font-size: 1.15rem; padding-bottom: 0.35rem; }
th, td { text-align: left; padding: 0.4rem 0.35rem; border-top: 1px solid var(--fio); vertical-align: middle; }
th { font-weight: 560; }
td.form { font-family: Fraunces, Georgia, serif; font-size: 1.15rem; }
.scroll { overflow-x: auto; }
.verb { margin-top: 0.8rem; border: 1px solid var(--fio); background: var(--marfim); border-radius: 1rem; padding: 0.75rem 0.8rem 0.9rem; }
.primary { display: block; width: 100%; margin-top: 1rem; min-height: 3.1rem; border: 0; border-radius: 1rem; background: var(--folha); color: var(--areia); font-weight: 600; text-align: center; text-decoration: none; line-height: 3.1rem; }
.opt { display: block; width: 100%; text-align: left; margin-top: 0.5rem; min-height: 3rem; border-radius: 1rem; border: 1px solid var(--fio); background: var(--marfim); padding: 0.7rem 0.9rem; }
.opt.good { border-color: var(--folha); background: var(--folha-soft); }
.opt.bad { border-color: var(--barro); background: var(--barro-soft); }
.prompt { font-family: Fraunces, Georgia, serif; font-size: 1.35rem; margin-top: 0.4rem; }
.progress { color: var(--musgo); font-variant-numeric: tabular-nums; }
:focus-visible { outline: 2px solid var(--folha); outline-offset: 2px; }
</style>
</head>
<body>
<div id="app" class="page"></div>
<script type="application/json" id="lab-data">${json}</script>
<script type="application/json" id="clip-map">${clipJson}</script>
<script>
const data = JSON.parse(document.getElementById("lab-data").textContent);
const clips = JSON.parse(document.getElementById("clip-map").textContent);
const app = document.getElementById("app");
let speaking = "";
let quiz = null;
let clip = null;
let heldUtterance = null;

function esc(value) {
  return String(value)
    .replaceAll("&", "\\u0026amp;")
    .replaceAll("<", "\\u0026lt;")
    .replaceAll(">", "\\u0026gt;")
    .replaceAll('"', "\\u0026quot;");
}

function italianVoice() {
  if (!window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  return voices.find((item) => /it[-_]IT/i.test(item.lang)) || voices.find((item) => /^it/i.test(item.lang)) || null;
}

function speakNative(line) {
  if (!window.speechSynthesis) {
    speaking = "";
    paintHear();
    return;
  }
  const utter = new SpeechSynthesisUtterance(line);
  heldUtterance = utter;
  utter.lang = "it-IT";
  utter.rate = 0.92;
  const voice = italianVoice();
  if (voice) utter.voice = voice;
  utter.onend = utter.onerror = () => {
    if (speaking === line) speaking = "";
    paintHear();
  };
  const synth = window.speechSynthesis;
  synth.resume();
  window.setTimeout(() => {
    synth.resume();
    synth.speak(utter);
  }, 60);
}

function finishSpeak(line) {
  if (speaking === line) speaking = "";
  paintHear();
}

function speak(text) {
  const line = String(text || "").replace(/\\s+/g, " ").trim();
  if (!line) return;
  if (clip) {
    clip.onended = null;
    clip.onerror = null;
    clip.pause();
    clip = null;
  }
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  speaking = line;
  paintHear();
  const file = clips[line];
  if (!file) {
    speakNative(line);
    return;
  }
  const el = new Audio(file);
  clip = el;
  el.preload = "auto";
  el.onended = () => finishSpeak(line);
  el.onerror = () => speakNative(line);
  const played = el.play();
  if (played && played.catch) played.catch(() => speakNative(line));
}

function paintHear() {
  for (const button of app.querySelectorAll("[data-speak]")) {
    button.classList.toggle("on", button.dataset.speak === speaking);
  }
}

function hear(text) {
  return '<button class="hear" type="button" data-speak="' + esc(text) + '">Hear it</button>';
}

function line(it, en, note) {
  return '<div class="line"><div><p class="it" lang="it">' + esc(it) + '</p>' +
    (en ? '<p class="en">' + esc(en) + '</p>' : '') +
    (note ? '<p class="hint">' + esc(note) + '</p>' : '') +
    '</div>' + hear(it) + '</div>';
}

function blocks(list) {
  return (list || []).map((block) =>
    '<section class="note"><p class="note-k">' + esc(block.title) + '</p>' +
    block.body.map((part) => '<p>' + part + '</p>').join('') +
    (block.examples || []).map((example) => line(example.it, example.en)).join('') +
    '</section>'
  ).join('');
}

function verbCard(verb) {
  const rows = verb.rows.map((row) => {
    const said = row.label === "tu negativo" ? row.form : row.label + " " + row.form;
    return '<tr><th scope="row" lang="it"><em>' + esc(row.label) + '</em></th><td class="form" lang="it">' +
      esc(row.form) + '</td><td>' + hear(said) + '</td></tr>';
  }).join('');
  return '<article class="verb"><table><caption lang="it">' + esc(verb.infinitive) +
    ' <span class="en">· ' + esc(verb.english) + '</span></caption><tbody>' + rows +
    '</tbody></table>' + (verb.note ? '<p class="hint">' + verb.note + '</p>' : '') +
    line(verb.example.it, verb.example.en) + '</article>';
}

function lessonBy(slug) { return data.lessons.find((item) => item.slug === slug); }
function themeBy(slug) { return data.themes.find((item) => item.slug === slug); }
function phraseBy(slug) { return data.phrases.find((item) => item.slug === slug); }

function home() {
  const lessons = data.lessons.map((lesson) =>
    '<a class="row" href="#/tempi/' + lesson.slug + '"><img class="thumb" alt="" src="' + esc(lesson.image) + '"><span><b lang="it">' +
    esc(lesson.nameIt) + '</b><span>' + esc(lesson.nameEn) + '</span></span></a>'
  ).join('');
  const themes = data.themes.map((theme) =>
    '<a class="row" href="#/parole/' + theme.slug + '"><img class="thumb" alt="" src="' + esc(theme.image) + '"><span><b lang="it">' +
    esc(theme.title) + '</b><span>' + esc(theme.kicker) + '</span></span></a>'
  ).join('');
  const phrases = data.phrases.map((group) =>
    '<a class="row" href="#/frasi/' + group.slug + '"><img class="thumb" alt="" src="' + esc(group.image) + '"><span><b lang="it">' +
    esc(group.title) + '</b><span>' + esc(group.kicker) + '</span></span></a>'
  ).join('');
  return '<p class="kicker">Quaderno</p><h1>Italiano</h1><p class="lede">The present is split in two: regular verbs together, then each irregular verb on its own. Hear it uses the Italian voice on this phone or computer.</p>' +
    '<img class="hero" alt="Watercolor of a Roman piazza" src="public/illustrations/piazza.jpg">' +
    '<h2>Tempi</h2><div class="list">' + lessons + '</div>' +
    '<h2>Parole</h2><div class="list">' + themes + '</div>' +
    '<h2>Frasi</h2><div class="list">' + phrases + '</div>';
}

function practiceLinks(lesson) {
  if (lesson.questions.length < 2) {
    const only = lesson.questions[0];
    return '<a class="primary" href="#/tempi/' + lesson.slug + '/esercizi/' + only.id + '">Practice every subject</a>';
  }
  const rows = lesson.questions.map((drill) =>
    '<a class="row" href="#/tempi/' + lesson.slug + '/esercizi/' + drill.id + '"><span><b lang="it">' +
    esc(drill.title) + '</b><span>' + esc(drill.blurb) + ' · ' + drill.questions.length + ' items</span></span></a>'
  ).join('');
  const lede = lesson.slug === "presente-irregolare"
    ? "Each verb has its own practice, about twelve items, every pronoun."
    : lesson.slug === "presente"
      ? "One set for the regular patterns, every pronoun."
      : "Every subject of every verb.";
  return '<h2>Practice</h2><p class="lede">' + lede + '</p><div class="list">' + rows + '</div>';
}

function lessonPage(lesson) {
  const regulars = lesson.regulars.map(verbCard).join('');
  const irregulars = lesson.irregulars.map(verbCard).join('');
  const reference = (lesson.reference || []).map((item) =>
    '<article class="verb"><h3 lang="it">' + esc(item.infinitive) + '</h3><p class="hint">' + esc(item.english) + '</p><p>' +
    item.detail + '</p>' + line(item.example.it, item.example.en) + '</article>'
  ).join('');
  return '<a class="back" href="#/">← Quaderno</a><p class="kicker">' + esc(lesson.nameEn) + '</p><h1 lang="it">' +
    esc(lesson.nameIt) + '</h1><p class="lede">' + esc(lesson.tagline) + '</p><img class="card-img" alt="' +
    esc(lesson.alt) + '" src="' + esc(lesson.image) + '">' +
    lesson.overview.map((part) => '<p>' + part + '</p>').join('') +
    (lesson.uses.length ? '<h2>When to use it</h2>' + blocks(lesson.uses) : '') +
    (lesson.formation.length ? '<h2>How it is built</h2>' + blocks(lesson.formation) : '') +
    (lesson.regulars.length ? '<h2>Regular</h2>' + lesson.regularIntro.map((part) => '<p>' + part + '</p>').join('') + regulars : '') +
    (lesson.irregulars.length ? '<h2>Irregular</h2>' + lesson.irregularIntro.map((part) => '<p>' + part + '</p>').join('') + irregulars : '') +
    (reference ? '<h2>' + esc(lesson.referenceTitle || 'Reference') + '</h2>' + lesson.referenceIntro.map((part) => '<p>' + part + '</p>').join('') + reference : '') +
    '<h2>Watch for</h2>' + blocks(lesson.pitfalls) +
    '<section class="note"><p class="note-k">Remember</p><p>' + lesson.remember + '</p></section>' +
    practiceLinks(lesson);
}

function quizPage(lesson, drillId) {
  const drill = lesson.questions.find((item) => item.id === drillId) || lesson.questions[0];
  if (!quiz || quiz.slug !== drill.id) {
    quiz = { slug: drill.id, lesson: lesson.slug, index: 0, score: 0, picked: null };
  }
  const back = lesson.questions.length > 1 ? '#/tempi/' + lesson.slug : '#/tempi/' + lesson.slug;
  const total = drill.questions.length;
  if (quiz.index >= total) {
    return '<a class="back" href="' + back + '">← ' + esc(lesson.nameIt) + '</a><p class="kicker">' + esc(drill.title) + '</p><h1>Done</h1><p class="prompt">' +
      quiz.score + ' / ' + total + '</p><p class="lede">Eighty percent is a solid pass. Run it again if a person is still shaky.</p>' +
      '<button class="primary" type="button" id="again">Start again</button>';
  }
  const item = drill.questions[quiz.index];
  const choices = item.choices.map((choice) => {
    let cls = "opt";
    if (quiz.picked) cls += choice === item.correct ? " good" : choice === quiz.picked ? " bad" : "";
    return '<button class="' + cls + '" type="button" data-choice="' + esc(choice) + '"' +
      (quiz.picked ? " disabled" : "") + '>' + esc(choice) + '</button>';
  }).join('');
  const why = quiz.picked ? '<section class="note"><p>' + item.why + '</p></section><button class="primary" type="button" id="next">' +
    (quiz.index + 1 === total ? "See score" : "Next") + '</button>' : '';
  return '<a class="back" href="' + back + '">← ' + esc(lesson.nameIt) + '</a><p class="kicker" lang="it">' + esc(drill.title) + '</p><p class="progress">' +
    (quiz.index + 1) + ' / ' + total + '</p><p class="prompt">' + esc(item.prompt) + '</p>' +
    (item.hear ? '<div class="line">' + hear(item.hear) + '</div>' : '') + choices + why;
}

function catalog(kind, title, blurb, items, href) {
  const rows = items.map((item) =>
    '<a class="row" href="' + href(item) + '"><img class="thumb" alt="" src="' + esc(item.image) + '"><span><b lang="it">' +
    esc(item.title) + '</b><span>' + esc(item.kicker) + '</span></span></a>'
  ).join('');
  return '<a class="back" href="#/">← Quaderno</a><p class="kicker">' + kind + '</p><h1>' + title + '</h1><p class="lede">' +
    blurb + '</p><div class="list">' + rows + '</div>';
}

function wordPage(theme) {
  return '<a class="back" href="#/parole">← Parole</a><p class="kicker">' + esc(theme.kicker) + '</p><h1 lang="it">' +
    esc(theme.title) + '</h1><img class="card-img" alt="' + esc(theme.alt) + '" src="' + esc(theme.image) + '">' +
    theme.intro.map((part) => '<p>' + part + '</p>').join('') +
    theme.words.map((word) => line(word.it, word.en, word.note)).join('');
}

function phrasePage(group) {
  return '<a class="back" href="#/frasi">← Frasi</a><p class="kicker">' + esc(group.kicker) + '</p><h1 lang="it">' +
    esc(group.title) + '</h1><img class="card-img" alt="' + esc(group.alt) + '" src="' + esc(group.image) + '">' +
    group.intro.map((part) => '<p>' + part + '</p>').join('') +
    group.phrases.map((phrase) => line(phrase.it, phrase.en, phrase.note)).join('');
}

function render() {
  const parts = location.hash.replace(/^#\\/?/, "").split("/").filter(Boolean);
  let html = home();
  if (parts[0] === "tempi" && parts[1]) {
    const lesson = lessonBy(parts[1]);
    html = lesson ? (parts[2] === "esercizi" ? quizPage(lesson, parts[3]) : lessonPage(lesson)) : home();
  } else if (parts[0] === "parole") {
    html = parts[1] && themeBy(parts[1]) ? wordPage(themeBy(parts[1])) : catalog("Parole", "Words", "Hear the word, then the example.", data.themes, (item) => "#/parole/" + item.slug);
  } else if (parts[0] === "frasi") {
    html = parts[1] && phraseBy(parts[1]) ? phrasePage(phraseBy(parts[1])) : catalog("Frasi", "Phrases", "The line you would actually say.", data.phrases, (item) => "#/frasi/" + item.slug);
  }
  app.innerHTML = html;
  paintHear();
  const again = document.getElementById("again");
  if (again) again.addEventListener("click", () => { quiz = null; render(); });
}

app.addEventListener("click", (event) => {
  const spoken = event.target.closest("[data-speak]");
  if (spoken) {
    speak(spoken.dataset.speak);
    return;
  }
  const next = event.target.closest("#next");
  if (next && quiz) {
    quiz.index += 1;
    quiz.picked = null;
    render();
    return;
  }
  const choice = event.target.closest("[data-choice]");
  if (!choice || !quiz || quiz.picked) return;
  const lesson = lessonBy(quiz.lesson);
  const drill = lesson.questions.find((item) => item.id === quiz.slug);
  const item = drill.questions[quiz.index];
  quiz.picked = choice.dataset.choice;
  if (quiz.picked === item.correct) quiz.score += 1;
  render();
});

window.addEventListener("hashchange", () => {
  if (!location.hash.includes("/esercizi")) quiz = null;
  render();
});
if (window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}
render();
</script>
</body>
</html>
`;

writeFileSync(new URL("../index.html", import.meta.url), html);
writeFileSync(new URL("../.nojekyll", import.meta.url), "");
console.log("wrote index.html", html.length, "bytes");
for (const lesson of data.lessons) {
  if (lesson.slug !== "presente" && lesson.slug !== "presente-irregolare") continue;
  for (const drill of lesson.questions) {
    console.log(drill.id, drill.questions.length);
  }
}
