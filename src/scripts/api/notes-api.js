// Notes API Service using Fetch API
class NotesAPIService {
    constructor() {
        this.baseURL = 'https://notes-api.dicoding.dev/v2';
    }

    /**
     * Get all non-archived notes
     * @returns {Promise<Array>} List of notes
     */
    async getNotes() {
        try {
            const response = await fetch(`${this.baseURL}/notes`);
            const result = await response.json();

            if (result.status === 'success') {
                return result.data;
            } else {
                throw new Error(result.message || 'Failed to fetch notes');
            }
        } catch (error) {
            console.error('Error fetching notes:', error);
            throw error;
        }
    }

    /**
     * Get all archived notes
     * @returns {Promise<Array>} List of archived notes
     */
    async getArchivedNotes() {
        try {
            const response = await fetch(`${this.baseURL}/notes/archived`);
            const result = await response.json();

            if (result.status === 'success') {
                return result.data;
            } else {
                throw new Error(result.message || 'Failed to fetch archived notes');
            }
        } catch (error) {
            console.error('Error fetching archived notes:', error);
            throw error;
        }
    }

    /**
     * Create a new note
     * @param {string} title - Note title
     * @param {string} body - Note body/content
     * @returns {Promise<Object>} Created note object
     */
    async createNote(title, body) {
        try {
            const response = await fetch(`${this.baseURL}/notes`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title, body }),
            });

            const result = await response.json();

            if (result.status === 'success') {
                return result.data;
            } else {
                throw new Error(result.message || 'Failed to create note');
            }
        } catch (error) {
            console.error('Error creating note:', error);
            throw error;
        }
    }

    /**
     * Delete a note
     * @param {string} noteId - ID of the note to delete
     * @returns {Promise<void>}
     */
    async deleteNote(noteId) {
        try {
            const response = await fetch(`${this.baseURL}/notes/${noteId}`, {
                method: 'DELETE',
            });

            const result = await response.json();

            if (result.status !== 'success') {
                throw new Error(result.message || 'Failed to delete note');
            }
        } catch (error) {
            console.error('Error deleting note:', error);
            throw error;
        }
    }

    /**
     * Archive a note
     * @param {string} noteId - ID of the note to archive
     * @returns {Promise<void>}
     */
    async archiveNote(noteId) {
        try {
            const response = await fetch(`${this.baseURL}/notes/${noteId}/archive`, {
                method: 'POST',
            });

            const result = await response.json();

            if (result.status !== 'success') {
                throw new Error(result.message || 'Failed to archive note');
            }
        } catch (error) {
            console.error('Error archiving note:', error);
            throw error;
        }
    }

    /**
     * Unarchive a note
     * @param {string} noteId - ID of the note to unarchive
     * @returns {Promise<void>}
     */
    async unarchiveNote(noteId) {
        try {
            const response = await fetch(`${this.baseURL}/notes/${noteId}/unarchive`, {
                method: 'POST',
            });

            const result = await response.json();

            if (result.status !== 'success') {
                throw new Error(result.message || 'Failed to unarchive note');
            }
        } catch (error) {
            console.error('Error unarchiving note:', error);
            throw error;
        }
    }
}

export default NotesAPIService;
