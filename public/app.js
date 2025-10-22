// API Configuration
const API_URL = window.location.origin;

// State
let notes = [];
let currentNoteId = null;
let currentFilter = 'tutte';

// DOM Elements
const noteForm = document.getElementById('note-form');
const noteTitleInput = document.getElementById('note-title');
const noteCategoryInput = document.getElementById('note-category');
const noteContentInput = document.getElementById('note-content');
const noteIdInput = document.getElementById('note-id');
const notesList = document.getElementById('notes-list');
const categoryFilter = document.getElementById('category-filter');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.getElementById('form-title');
const btnText = document.getElementById('btn-text');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadNotes();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    noteForm.addEventListener('submit', handleFormSubmit);
    categoryFilter.addEventListener('change', handleFilterChange);
    cancelBtn.addEventListener('click', resetForm);
}

// Load all notes
async function loadNotes() {
    try {
        const response = await fetch(`${API_URL}/api/notes`);
        if (!response.ok) throw new Error('Errore nel caricamento delle note');

        notes = await response.json();
        renderNotes();
    } catch (error) {
        console.error('Errore:', error);
        showNotification('Errore nel caricamento delle note', 'error');
        notesList.innerHTML = '<div class="empty-state"><h3>Errore nel caricamento</h3><p>Riprova più tardi</p></div>';
    }
}

// Render notes
function renderNotes() {
    const filteredNotes = currentFilter === 'tutte'
        ? notes
        : notes.filter(note => note.category === currentFilter);

    if (filteredNotes.length === 0) {
        const message = currentFilter === 'tutte'
            ? 'Nessuna nota presente. Crea la tua prima nota!'
            : `Nessuna nota nella categoria "${currentFilter}"`;

        notesList.innerHTML = `
            <div class="empty-state">
                <h3>📭 ${message}</h3>
            </div>
        `;
        return;
    }

    // Sort by updated date (newest first)
    filteredNotes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    notesList.innerHTML = filteredNotes.map(note => `
        <div class="note-card" data-id="${note.id}">
            <div class="note-card-header">
                <div>
                    <div class="note-card-title">${escapeHtml(note.title)}</div>
                    <span class="note-category ${note.category}">${note.category}</span>
                </div>
            </div>
            <div class="note-content">${escapeHtml(note.content)}</div>
            <div class="note-meta">
                <span>Aggiornata: ${formatDate(note.updatedAt)}</span>
                <div class="note-actions">
                    <button class="edit-btn" onclick="editNote('${note.id}')">✏️ Modifica</button>
                    <button class="delete-btn" onclick="deleteNote('${note.id}')">🗑️ Elimina</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Handle form submit
async function handleFormSubmit(e) {
    e.preventDefault();

    const noteData = {
        title: noteTitleInput.value.trim(),
        content: noteContentInput.value.trim(),
        category: noteCategoryInput.value
    };

    if (!noteData.title || !noteData.content) {
        showNotification('Titolo e contenuto sono obbligatori', 'error');
        return;
    }

    try {
        let response;
        if (currentNoteId) {
            // Update existing note
            response = await fetch(`${API_URL}/api/notes/${currentNoteId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(noteData)
            });
        } else {
            // Create new note
            response = await fetch(`${API_URL}/api/notes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(noteData)
            });
        }

        if (!response.ok) throw new Error('Errore nel salvataggio della nota');

        const savedNote = await response.json();
        showNotification(
            currentNoteId ? 'Nota aggiornata con successo!' : 'Nota creata con successo!',
            'success'
        );

        resetForm();
        await loadNotes();
    } catch (error) {
        console.error('Errore:', error);
        showNotification('Errore nel salvataggio della nota', 'error');
    }
}

// Edit note
function editNote(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;

    currentNoteId = id;
    noteTitleInput.value = note.title;
    noteContentInput.value = note.content;
    noteCategoryInput.value = note.category;

    formTitle.textContent = 'Modifica Nota';
    btnText.textContent = 'Aggiorna Nota';
    cancelBtn.style.display = 'block';

    // Scroll to form
    document.querySelector('.note-form-container').scrollIntoView({ behavior: 'smooth' });
}

// Delete note
async function deleteNote(id) {
    if (!confirm('Sei sicuro di voler eliminare questa nota?')) return;

    try {
        const response = await fetch(`${API_URL}/api/notes/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Errore nell\'eliminazione della nota');

        showNotification('Nota eliminata con successo!', 'success');
        await loadNotes();
    } catch (error) {
        console.error('Errore:', error);
        showNotification('Errore nell\'eliminazione della nota', 'error');
    }
}

// Handle filter change
function handleFilterChange(e) {
    currentFilter = e.target.value;
    renderNotes();
}

// Reset form
function resetForm() {
    noteForm.reset();
    currentNoteId = null;
    formTitle.textContent = 'Nuova Nota';
    btnText.textContent = 'Salva Nota';
    cancelBtn.style.display = 'none';
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;

    setTimeout(() => notification.classList.add('show'), 10);

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Adesso';
    if (diffMins < 60) return `${diffMins} minuti fa`;
    if (diffHours < 24) return `${diffHours} ore fa`;
    if (diffDays < 7) return `${diffDays} giorni fa`;

    return date.toLocaleDateString('it-IT', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
