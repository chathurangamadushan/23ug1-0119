#!/bin/bash
set -e
echo "Stopping application (state preserved)..."
docker compose stop
echo "Stopped."
