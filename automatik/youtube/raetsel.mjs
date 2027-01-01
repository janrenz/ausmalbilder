// Rätsel-Short (1080×1920, 16 s): Die Kamera startet ganz nah an einem Detail, das sich ausmalt; erst beim
// Herauszoomen sieht man, was es ist. Braucht das bunte Original src/farben/<slug>.jpg.
// Aufruf: node automatik/youtube/raetsel.mjs <slug> <x,y> <ausgabe.mp4> ["Auflösung"]
//   x,y = Startdetail als Anteil der Bildbreite/-höhe (0–1); dort darf man das Motiv noch nicht erkennen.
import { execFileSync, spawn } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { musikStueck } from "./video.mjs";

const WURZEL = join(dirname(fileURLToPath(import.meta.url)), "../..");
const [slug, fokus, ziel, aufloesung = "Did you guess it?"] = process.argv.slice(2);
if (!slug || !fokus || !ziel) { console.error("Aufruf siehe Kopf der Datei"); process.exit(2); }
const [fx, fy] = fokus.split(",").map(Number);

const B = 1080, H = 1920, FPS = 30, DAUER = 16;
const QB = 1792, QH = 2400;                       // Arbeitsfläche in doppelter Auflösung, damit der Zoom scharf bleibt
const AB = 1000, AH = 1333, AX = 40, AY = 300;    // Ausschnitt im Video; unten bleibt Platz für die Shorts-Leiste
const PAPIER = "#fff9f1", TINTE = "#2a2320", AKZENT = "#c4520f";

const roh = (args) => execFileSync("magick", args, { maxBuffer: 128 << 20 });
const font = execFileSync("fc-match", ["-f", "%{file}", "Noto Sans:bold"]).toString().trim();
const grau = roh([join(WURZEL, "src/bilder", `${slug}.png`), "-resize", `${QB}x${QH}!`, "-colorspace", "gray", "-depth", "8", "gray:-"]);
const rgb = roh([join(WURZEL, "src/farben", `${slug}.jpg`), "-resize", `${QB}x${QH}!`, "-depth", "8", "rgb:-"]);

// Helle zusammenhängende Flächen suchen und jeder die Median-Farbe aus dem Original geben
const marke = new Uint8Array(QB * QH), stapel = new Int32Array(QB * QH), flaechen = [];
for (let s = 0; s < QB * QH; s++) {
  if (marke[s] || grau[s] < 200) continue;
  const pixel = []; let oben = 0, sx = 0, sy = 0, raender = 0;
  stapel[oben++] = s; marke[s] = 1;
  while (oben) {
    const p = stapel[--oben], x = p % QB, y = (p / QB) | 0;
    pixel.push(p); sx += x; sy += y;
    raender |= (x === 0) | ((x === QB - 1) << 1) | ((y === 0) << 2) | ((y === QH - 1) << 3);
    for (const q of [x > 0 ? p - 1 : -1, x < QB - 1 ? p + 1 : -1, y > 0 ? p - QB : -1, y < QH - 1 ? p + QB : -1])
      if (q >= 0 && !marke[q] && grau[q] >= 200) { marke[q] = 1; stapel[oben++] = q; }
  }
  if (raender === 15) continue;                   // Papierrand um den Rahmen bleibt weiß
  const farbe = [0, 1, 2].map((k) => {
    const h = new Uint32Array(256); let n = 0;
    for (const p of pixel) if (Math.max(rgb[p * 3], rgb[p * 3 + 1], rgb[p * 3 + 2]) >= 45) { h[rgb[p * 3 + k]]++; n++; }
    let a = 0, i = 0; for (; i < 255 && (a += h[i]) * 2 < n; i++); return n ? i : 255;
  });
  flaechen.push({ pixel, farbe, weit: Math.hypot(sx / pixel.length - fx * QB, sy / pixel.length - fy * QH) });
}
flaechen.sort((a, b) => a.weit - b.weit);

// Jede Fläche um ein paar Pixel unter die Linien ziehen, sonst bleibt ein grauer Saum um die Farbe
let rand = flaechen;
const belegt = new Uint8Array(QB * QH);
for (const f of flaechen) for (const p of f.pixel) belegt[p] = 1;
for (let schritt = 0; schritt < 4; schritt++) {
  const neu = rand.map(() => []);
  flaechen.forEach((f, i) => {
    for (const p of schritt ? rand[i].pixel : f.pixel)
      for (const q of [p - 1, p + 1, p - QB, p + QB]) if (q >= 0 && q < QB * QH && !belegt[q]) { belegt[q] = 1; neu[i].push(q); }
  });
  neu.forEach((liste, i) => { for (const q of liste) flaechen[i].pixel.push(q); });
  rand = neu.map((pixel) => ({ pixel }));
}

// Zeitplan (Sekunden → Wert), dazwischen weich überblendet
const verlauf = (punkte, t) => {
  if (t <= punkte[0][0]) return punkte[0][1];
  for (let i = 1; i < punkte.length; i++) {
    const [t1, v1] = punkte[i], [t0, v0] = punkte[i - 1];
    if (t <= t1) { const u = (t - t0) / (t1 - t0); return v0 + (v1 - v0) * u * u * (3 - 2 * u); }
  }
  return punkte.at(-1)[1];
};
const ZOOM = [[0, 3.4], [5, 2.8], [8.5, 2.3], [11, 1]];
const MITTE_X = [[0, fx], [5, fx + 0.06], [8.5, fx + 0.1], [11, 0.5]];
const MITTE_Y = [[0, fy], [5, fy + 0.05], [8.5, fy + 0.04], [11, 0.5]];
// Bis hierhin ist ausgemalt (Abstand vom Startdetail, Anteil der Arbeitsbreite); am Anfang schon gut Farbe
const RADIUS = [[0, 0.1], [5, 0.3], [8.5, 0.45], [11, 1.7]];

const tafel = (name, zeilen) => {
  const args = ["-size", `${B}x${AY}`, `xc:${PAPIER}`, "-font", font, "-gravity", "north"];
  for (const [text, groesse, y, farbe] of zeilen) args.push("-fill", farbe, "-pointsize", String(groesse), "-annotate", `+0+${y}`, text);
  return roh([...args, "-depth", "8", `rgb:-`]);
};
const oben = [
  [0, tafel("a", [["What am I colouring?", 78, 70, TINTE], ["Guess before it zooms out", 44, 190, AKZENT]])],
  [10.8, tafel("b", [[aufloesung, 70, 110, TINTE]])],
  [13, tafel("c", [["Print it free or colour online", 50, 70, TINTE], ["malkiste.eu", 100, 150, AKZENT]])],
];

const leinwand = Buffer.alloc(QB * QH * 3, 255);
for (let p = 0; p < QB * QH; p++) leinwand.fill(grau[p], p * 3, p * 3 + 3);
const bild = Buffer.alloc(B * H * 3);
for (let i = 0; i < B * H; i++) bild.set([255, 249, 241], i * 3);

const musik = musikStueck(slug);
if (!musik) throw new Error("Musikordner fehlt (MALKISTE_MUSIK)");
const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${B}x${H}`, "-r", String(FPS), "-i", "-",
  "-ss", String(musik.start || 0), "-i", musik.pfad, "-map", "0:v", "-map", "1:a",
  "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
  "-af", `afade=t=in:d=0.3,afade=t=out:st=${DAUER - 2}:d=2,loudnorm=I=-14:TP=-1.5`, "-c:a", "aac", "-b:a", "192k",
  "-t", String(DAUER), "-map_metadata", "-1", "-fflags", "+bitexact", "-movflags", "+faststart", ziel], { stdio: ["pipe", "inherit", "inherit"] });
const fertig = new Promise((ok, nein) => ff.on("close", (c) => (c === 0 ? ok() : nein(new Error(`ffmpeg Exit ${c}`)))));

let naechste = 0;
for (let n = 0; n < DAUER * FPS; n++) {
  const t = n / FPS, radius = verlauf(RADIUS, t) * QB;
  for (; naechste < flaechen.length && flaechen[naechste].weit <= radius; naechste++) {
    const { pixel, farbe } = flaechen[naechste];
    for (const p of pixel) for (let k = 0; k < 3; k++) leinwand[p * 3 + k] = (farbe[k] * grau[p]) / 255;
  }
  bild.set(oben.findLast(([ab]) => t >= ab)[1], 0);
  const z = verlauf(ZOOM, t), bw = QB / z, bh = QH / z;
  const x0 = Math.max(0, Math.min(QB - bw, verlauf(MITTE_X, t) * QB - bw / 2));
  const y0 = Math.max(0, Math.min(QH - bh, verlauf(MITTE_Y, t) * QH - bh / 2));
  const schritt = bw / AB, proben = schritt > 1.3 ? [0.25, 0.75] : [0.5];
  for (let y = 0; y < AH; y++) for (let x = 0; x < AB; x++) {
    let r = 0, g = 0, b = 0;
    for (const a of proben) for (const c of proben) {
      const u = Math.max(0, Math.min(QB - 1.001, x0 + (x + a) * schritt - 0.5)), v = Math.max(0, Math.min(QH - 1.001, y0 + (y + c) * schritt - 0.5));
      const ix = u | 0, iy = v | 0, du = u - ix, dv = v - iy, o = (iy * QB + ix) * 3, w = o + QB * 3;
      const g0 = (1 - du) * (1 - dv), g1 = du * (1 - dv), g2 = (1 - du) * dv, g3 = du * dv;
      r += leinwand[o] * g0 + leinwand[o + 3] * g1 + leinwand[w] * g2 + leinwand[w + 3] * g3;
      g += leinwand[o + 1] * g0 + leinwand[o + 4] * g1 + leinwand[w + 1] * g2 + leinwand[w + 4] * g3;
      b += leinwand[o + 2] * g0 + leinwand[o + 5] * g1 + leinwand[w + 2] * g2 + leinwand[w + 5] * g3;
    }
    const q = ((AY + y) * B + AX + x) * 3, m = proben.length ** 2;
    bild[q] = r / m; bild[q + 1] = g / m; bild[q + 2] = b / m;
  }
  if (!ff.stdin.write(bild)) await new Promise((ok) => ff.stdin.once("drain", ok));
}
ff.stdin.end();
await fertig;
console.log(`${ziel}: ${DAUER} s, ${flaechen.length} Flächen, Musik ${musik.titel}`);
