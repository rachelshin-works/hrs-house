#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

LATEST="scripts/seed-backup.tar.gz"
ARCHIVE_DIR="scripts/backups"

pick_backup() {
  if [[ -f "$LATEST" ]]; then
    echo "$LATEST"
    return
  fi

  local newest
  newest="$(ls -t "$ARCHIVE_DIR"/cms-*.tar.gz 2>/dev/null | head -1 || true)"
  if [[ -n "$newest" ]]; then
    echo "$newest"
    return
  fi

  echo ""
}

BACKUP="$(pick_backup)"

if [[ -z "$BACKUP" ]]; then
  echo "복원할 백업이 없습니다."
  echo "먼저 'npm run seed:backup'을 실행하세요."
  exit 1
fi

echo ""
echo "⚠️  CMS 데이터를 백업 파일로 복원합니다."
echo "   파일: $BACKUP"
echo "   현재 production dataset의 문서가 덮어씌워집니다."
echo ""
read -r -p "계속하려면 RESET 을 입력하세요: " confirm

if [[ "$confirm" != "RESET" ]]; then
  echo "취소했습니다."
  exit 1
fi

npx sanity dataset import "$BACKUP" production --replace

echo ""
echo "복원 완료: $BACKUP"
