# Pretty Docker Web App (Node + MySQL)

Attractive UI with Bootstrap + glassmorphism. Frontend (Node/Express) talks to MySQL and persists a visit counter.

## Services
- **frontend** (Node/Express) on port 5000
- **db** (MySQL 8) on port 3306 with named volume **db_data**

## Requirements
- Docker, Docker Compose
- Git Bash (Windows) or any Unix-like shell

## Quick Start
```bash
./prepare-app.sh
./start-app.sh
# open http://localhost:5000
./stop-app.sh
./remove-app.sh
```
