#!/bin/bash
set -e
echo "Preparing application resources..."
docker volume create db_data >/dev/null || true
docker compose build
echo "Prepared."
