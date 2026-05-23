// Main Application Logic with API Integration
import NotesAPIService from './api/notes-api.js';

class NotesApp {
    constructor() {
        this.notes = [];
        this.apiService = new NotesAPIService();
        this.notesListElement = document.getElementById('notes-list');
        this.loadingIndicator = document.getElementById('loading-indicator');
        this.init();
    }

    async init() {
        // Load notes from API
        await this.loadNotes();

        // Set up event listeners
        this.setupEventListeners();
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

    showLoading(message = 'Loading...') {
        if (this.loadingIndicator) {
            this.loadingIndicator.setAttribute('message', message);
            this.loadingIndicator.style.display = 'block';
        }
    }

    hideLoading() {
        if (this.loadingIndicator) {
            this.loadingIndicator.style.display = 'none';
        }
    }

    showError(message) {
        alert(`Error: ${message}`);
    }

    async loadNotes() {
        try {
            this.showLoading('Loading your notes...');
            const notes = await this.apiService.getNotes();
            this.notes = notes;
            this.renderNotes();
        } catch (error) {
            this.showError('Failed to load notes. Please check your internet connection.');
            console.error('Error loading notes:', error);
        } finally {
            this.hideLoading();
        }
    }

    async addNote(noteData) {
        try {
            this.showLoading('Creating note...');

            // Create note via API
            const createdNote = await this.apiService.createNote(noteData.title, noteData.body);

            // Add to local array
            this.notes.unshift(createdNote);
            this.renderNotes();
        } catch (error) {
            this.showError('Failed to create note. Please try again.');
            console.error('Error creating note:', error);
        } finally {
            this.hideLoading();
        }
    }

    async toggleArchiveNote(noteId) {
        const note = this.notes.find((n) => n.id === noteId);
        if (!note) return;

        try {
            this.showLoading(note.archived ? 'Unarchiving note...' : 'Archiving note...');

            // Call appropriate API endpoint
            if (note.archived) {
                await this.apiService.unarchiveNote(noteId);
            } else {
                await this.apiService.archiveNote(noteId);
            }

            // Reload notes to get updated list
            await this.loadNotes();
        } catch (error) {
            this.showError('Failed to update note. Please try again.');
            console.error('Error toggling archive:', error);
        } finally {
            this.hideLoading();
        }
    }

    async deleteNote(noteId) {
        if (!confirm('Are you sure you want to delete this note?')) {
            return;
        }

        try {
            this.showLoading('Deleting note...');

            // Delete note via API
            await this.apiService.deleteNote(noteId);

            // Remove from local array
            this.notes = this.notes.filter((n) => n.id !== noteId);
            this.renderNotes();
        } catch (error) {
            this.showError('Failed to delete note. Please try again.');
            console.error('Error deleting note:', error);
        } finally {
            this.hideLoading();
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
        this.notes.forEach((note) => {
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
