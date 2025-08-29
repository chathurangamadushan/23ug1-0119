#!/bin/bash
set -e
echo "Removing all resources..."
docker compose down -v
echo "Removed."
