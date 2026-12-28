#!/usr/bin/env bash
# Richtet den Zeitplan der Motiv-Automatik auf dem Mac ein: Mo, Mi, Fr um 07:00 (verpasste Läufe holt launchd nach dem Aufwachen nach).
# Legt dafür einen eigenen Klon an, damit Arbeitskopien unberührt bleiben. Erneut aufrufen = aktualisieren.
# Entfernen: launchctl bootout gui/$(id -u)/eu.malkiste.motive && rm ~/Library/LaunchAgents/eu.malkiste.motive.plist
set -euo pipefail
NAME=eu.malkiste.motive
KLON="$HOME/.local/share/malkiste/ausmalbilder"
PLIST="$HOME/Library/LaunchAgents/$NAME.plist"
mkdir -p "$(dirname "$KLON")" "$HOME/.local/state/malkiste/logs" "$(dirname "$PLIST")"
[ -d "$KLON/.git" ] || git clone -q https://github.com/janrenz/ausmalbilder.git "$KLON"
zeiten=""; for tag in 1 3 5; do zeiten+="<dict><key>Weekday</key><integer>$tag</integer><key>Hour</key><integer>7</integer><key>Minute</key><integer>0</integer></dict>"; done
cat > "$PLIST" <<X
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>$NAME</string>
<key>ProgramArguments</key><array><string>/opt/homebrew/bin/bash</string><string>-c</string>
<string>export PATH=/opt/homebrew/bin:\$PATH; cd "$KLON" &amp;&amp; git pull -q --ff-only; exec caffeinate -i automatik/lauf.sh</string></array>
<key>StartCalendarInterval</key><array>$zeiten</array>
<key>StandardOutPath</key><string>$HOME/.local/state/malkiste/logs/launchd.log</string>
<key>StandardErrorPath</key><string>$HOME/.local/state/malkiste/logs/launchd.log</string>
</dict></plist>
X
plutil -lint "$PLIST"
launchctl bootout "gui/$(id -u)/$NAME" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$PLIST"
echo "Eingerichtet: $NAME (Mo, Mi, Fr 07:00)"
