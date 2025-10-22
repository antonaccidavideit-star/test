# 📝 Note Online - App Eseguibile da Remoto

Applicazione web completa per gestire note online, accessibile da qualsiasi dispositivo sulla rete locale o da remoto.

## ✨ Caratteristiche

- 📱 **Interfaccia moderna e responsive** - Funziona su desktop, tablet e smartphone
- 🌐 **Accessibile da remoto** - Usa l'app da qualsiasi dispositivo sulla tua rete
- 🎨 **Categorie colorate** - Organizza le note per tipo (Lavoro, Personale, Idee, To-Do, Generale)
- 🔍 **Filtro per categoria** - Trova rapidamente le note che cerchi
- ⚡ **Operazioni veloci** - Crea, modifica ed elimina note in tempo reale
- 💾 **Persistenza dati** - Le note sono salvate in formato JSON
- 🚀 **Facile da deployare** - Supporto Docker incluso

## 🚀 Avvio Rapido

### Prerequisiti

- Node.js (versione 14 o superiore)
- npm o yarn

### Installazione

1. **Clona o scarica il repository**

2. **Installa le dipendenze**
```bash
npm install
```

3. **Avvia l'applicazione**
```bash
npm start
```

4. **Apri il browser**
   - Locale: `http://localhost:3000`
   - Da altri dispositivi: `http://TUO-IP:3000`

## 🌐 Accesso da Remoto

### Trova il tuo IP locale

**Windows:**
```bash
ipconfig
# Cerca "IPv4 Address"
```

**Linux/Mac:**
```bash
hostname -I
# oppure
ifconfig
```

### Accedi dall'app

Una volta trovato il tuo IP (es. `192.168.1.100`), accedi da altri dispositivi sulla stessa rete:
```
http://192.168.1.100:3000
```

### Accesso da Internet (Opzionale)

Per accedere da fuori casa, puoi:

1. **Port Forwarding** sul router (porta 3000)
2. **Tunnel con ngrok:**
   ```bash
   npx ngrok http 3000
   ```
3. **Deploy su cloud** (Heroku, Railway, Render, ecc.)

## 🐳 Utilizzo con Docker

### Build e avvio
```bash
docker-compose up -d
```

### Stop
```bash
docker-compose down
```

### Visualizza logs
```bash
docker-compose logs -f
```

## 📂 Struttura del Progetto

```
notes-app/
├── server.js           # Server Express con API REST
├── package.json        # Dipendenze e script
├── public/
│   ├── index.html     # Interfaccia utente
│   ├── styles.css     # Stili CSS
│   └── app.js         # Logica frontend JavaScript
├── data/
│   └── notes.json     # Database JSON (creato automaticamente)
├── Dockerfile         # Configurazione Docker
├── docker-compose.yml # Orchestrazione Docker
└── README.md          # Questa documentazione
```

## 🔌 API Endpoints

L'app fornisce un'API REST completa:

### Ottieni tutte le note
```http
GET /api/notes
```

### Ottieni una nota specifica
```http
GET /api/notes/:id
```

### Crea una nuova nota
```http
POST /api/notes
Content-Type: application/json

{
  "title": "Titolo della nota",
  "content": "Contenuto della nota",
  "category": "lavoro"
}
```

### Aggiorna una nota
```http
PUT /api/notes/:id
Content-Type: application/json

{
  "title": "Titolo aggiornato",
  "content": "Contenuto aggiornato",
  "category": "personale"
}
```

### Elimina una nota
```http
DELETE /api/notes/:id
```

### Health check
```http
GET /health
```

## 🎨 Categorie Disponibili

- **Generale** - Note generiche
- **Lavoro** - Appunti professionali
- **Personale** - Note private
- **Idee** - Brainstorming e creatività
- **To-Do** - Liste di cose da fare

## ⚙️ Configurazione

Puoi personalizzare la porta e l'host usando variabili d'ambiente:

```bash
PORT=8080 HOST=0.0.0.0 npm start
```

Oppure crea un file `.env`:
```
PORT=8080
HOST=0.0.0.0
```

## 🔒 Sicurezza

**IMPORTANTE per uso in produzione:**

- Questa è una versione base senza autenticazione
- Per uso pubblico, aggiungi:
  - Sistema di autenticazione (JWT, OAuth)
  - HTTPS/SSL
  - Rate limiting
  - Validazione input più robusta
  - Database più robusto (MongoDB, PostgreSQL)

## 🛠️ Sviluppo

Per sviluppo con auto-reload:

```bash
npm run dev
```

## 📱 Screenshot dell'Interfaccia

L'app presenta:
- Form intuitivo per creare/modificare note
- Lista di note con colori per categoria
- Filtri per visualizzare solo specifiche categorie
- Design responsive per mobile e desktop
- Notifiche per feedback istantaneo

## 🤝 Contributi

Sentiti libero di:
- Aprire issue per bug o suggerimenti
- Fare fork e migliorare il codice
- Proporre nuove funzionalità

## 📄 Licenza

MIT License - Usa liberamente per progetti personali e commerciali

## 🆘 Supporto

Se riscontri problemi:

1. Verifica che Node.js sia installato: `node --version`
2. Controlla che la porta 3000 sia libera
3. Verifica il firewall per connessioni da remoto
4. Controlla i logs del server per errori

## 🚀 Deploy su Cloud

### Railway
```bash
# Aggiungi start script in package.json (già presente)
# Connetti il repo a Railway
# Deploy automatico!
```

### Heroku
```bash
heroku create nome-app-note
git push heroku main
```

### Render
1. Connetti il repository
2. Imposta build command: `npm install`
3. Imposta start command: `npm start`

---

Buon lavoro con le tue note! 📝✨
