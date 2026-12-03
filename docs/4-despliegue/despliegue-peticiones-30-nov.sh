#!/usr/bin/env bash
# Despliegue de las peticiones del 30-nov-2026 a PRODUCCIÓN (tablero: docs/3-planes/plan-peticiones-30-nov-2026.md):
#   · agenda: «No se realizó…» en las franjas enviadas que ya pasaron (quitar o mover) y el servidor no
#     le manda cancelación al asesor por ellas (back a7cf613 / front dda1519);
#   · Cuentas de cobro: lupa para buscar asesores (tabla y Tarifas);
#   · Importar: el texto dice que ARL SURA también entra en PDF.
# SIN migración y sin variables nuevas en el .env.
#
# ANTES (desde el portátil): subir las ramas a master/main, que es lo que tira el servidor:
#   git -C sst_ws push origin peticiones-26-nov peticiones-26-nov:master
#   git -C jdd_consultores_app push origin peticiones-26-nov peticiones-26-nov:main
# USO, desde la raíz del monorepo:  bash jdd_consultores_app/docs/4-despliegue/despliegue-peticiones-30-nov.sh
# Reversa: git reset --hard cc4be8d (front) / ad3b546 (back) + build + reinicio.
set -euo pipefail

SERVIDOR=orbita@45.77.118.62
LLAVE=~/.ssh/id_orbita

ssh -i "$LLAVE" "$SERVIDOR" 'bash -s' <<'REMOTO'
set -euo pipefail
export PGPASSWORD=$(grep -oP 'postgresql://orbita:\K[^@]+' /opt/orbita/sst_ws/.env)
F=$(date +%Y%m%d-%H%M)
echo "== 1. Respaldo"
pg_dump -h 127.0.0.1 -U orbita -Fc orbita > ~/respaldos/orbita-antes-peticiones30nov-$F.dump && ls -la ~/respaldos/orbita-antes-peticiones30nov-$F.dump
echo "== 2. Código"
cd /opt/orbita/sst_ws && echo "rama back: $(git branch --show-current)" && git status --short && git pull -q --ff-only
cd /opt/orbita/frontend && echo "rama front: $(git branch --show-current)" && git status --short && git pull -q --ff-only && npm run build >/dev/null 2>&1 && echo "build ok"
echo "== 3. Reinicio"
sudo systemctl restart orbita-api orbita-web && sleep 6 && systemctl is-active orbita-api orbita-web
echo "backend:  $(git -C /opt/orbita/sst_ws log --oneline -1)"
echo "frontend: $(git -C /opt/orbita/frontend log --oneline -1)"
echo "health:   $(curl -s -o /dev/null -w '%{http_code}' https://orbita.jddconsultores.com/api/health)"
echo "web:      $(curl -s -o /dev/null -w '%{http_code}' https://orbita.jddconsultores.com/)"
journalctl -u orbita-api --since '2 min ago' --no-pager | grep -i -E 'error|exception' | tail -5 || true
REMOTO
echo "Listo. Probar con la OS-2026-0301 (Supertaxis 129): las franjas del 24 al 27-nov deben ofrecer «No se realizó…»."
