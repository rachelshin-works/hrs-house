#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

LATEST="scripts/seed-backup.tar.gz"
ARCHIVE_DIR="scripts/backups"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
ARCHIVE="${ARCHIVE_DIR}/cms-${TIMESTAMP}.tar.gz"

mkdir -p "$ARCHIVE_DIR"

echo "Sanity production dataset을 백업합니다..."
echo "  (Publish된 문서 + 이미지 포함)"
echo ""

npx sanity dataset export production "$LATEST" --no-drafts --overwrite
cp "$LATEST" "$ARCHIVE"

echo ""
echo "백업 완료:"
echo "  최신: $LATEST"
echo "  보관: $ARCHIVE"
echo ""
echo "Studio에서 수정한 뒤에는 'npm run seed:backup'을 실행해 두세요."
