#!/bin/bash

# Script di backup per DreamWalker HTML/JS
# Salva tutti i file necessari nella directory superiore

# Nome del backup con timestamp
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_NAME="dream-analizer-js-backup-${TIMESTAMP}.tar.gz"
BACKUP_DIR=".."

# Directory corrente
CURRENT_DIR=$(pwd)
PROJECT_NAME=$(basename "$CURRENT_DIR")

echo "=== Backup DreamWalker HTML/JS ==="
echo "Timestamp: ${TIMESTAMP}"
echo "Backup file: ${BACKUP_NAME}"
echo ""

# Lista dei file da includere
FILES_TO_BACKUP=(
    "index.html"
    "app.js"
)

# Verifica che i file esistano
echo "Verifica file da includere nel backup..."
MISSING_FILES=()
for file in "${FILES_TO_BACKUP[@]}"; do
    if [ ! -e "$file" ]; then
        MISSING_FILES+=("$file")
        echo "  ⚠ Manca: $file"
    else
        echo "  ✓ $file"
    fi
done

if [ ${#MISSING_FILES[@]} -gt 0 ]; then
    echo ""
    echo "⚠ Attenzione: alcuni file non sono stati trovati"
    read -p "Continuare comunque? (s/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Ss]$ ]]; then
        echo "Backup annullato"
        exit 1
    fi
fi

echo ""
echo "Creazione archivio..."

# Crea l'archivio tar.gz
tar -czf "${BACKUP_DIR}/${BACKUP_NAME}" \
    -C .. \
    "${PROJECT_NAME}/index.html" \
    "${PROJECT_NAME}/app.js" \
    2>/dev/null

# Verifica se il backup è stato creato
if [ -f "${BACKUP_DIR}/${BACKUP_NAME}" ]; then
    BACKUP_SIZE=$(du -h "${BACKUP_DIR}/${BACKUP_NAME}" | cut -f1)
    echo ""
    echo "✓ Backup completato con successo!"
    echo "  File: ${BACKUP_DIR}/${BACKUP_NAME}"
    echo "  Dimensione: ${BACKUP_SIZE}"
    echo ""
    
    # Mostra il contenuto del backup
    echo "Contenuto del backup:"
    tar -tzf "${BACKUP_DIR}/${BACKUP_NAME}"
    
    echo ""
    echo "📝 Note:"
    echo "  - Questo backup contiene solo i file essenziali (HTML + JS)"
    echo "  - Non sono incluse dipendenze (caricate da CDN)"
    echo "  - Per ripristinare: estrai i file e apri index.html"
else
    echo ""
    echo "✗ Errore durante la creazione del backup"
    exit 1
fi

echo ""
echo "=== Backup completato ==="
