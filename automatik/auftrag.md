# Auftrag: neue Ausmalbilder nach Nachfrage

Du arbeitest im Repo der Seite **Malkiste** (https://malkiste.eu), kostenlose CC0-Ausmalbilder in mehreren Sprachen.
Ein Skript hat dich gestartet; Git, Build und Pull Request übernimmt es nach dir. **Du committest nicht, pushst nicht und baust nicht.**

## Eingaben

- `.pruef/statistik.json` – Umami-Auswertung seit dem letzten Lauf: Downloads/Drucke pro Bild (`bilder`), pro Thema (`themen`), pro Sprache (`sprachen`), meistbesuchte Seiten, Herkunft.
- `katalog.mjs` – alle Themen und Bilder (deutsche Texte, englische Motiv-Prompts, `stil`).
- `i18n/*.mjs` – Übersetzungen, eine Datei je Sprache (`ls i18n` zeigt alle; `de.mjs`, `pruefe.mjs` und `youtube.mjs` sind keine Übersetzungen), mit eigenen URL-Pfaden.

## Ziel

Füge **höchstens 5 neue Bilder** hinzu, dort wo die Nachfrage am größten ist:

1. Lies die Statistik. Bestimme die 2–3 stärksten Themen und die Renner-Bilder darin.
   Eine Sprache, die auffällig stark ist, ist ein Hinweis auf Motive, die dort beliebt sind (z. B. regionale Feste) – nur aufgreifen, wenn es ohne Klischees geht.
2. Denk dir neue Motive aus, die zu den Rennern passen: **ähnlich, aber nicht gleich** (anderer Blickwinkel, andere Szene, verwandtes Tier/Fahrzeug, andere Jahreszeit). Keine Dubletten zu bestehenden Bildern – prüfe die Titel im Katalog.
3. Höchstens **ein neues Thema** pro Lauf, und nur wenn die Daten klar eine Lücke zeigen (z. B. ein Bild wird stark geladen, passt aber nur halb in sein Thema). Ein neues Thema bekommt mindestens 3 Bilder (die zählen zu den 5).
4. Achte auf die Saison: Läuft der Lauf in den 6 Wochen vor einem Fest (Halloween, Sankt Martin, Weihnachten, Ostern, Fasching), darf ein Bild dafür dabei sein, auch wenn die Statistik es noch nicht zeigt.

## Anlass-Thema

Steht am Ende dieses Auftrags ein **Anlass für diesen Lauf**, legst du dieses Thema zusätzlich an (es zählt nicht zu den 5 Bildern nach Nachfrage). Der Kalender dazu steht in `saison.mjs`; dort ist das Thema schon eingetragen, du änderst `saison.mjs` nicht.

- Neues Thema in `katalog.mjs` mit genau dem angegebenen `slug`, dazu `name`, `titel` (mit Suchbegriff, richtig geschrieben: „Tier-Ausmalbilder“ mit Bindestrich bzw. „Ausmalbilder mit Feen & Elfen“, nicht „Tiere Ausmalbilder“) und `intro` (2 Sätze). Einsortieren neben verwandte Themen (Feste zu Festen, Jahreszeiten zu Jahreszeiten).
- **5–6 Bilder** nach den `ideen` aus dem Anlass. Die Themen sollen das ganze Jahr taugen, nicht nur am Stichtag (zum Beispiel „Deutschland“ mit Sehenswürdigkeiten statt nur Feiertagsszenen).
- Für kleine Kinder (kein `stil`), außer die Ideen verlangen Details.
- Keine Flaggen in Farbe (die Bilder sind ohnehin schwarz-weiß), keine Wappen, Hoheitszeichen, Parteien oder Personen des öffentlichen Lebens.
- Landkarten und Umrisse (z. B. Deutschlandkarte) müssen **erkennbar stimmen**. Vergleiche mit deinem Wissen über die echte Form. Ist der Umriss nach 3 Versuchen verzerrt, lass das Bild weg.
- Übersetzungen wie bei jedem neuen Thema in allen Übersetzungssprachen, mit übersetzten `pfad`-Werten.
- In der Zusammenfassung ein eigener Punkt **Anlass-Thema** mit den Bildern und was verworfen wurde.

## Umsetzung

Erlaubt sind nur diese Befehle, **genau so, ohne Pipes, Umleitungen oder `&&`**: `./gen.sh` (mit Timeout 600000 aufrufen), `automatik/pruefbogen.sh <slugs…>`, `node i18n/pruefe.mjs <code>`, `automatik/verwerfen.sh <slug>`, `python3 automatik/commons.py suche <Suchbegriff>`, `ls …`. Dateien liest und änderst du mit Read/Edit/Write/Grep.


1. **Katalog:** Neue Bilder im passenden Thema in `katalog.mjs` anhängen. Felder: `slug` (deutsch, kleingeschrieben, Bindestriche, eindeutig im ganzen Katalog), `titel`, `alt` (beschreibt, was auf dem Bild zu sehen ist), `prompt` (Englisch, nur das Motiv; der Stil kommt aus `gen.sh`). Ein neues Thema bekommt `slug`, `name`, `titel` (mit Suchbegriff, richtig geschrieben: „Tier-Ausmalbilder“ mit Bindestrich bzw. „Ausmalbilder mit Feen & Elfen“, nicht „Tiere Ausmalbilder“), `intro` (2 Sätze), ggf. `stil`/`alter` wie bei den bestehenden Themen für größere Kinder. **Echte Bauwerke und Orte** (Wahrzeichen, Kirchen, Brücken): such mit `python3 automatik/commons.py suche <Name des Bauwerks auf Englisch>` ein gemeinfreies Foto, das das ganze Bauwerk gut erkennbar zeigt, und trag es als `vorlage: "File:…"` beim Bild ein; `gen.sh` schickt es dann als Vorlage mit. Das Skript listet nur gemeinfreie und CC0-Dateien; ohne passenden Treffer entfällt das Feld.
2. **Bilder erzeugen:** `./gen.sh` erzeugt alle fehlenden Bilder.
3. **Prüfen:** `automatik/pruefbogen.sh <slug> …` für alle neuen Bilder. Sieh dir `.pruef/bogen.jpg` für den Überblick und **jede Detailansicht** `.pruef/detail/<slug>-oben.jpg` und `-unten.jpg` an (Read-Tool) – im Kontaktbogen sind Fehler wie ein Tier mit zwei Köpfen zu klein. Verwirf ein Bild (`automatik/verwerfen.sh <slug>`), präzisiere den Prompt und erzeuge neu, wenn:
   - eine Figur falsch gebaut ist: falsche Zahl an Köpfen, Augen, Beinen, Armen, Händen oder Fingern, verschmolzene oder doppelte Körper (zähle bei jeder Figur nach),
   - Schrift, Buchstaben, Zahlen, Schilder oder Etiketten im Bild sind (häufig: Töpfe, Läden, Kisten, Fahrzeuge),
   - der Farbtest anschlägt oder sichtbar Flächen gefüllt sind,
   - es wie ein Foto einer Buchseite aussieht statt wie eine flache Zeichnung,
   - ein Fahrzeug, Produkt oder eine Figur einem echten Modell, einer Marke oder einer bekannten Figur ähnelt (Autos: Lamborghini, Porsche, VW-Käfer, Jeep, Land Rover, Chevrolet – lieber klar erfunden oder sehr alt),
   - das Motiv zu klein auf der Seite sitzt oder nicht zum Titel passt,
   - ein rundes oder freistehendes Motiv (Mandala, Kranz, Figur) am Rand angeschnitten ist. Solche Prompts brauchen von Anfang an „the complete … fully visible inside the page with a wide white margin on all four sides, nothing cut off at the edges“, weil der Stil in `gen.sh` sonst die ganze Seite füllt,
   - der Stil nicht zum Thema passt (kleine Kinder: dicke Linien, große Flächen; `detail`: feiner und realistischer; `erwachsen`: sehr fein).
   Höchstens 3 Versuche pro Bild; klappt es dann nicht, nimm das Bild wieder aus dem Katalog.
   Wenn du einen Prompt änderst, passe auch `alt` an das an, was das Bild **tatsächlich** zeigt.
4. **Übersetzen:** Für jedes neue Bild (und ggf. Thema) Einträge in **allen** Übersetzungen `i18n/<code>.mjs` (jede Sprache aus `ls i18n`, keine auslassen) ergänzen: `bilder.<slug> = { titel, alt, pfad }` bzw. `themen.<slug> = { name, titel, intro, pfad }`. Natürliche Sprache, wie eine muttersprachliche Redakteurin für Eltern schreiben würde; `pfad` ist ein kurzer URL-Slug in der jeweiligen Sprache (nur a–z, 0–9, Bindestriche, ohne Akzente), eindeutig innerhalb des Themas. Halte dich an die Schreibweise der jeweiligen Datei.
5. **Kontrolle:** `node i18n/pruefe.mjs <code>` für jede Übersetzungssprache muss „ok“ melden.

## Abschluss

Schreib `.pruef/zusammenfassung.md` (Deutsch, kurz, wird zum Text des Pull Requests):

- **Was die Zahlen zeigen** – Zeitraum, Downloads gesamt, die 3 stärksten Themen und Renner-Bilder mit Zahlen.
- **Was neu ist** – je Bild eine Zeile: Thema, Titel, `slug`, warum (welcher Renner, welche Lücke).
- **Was verworfen wurde** – Bilder, die nach 3 Versuchen nicht gut wurden, mit Grund.
- **Auffälligkeiten**, falls es welche gibt (z. B. ein Thema ganz ohne Downloads, eine Sprache, die wächst).

Wenn die Statistik keine sinnvolle Erweiterung hergibt, füge nichts hinzu und schreib das in die Zusammenfassung. Lieber kein Bild als ein schwaches.
