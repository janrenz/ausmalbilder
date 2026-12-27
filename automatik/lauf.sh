#!/usr/bin/env bash
# Motiv-Automatik auf dem Mac (Zeitplan: automatik/launchd/, Alternative in der Cloud: automatik/cloud.md):
# vorbereiten.sh → Claude erweitert Katalog und Bilder → qs-lauf.sh (unabhängige Prüfung) → abschliessen.sh → Pull Request.
# Von Hand: automatik/lauf.sh [--min N] [--weiter] [--probe] [--automerge]
#   --weiter     bei der Prüfung fortsetzen, ohne neuen Claude-Lauf für die Motive
#   --probe      alles bis zum Commit, aber nichts pushen
#   --automerge  Branch auto/…: GitHub merged bei grüner Prüfung selbst. Ohne die Option wartet der PR auf Freigabe.
# Letztes Ergebnis: ~/.local/state/malkiste/ergebnis.json, Protokolle daneben in logs/
set -euo pipefail

export PATH="/opt/homebrew/bin:$HOME/.local/bin:$HOME/.local/share/mise/shims:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
export LANG="${LANG:-de_DE.UTF-8}"
[ "${BASH_VERSINFO[0]}" -ge 5 ] || { echo "bash 5 fehlt (Mac: brew install bash)"; exit 1; }
SKRIPTE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$SKRIPTE/.." && pwd)"
WT="$HOME/.local/share/malkiste/automatik-worktree"   # eigener Arbeitsbaum, berührt keine Arbeitskopie
STAND="$HOME/.local/state/malkiste"
GH=janrenz/ausmalbilder
BASIS="${BASIS:-origin/main}"   # zum Testen eines Zweigs: BASIS=<zweig>
MIN="${MIN:-50}"; WEITER=0; PROBE=0; ART=motive
while [ $# -gt 0 ]; do case "$1" in
  --min) MIN="$2"; shift 2;;
  --weiter) WEITER=1; shift;;
  --probe) PROBE=1; shift;;
  --automerge) ART=auto; shift;;
  *) echo "unbekannte Option $1"; exit 2;;
esac; done
HEUTE=$(date +%F)
BRANCH="$ART/neue-bilder-$HEUTE"
mkdir -p "$STAND/logs"
LOG="$STAND/logs/$HEUTE.log"
exec > >(tee -a "$LOG") 2>&1

# Nie zwei Läufe gleichzeitig (mkdir ist atomar); eine Sperre ohne lebenden Prozess wird übernommen
SPERRE="$STAND/sperre"
if ! mkdir "$SPERRE" 2>/dev/null; then
  if kill -0 "$(cat "$SPERRE/pid" 2>/dev/null || echo 0)" 2>/dev/null; then echo "Es läuft schon ein Lauf."; exit 0; fi
fi
echo $$ > "$SPERRE/pid"

ergebnis() { # status, Text, [URL] – liest der Agent, der Jan Bescheid gibt
  jq -n --arg zeit "$(date '+%FT%T%z')" --arg status "$1" --arg text "$2" --arg pr "${3:-}" --arg log "$LOG" --arg wt "$WT" \
    '{zeit:$zeit,status:$status,text:$text,pr:$pr,log:$log,arbeitsbaum:$wt}' > "$STAND/ergebnis.json"
  FERTIG=1; echo "== $1: $2 ${3:-}"
}
FERTIG=0
aufraeumen() { s=$?; rm -f "$SPERRE/pid"; rmdir "$SPERRE" 2>/dev/null || true
  [ $s -ne 0 ] && [ $FERTIG -eq 0 ] && ergebnis fehler "Lauf mit Exit $s abgebrochen"; exit $s; }
trap aufraeumen EXIT
trap 'trap - TERM INT; kill 0; exit 143' TERM INT   # Abbruch beendet auch den Claude-Lauf
echo "== $(date '+%FT%T%z') Lauf startet (Schwelle $MIN, Branch $BRANCH)"
for w in git gh jq node magick rsvg-convert claude gen-image gtimeout; do command -v $w >/dev/null || { ergebnis fehler "Werkzeug fehlt: $w"; exit 1; }; done
gh auth status >/dev/null 2>&1 || { ergebnis fehler "gh ist nicht angemeldet"; exit 1; }

if [ $WEITER -eq 1 ]; then
  cd "$WT"; BRANCH=$(git branch --show-current)
  echo "Setze Lauf im bestehenden Arbeitsbaum fort ($BRANCH)"
else
  # Nicht stapeln: solange ein PR der Automatik offen ist, nichts Neues anfangen
  offen=$(gh pr list -R $GH --state open --json number,headRefName,body \
    --jq '[.[] | select((.headRefName | test("^(auto|motive)/")) or (.body | contains("<!-- malkiste-automatik -->"))) | "#\(.number)"] | join(" ")')
  if [ -n "$offen" ] && [ $PROBE -eq 0 ]; then ergebnis wartet "PR $offen der Automatik ist noch offen, Lauf übersprungen"; exit 0; fi

  git -C "$REPO" fetch -q origin
  if [ ! -e "$WT/.git" ]; then mkdir -p "$(dirname "$WT")"; git -C "$REPO" worktree prune; git -C "$REPO" worktree add -q --detach "$WT" "$BASIS"; fi
  cd "$WT"
  git checkout -q -f -B "$BRANCH" "$BASIS"
  git clean -qfd -e .cache -e .pruef

  # Legt gerade ein anderer offener PR das nächste Anlass-Thema an? Dann nicht doppelt anlegen.
  ohne=()
  anlass=$(node saison.mjs anlaesse | jq -r '.[0].slug // empty')
  if [ -n "$anlass" ]; then
    for n in $(gh pr list -R $GH --state open --json number --jq '.[].number'); do
      if gh api "repos/$GH/contents/katalog.mjs?ref=refs/pull/$n/head" -H 'Accept: application/vnd.github.raw' \
        | grep -E "slug: *[\"']$anlass[\"']" >/dev/null; then # kein grep -q: bricht die Pipe ab, pipefail meldet dann Fehler
        echo "Anlass-Thema $anlass steckt schon in PR #$n, wird ausgelassen."; ohne=(--ohne-anlass)
      fi
    done
  fi

  automatik/vorbereiten.sh --min "$MIN" "${ohne[@]}" || { ergebnis fehler "Vorbereitung fehlgeschlagen"; exit 1; }
  case "$(cat .pruef/entscheidung)" in
    nichts) ergebnis nichts "Keine Nachfrage, kein Anlass, kein Wechsel der Jahreszeit"; exit 0;;
    claude) "$SKRIPTE/claude-lauf.sh" motive < .pruef/auftrag.md || { ergebnis fehler "Claude-Lauf für die Motive fehlgeschlagen"; exit 1; };;
  esac
fi

"$SKRIPTE/qs-lauf.sh" || { ergebnis fehler "Unabhängige Bildprüfung fehlgeschlagen"; exit 1; }

status=0; automatik/abschliessen.sh "$BRANCH" || status=$?
[ $status -eq 10 ] && { ergebnis nichts "Nichts zu committen"; exit 0; }
[ $status -ne 0 ] && { ergebnis fehler "Abschluss fehlgeschlagen, kein PR"; exit 1; }

if [ "$ART" = motive ]; then # Freigabe nötig: Marker und Satz zum automatischen Mergen durch einen Hinweis ersetzen
  grep -v -e '<!-- malkiste-automatik -->' -e '^Automatisch erzeugt\.' .pruef/pr.md > .pruef/pr-freigabe.md
  printf '\nAutomatisch erzeugt. **Wartet auf Freigabe**, wird nicht von selbst gemergt.\n' >> .pruef/pr-freigabe.md
  mv .pruef/pr-freigabe.md .pruef/pr.md
fi
[ $PROBE -eq 1 ] && { ergebnis probe "Probelauf fertig, nichts gepusht: $(cat .pruef/titel.txt)"; exit 0; }

git push -q -f origin "$BRANCH"
url=$(gh pr create -R $GH --head "$BRANCH" --base main --title "$(cat .pruef/titel.txt)" --body-file .pruef/pr.md)
ergebnis pr "$(cat .pruef/titel.txt)" "$url"
