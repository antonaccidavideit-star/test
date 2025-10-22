const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const NOTES_FILE = path.join(__dirname, 'data', 'notes.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Inizializza il file delle note se non esiste
async function initializeNotesFile() {
  try {
    await fs.mkdir(path.dirname(NOTES_FILE), { recursive: true });
    try {
      await fs.access(NOTES_FILE);
    } catch {
      await fs.writeFile(NOTES_FILE, JSON.stringify([]));
    }
  } catch (error) {
    console.error('Errore durante l\'inizializzazione del file:', error);
  }
}

// Leggi tutte le note
async function readNotes() {
  try {
    const data = await fs.readFile(NOTES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Errore nella lettura delle note:', error);
    return [];
  }
}

// Salva le note
async function saveNotes(notes) {
  try {
    await fs.writeFile(NOTES_FILE, JSON.stringify(notes, null, 2));
    return true;
  } catch (error) {
    console.error('Errore nel salvataggio delle note:', error);
    return false;
  }
}

// API Endpoints

// GET - Ottieni tutte le note
app.get('/api/notes', async (req, res) => {
  try {
    const notes = await readNotes();
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: 'Errore nel recupero delle note' });
  }
});

// GET - Ottieni una nota specifica
app.get('/api/notes/:id', async (req, res) => {
  try {
    const notes = await readNotes();
    const note = notes.find(n => n.id === req.params.id);
    if (note) {
      res.json(note);
    } else {
      res.status(404).json({ error: 'Nota non trovata' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Errore nel recupero della nota' });
  }
});

// POST - Crea una nuova nota
app.post('/api/notes', async (req, res) => {
  try {
    const { title, content, category } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Titolo e contenuto sono obbligatori' });
    }

    const notes = await readNotes();
    const newNote = {
      id: Date.now().toString(),
      title,
      content,
      category: category || 'generale',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    notes.push(newNote);
    const saved = await saveNotes(notes);

    if (saved) {
      res.status(201).json(newNote);
    } else {
      res.status(500).json({ error: 'Errore nel salvataggio della nota' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Errore nella creazione della nota' });
  }
});

// PUT - Aggiorna una nota
app.put('/api/notes/:id', async (req, res) => {
  try {
    const notes = await readNotes();
    const index = notes.findIndex(n => n.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ error: 'Nota non trovata' });
    }

    const { title, content, category } = req.body;
    notes[index] = {
      ...notes[index],
      title: title || notes[index].title,
      content: content || notes[index].content,
      category: category || notes[index].category,
      updatedAt: new Date().toISOString()
    };

    const saved = await saveNotes(notes);
    if (saved) {
      res.json(notes[index]);
    } else {
      res.status(500).json({ error: 'Errore nell\'aggiornamento della nota' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Errore nell\'aggiornamento della nota' });
  }
});

// DELETE - Elimina una nota
app.delete('/api/notes/:id', async (req, res) => {
  try {
    const notes = await readNotes();
    const filteredNotes = notes.filter(n => n.id !== req.params.id);

    if (notes.length === filteredNotes.length) {
      return res.status(404).json({ error: 'Nota non trovata' });
    }

    const saved = await saveNotes(filteredNotes);
    if (saved) {
      res.json({ message: 'Nota eliminata con successo' });
    } else {
      res.status(500).json({ error: 'Errore nell\'eliminazione della nota' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Errore nell\'eliminazione della nota' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Avvia il server
initializeNotesFile().then(() => {
  app.listen(PORT, HOST, () => {
    console.log(`🚀 Server avviato su http://${HOST}:${PORT}`);
    console.log(`📝 App di note accessibile da remoto`);
    console.log(`💾 Le note sono salvate in: ${NOTES_FILE}`);
  });
});
