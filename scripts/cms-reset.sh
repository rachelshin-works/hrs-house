#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

NDJSON="scripts/seed.ndjson"

echo ""
echo "⚠️  위험: seed.ndjson으로 CMS를 덮어씁니다."
echo ""
echo "   - Studio에서 올린 사진/수정 내용이 사라질 수 있습니다"
echo "   - seed.ndjson에는 이미지가 포함되어 있지 않습니다"
echo ""
echo "   대신 복원하려면: npm run seed:restore"
echo "   백업하려면:      npm run seed:backup"
echo ""
read -r -p "그래도 진행하려면 RESET 을 입력하세요: " confirm

if [[ "$confirm" != "RESET" ]]; then
  echo "취소했습니다."
  exit 1
fi

npx sanity dataset import "$NDJSON" production --replace

echo ""
echo "seed.ndjson으로 초기화했습니다. (이미지는 포함되지 않음)"
