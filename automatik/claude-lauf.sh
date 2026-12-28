#!/usr/bin/env bash
# Ruft Claude ohne Rückfragen mit engen Rechten auf. Auftrag über stdin, Antwort auf stdout und in .pruef/claude-<name>.txt.
# Aufruf im Arbeitsbaum: automatik/claude-lauf.sh motive|korrektur|pruefung < auftrag.md
set -euo pipefail
name="${1:?motive, korrektur oder pruefung}"
rechte=("Read" "Glob" "Grep"); runden=40; minuten=20
if [ "$name" != pruefung ]; then
  rechte+=("Edit" "Write" "Bash(./gen.sh)" "Bash(automatik/pruefbogen.sh:*)" "Bash(node i18n/pruefe.mjs:*)"
    "Bash(automatik/verwerfen.sh:*)" "Bash(python3 automatik/commons.py suche:*)" "Bash(ls:*)")
  runden=200; minuten=75
fi
# Nur Projekt-Einstellungen und keine MCP-Server: persönliche Rechte, Hooks und Konten bleiben draußen
env -u CLAUDECODE -u CLAUDE_CODE_CHILD_SESSION -u CLAUDE_CODE_SESSION_ID -u CLAUDE_CODE_ENTRYPOINT \
  BASH_DEFAULT_TIMEOUT_MS=600000 BASH_MAX_TIMEOUT_MS=600000 \
  gtimeout "${minuten}m" claude -p --permission-mode dontAsk --setting-sources project --strict-mcp-config \
  --max-turns $runden --allowedTools "${rechte[@]}" \
  --disallowedTools "Bash(git:*)" "Bash(gh:*)" "Bash(curl:*)" "WebFetch" "WebSearch" "Agent" | tee ".pruef/claude-$name.txt"
