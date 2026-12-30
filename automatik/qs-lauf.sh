#!/usr/bin/env bash
# Unabhängige Prüfung der neuen Bilder (automatik/qs.md): je Runde ein frischer Claude, der die Bilder nicht kennt.
# Durchgefallene Bilder werden korrigiert und neu geprüft; nach der dritten Runde fliegen sie aus dem Katalog.
# Ergebnis: .pruef/qs.json (abschliessen.sh verlangt "ok": true für jedes neue Bild).
set -euo pipefail
hier="$(cd "$(dirname "$0")" && pwd)"
export LC_ALL=C
neue() { comm -13 .pruef/vorher.txt <(node -e 'import("./katalog.mjs").then(({themen})=>console.log(themen.flatMap(t=>t.bilder.map(b=>b.slug)).join("\n")))' | sort); }
echo '[]' > .pruef/qs.json
mapfile -t offen < <(neue)
[ ${#offen[@]} -gt 0 ] || { echo "Keine neuen Bilder zu prüfen."; exit 0; }
protokoll=""
for runde in 1 2 3; do
  automatik/pruefbogen.sh "${offen[@]}"   # Ausschnitte immer neu, sonst prüft man den vorigen Versuch
  { cat automatik/qs.md; printf '\n## Bilder dieser Prüfung\n\n'
    node -e 'import("./katalog.mjs").then(({themen})=>{const s=new Set(process.argv.slice(1));for(const t of themen)for(const b of t.bilder)if(s.has(b.slug))console.log(`- \`${b.slug}\`: ${b.titel}. ${b.alt}`)})' "${offen[@]}"
  } > .pruef/qs-auftrag.md
  "$hier/claude-lauf.sh" pruefung < .pruef/qs-auftrag.md > /dev/null
  # Antwort übernehmen; fehlt ein Bild darin, gilt es als nicht bestanden
  mapfile -t offen < <(node -e '
    const fs=require("fs"),t=fs.readFileSync(".pruef/claude-pruefung.txt","utf8");
    const a=JSON.parse(t.slice(t.indexOf("["),t.lastIndexOf("]")+1)),slugs=process.argv.slice(1);
    const neu=slugs.map(s=>a.find(e=>e.slug===s)||{slug:s,ok:false,maengel:["nicht geprüft"]});
    const alt=JSON.parse(fs.readFileSync(".pruef/qs.json","utf8")).filter(e=>!slugs.includes(e.slug));
    fs.writeFileSync(".pruef/qs.json",JSON.stringify([...alt,...neu],null,1));
    for(const e of neu)if(e.ok!==true)console.log(e.slug)' "${offen[@]}")
  echo "Prüfrunde $runde: ${#offen[@]} beanstandet ${offen[*]:-}"
  [ ${#offen[@]} -eq 0 ] && break
  maengel=$(jq -r '.[] | select(.ok != true) | "- `\(.slug)`: \(.maengel | join("; "))"' .pruef/qs.json)
  protokoll+=$'\n'"Runde $runde:"$'\n'"$maengel"$'\n'
  if [ $runde -lt 3 ]; then
    { echo "Eine unabhängige Prüfung hat diese neuen Ausmalbilder beanstandet:"; echo; echo "$maengel"; echo
      echo 'Für jedes davon: `automatik/verwerfen.sh <slug>`, den englischen `prompt` in `katalog.mjs` so ergänzen, dass der Mangel nicht wieder entsteht, dann einmal `./gen.sh` und `automatik/pruefbogen.sh <slug> …` aufrufen und die Detailansichten in `.pruef/detail/` ansehen. Passt danach `titel` oder `alt` nicht mehr, auch in allen Übersetzungen `i18n/<code>.mjs` anpassen. Ändere sonst nichts. Befehle ohne Pipes, Umleitungen oder `&&` aufrufen.'
    } | "$hier/claude-lauf.sh" korrektur > /dev/null
  else
    { echo "Diese neuen Ausmalbilder haben die Prüfung auch im dritten Versuch nicht bestanden: ${offen[*]}"; echo
      echo 'Nimm genau diese Einträge aus `katalog.mjs` und aus allen Übersetzungen `i18n/<code>.mjs` heraus und verwirf die Bilder mit `automatik/verwerfen.sh <slug>`. Ändere sonst nichts. Danach muss `node i18n/pruefe.mjs <code>` für alle Übersetzungen „ok“ melden.'
    } | "$hier/claude-lauf.sh" korrektur > /dev/null
  fi
done
{ echo; echo "**Prüf-Agent**"; echo
  if [ -z "$protokoll" ]; then echo "Alle neuen Bilder im ersten Durchgang bestanden."
  else echo "Beanstandet und neu erzeugt, nach Runde 3 entfernt:"; echo "$protokoll"; fi
} >> .pruef/zusammenfassung.md
