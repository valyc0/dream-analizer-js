# DreamWalker 🌙

**Analizzatore di Sogni con AI Junghiana**

DreamWalker è un'applicazione web che permette di registrare vocalmente i propri sogni e ricevere un'interpretazione psicologica basata sugli archetipi junghiani, con generazione automatica di immagini visive del sogno.

## 🎯 Funzionalità

- **Registrazione Vocale**: Registra i tuoi sogni direttamente dal browser usando il microfono
- **Trascrizione Automatica**: Converte la registrazione audio in testo usando AI
- **Analisi Junghiana**: Interpreta il sogno basandosi sulla psicologia analitica di Carl Jung (archetipi come Ombra, Anima/Animus, Sé, Persona)
- **Generazione Immagini**: Crea una rappresentazione visiva del sogno usando Stable Diffusion
- **Chat Interattiva**: Approfondisci l'interpretazione con domande e risposte
- **Interfaccia Elegante**: Design moderno con tema dark e animazioni fluide

## 🚀 Come Funziona

1. **Premi il pulsante per registrare** il tuo sogno parlando al microfono
2. **Ferma la registrazione** quando hai finito
3. L'app **trascrive automaticamente** l'audio in testo
4. **Analizza il sogno** usando modelli AI avanzati (GPT-4o)
5. **Genera un'immagine** che rappresenta visivamente il sogno
6. **Interagisci** con l'analisi tramite la chat per approfondimenti

## 🛠️ Tecnologie

- **Puter.js**: Framework AI per trascrizione, analisi testo e generazione immagini
- **JavaScript Vanilla**: Nessuna dipendenza da framework pesanti
- **Tailwind CSS**: Styling moderno e responsive
- **MediaRecorder API**: Registrazione audio nel browser
- **GPT-4o**: Modello AI per l'interpretazione dei sogni
- **Stable Diffusion**: Generazione immagini dai sogni

## 📦 Installazione

```bash
# Nessuna installazione richiesta per le dipendenze!
# Serve solo un web server per servire i file statici

# Usando il server incluso:
chmod +x start-server.sh
./start-server.sh

# Oppure con Python:
python3 -m http.server 8000

# Oppure con Node.js:
npx http-server -p 8000
```

Apri il browser su `http://localhost:8000`

## 🔐 Requisiti

- Browser moderno con supporto per MediaRecorder API
- Connessione internet (per le API di Puter.js)
- Microfono funzionante
- Permessi del browser per accedere al microfono

## 📖 Utilizzo

1. Apri l'applicazione nel browser
2. Concedi i permessi per il microfono quando richiesto
3. Clicca sul pulsante centrale per iniziare a registrare
4. Racconta il tuo sogno in modo dettagliato
5. Clicca di nuovo per fermare la registrazione
6. Attendi l'analisi e la generazione dell'immagine
7. Usa la chat per fare domande sull'interpretazione

## 🎨 Caratteristiche UI

- Design dark mode con sfumature oniriche
- Animazioni fluide e pulsanti interattivi
- Timer di registrazione in tempo reale
- Feedback visivo durante l'elaborazione
- Layout responsive per mobile e desktop

## 🔧 Script Utilità

- `start-server.sh`: Avvia un server Python sulla porta 8000
- `backup.sh`: Crea backup timestampato dell'applicazione

## 📝 Licenza

MIT License

## 👤 Autore

valyc0

---

*"Until you make the unconscious conscious, it will direct your life and you will call it fate."* - Carl Jung