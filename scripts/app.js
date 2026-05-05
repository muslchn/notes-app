// Main Application Logic
class NotesApp {
    constructor() {
        this.notes = [];
        this.notesListElement = document.getElementById('notes-list');
        this.init();
    }

    init() {
        // Load initial notes from dummy data
        this.loadInitialNotes();
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Render notes
        this.renderNotes();
    }

    loadInitialNotes() {
        // Use the notesData from notes.js file
        if (typeof notesData !== 'undefined') {
            this.notes = [...notesData];
        } else {
            console.error('notesData is not available');
            this.notes = [];
        }
    }

    setupEventListeners() {
        // Listen for note submission from the form
        document.addEventListener('note-submit', (e) => {
            this.addNote(e.detail);
        });

        // Listen for note archive/unarchive
        document.addEventListener('note-archive', (e) => {
            this.toggleArchiveNote(e.detail.id);
        });

        // Listen for note deletion
        document.addEventListener('note-delete', (e) => {
            this.deleteNote(e.detail.id);
        });
    }

    addNote(note) {
        this.notes.unshift(note); // Add to beginning of array
        this.renderNotes();
    }

    toggleArchiveNote(noteId) {
        const note = this.notes.find(n => n.id === noteId);
        if (note) {
            note.archived = !note.archived;
            this.renderNotes();
        }
    }

    deleteNote(noteId) {
        if (confirm('Are you sure you want to delete this note?')) {
            this.notes = this.notes.filter(n => n.id !== noteId);
            this.renderNotes();
        }
    }

    renderNotes() {
        if (!this.notesListElement) return;

        // Clear existing notes
        this.notesListElement.innerHTML = '';

        if (this.notes.length === 0) {
            this.renderEmptyState();
            return;
        }

        // Render each note using the custom element
        this.notes.forEach(note => {
            const noteElement = document.createElement('note-item');
            
            // Set custom attributes
            noteElement.setAttribute('note-id', note.id);
            noteElement.setAttribute('note-title', note.title);
            noteElement.setAttribute('note-body', note.body);
            noteElement.setAttribute('note-date', note.createdAt);
            noteElement.setAttribute('note-archived', note.archived.toString());
            
            this.notesListElement.appendChild(noteElement);
        });
    }

    renderEmptyState() {
        this.notesListElement.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📝</div>
                <div class="empty-state-text">No notes yet. Create your first note above!</div>
            </div>
        `;
    }
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new NotesApp();
});
