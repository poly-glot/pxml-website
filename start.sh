#!/bin/sh
set -eu

cd "$(dirname "$0")"

PXML_VERSION=$(sed -n 's/^ *PXML_VERSION: *//p' .github/workflows/deploy.yml)
PORT=${PORT:-8000}

printf 'PXML_VERSION=%s\nPORT=%s\n' "$PXML_VERSION" "$PORT" > .env

if ! docker info >/dev/null 2>&1; then
    echo "Docker is not running. Start Docker Desktop and try again." >&2
    exit 1
fi

echo "pxml $PXML_VERSION"
echo "Site:       http://localhost:$PORT"
echo "Playground: http://localhost:$PORT/playground/"
echo "Edits to public/ show on reload. Press Ctrl-C to stop."

exec docker compose up --remove-orphans
