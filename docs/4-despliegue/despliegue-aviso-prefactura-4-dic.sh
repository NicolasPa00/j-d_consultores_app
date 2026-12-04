#!/usr/bin/env bash
# Despliegue del 4-dic-2026 a PRODUCCIÓN, SIN migración: aviso «esta prefactura ya se facturó en
# FE…» en Facturación → Por facturar, y confirmación antes de crear la factura (caso 162621/FE1014,
# EVOLTI OS-2026-0129 quedó por fuera y volvió a salir al finalizarse el 3-dic).
#   back 1a627ed / front f23154b
# USO, desde la raíz del monorepo:  bash jdd_consultores_app/docs/4-despliegue/despliegue-aviso-prefactura-4-dic.sh
set -euo pipefail

SERVIDOR=orbita@45.77.118.62
LLAVE=~/.ssh/id_orbita

# 1) Subir el código (rama de trabajo y la que lee el servidor).
git -C sst_ws push -q origin peticiones-26-nov peticiones-26-nov:master
git -C jdd_consultores_app push -q origin peticiones-26-nov peticiones-26-nov:main
echo "push ok"

# 2) Respaldo, pull, build y reinicio.
ssh -i "$LLAVE" "$SERVIDOR" 'bash -s' <<'REMOTO'
set -euo pipefail
export PGPASSWORD=$(grep -oP 'postgresql://orbita:\K[^@]+' /opt/orbita/sst_ws/.env)
F=$(date +%Y%m%d-%H%M)
pg_dump -h 127.0.0.1 -U orbita -Fc orbita > ~/respaldos/orbita-antes-avisoprefactura-$F.dump && ls -la ~/respaldos/orbita-antes-avisoprefactura-$F.dump
cd /opt/orbita/sst_ws && echo "rama back: $(git branch --show-current)" && git status --short && git pull -q --ff-only
cd /opt/orbita/frontend && echo "rama front: $(git branch --show-current)" && git status --short && git pull -q --ff-only && npm run build >/dev/null 2>&1 && echo "build ok"
sudo systemctl restart orbita-api orbita-web && sleep 6 && systemctl is-active orbita-api orbita-web
echo "backend:  $(git -C /opt/orbita/sst_ws log --oneline -1)"
echo "frontend: $(git -C /opt/orbita/frontend log --oneline -1)"
echo "health:   $(curl -s -o /dev/null -w '%{http_code}' https://orbita.jddconsultores.com/api/health)"
echo "web:      $(curl -s -o /dev/null -w '%{http_code}' https://orbita.jddconsultores.com/)"
journalctl -u orbita-api --since '2 min ago' --no-pager | grep -i -E 'error|exception' | tail -5 || true
REMOTO
echo "Listo."
