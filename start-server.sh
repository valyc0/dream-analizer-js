#!/bin/bash

# Script per avviare il server HTTP Python per DreamWalker HTML/JS

# Colori per output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Porta di default
PORT=${1:-8090}

echo -e "${BLUE}=== DreamWalker HTML/JS Server ===${NC}"
echo -e "${GREEN}Avvio server HTTP sulla porta ${PORT}...${NC}"
echo ""
echo -e "📱 Apri nel browser:"
echo -e "   ${YELLOW}http://localhost:${PORT}${NC}"
echo -e "   ${YELLOW}http://$(hostname -I | awk '{print $1}'):${PORT}${NC}"
echo ""
echo -e "${GREEN}Premi CTRL+C per fermare il server${NC}"
echo ""

# Avvia il server Python
python3 -m http.server ${PORT}
