#!/usr/bin/env bash
# Despliegue del 23-dic-2026 a PRODUCCIÓN, SIN migración: investigaciones de accidente
# grave o mortal de Bolívar con su plantilla y la casilla de anexos.
# USO, desde la raíz del monorepo:  bash jdd_consultores_app/docs/4-despliegue/despliegue-investigacion-at-23-dic.sh
# Cada paso va en su línea a propósito (ver despliegue-lote-22-dic.sh).
set -euo pipefail

ssh -i ~/.ssh/id_orbita -o BatchMode=yes orbita@45.77.118.62 'bash -s' <<'REMOTO'
set -euo pipefail
export PGPASSWORD=$(grep -oP 'postgresql://orbita:\K[^@]+' /opt/orbita/sst_ws/.env)
RESPALDO=~/respaldos/orbita-antes-investigacion23dic-$(date +%Y%m%d-%H%M).dump
pg_dump -h 127.0.0.1 -U orbita -Fc orbita > "$RESPALDO"
pg_restore -l "$RESPALDO" > /dev/null
ls -la "$RESPALDO"
cd /opt/orbita/sst_ws
echo "back antes: $(git log --oneline -1)"
git pull -q --ff-only
cd /opt/orbita/frontend
echo "front antes: $(git log --oneline -1)"
git pull -q --ff-only
npm run build > /tmp/orbita-build.log 2>&1 || { tail -20 /tmp/orbita-build.log; echo "BUILD FALLÓ: no se reinicia"; exit 1; }
echo "build ok"
sudo systemctl restart orbita-api orbita-web
sleep 6
systemctl is-active orbita-api orbita-web
echo "backend:  $(git -C /opt/orbita/sst_ws log --oneline -1)"
echo "frontend: $(git -C /opt/orbita/frontend log --oneline -1)"
echo "health:   $(curl -s -o /dev/null -w '%{http_code}' https://orbita.jddconsultores.com/api/health)"
echo "web:      $(curl -s -o /dev/null -w '%{http_code}' https://orbita.jddconsultores.com/)"
REMOTO
echo "Listo."
