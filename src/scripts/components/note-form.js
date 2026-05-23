// Note Form Web Component with Real-time Validation
class NoteForm extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.title = '';
        this.body = '';
        this.errors = {
            title: '',
            body: '',
        };
    }

    connectedCallback() {
        this.render();
        this.attachEventListeners();
    }

    attachEventListeners() {
        const form = this.shadowRoot.querySelector('#note-form');
        const titleInput = this.shadowRoot.querySelector('#title');
        const bodyInput = this.shadowRoot.querySelector('#body');

        // Real-time validation for title
        titleInput.addEventListener('input', (e) => {
            this.title = e.target.value;
            this.validateTitle();
            this.updateSubmitButton();
        });

        // Real-time validation for body
        bodyInput.addEventListener('input', (e) => {
            this.body = e.target.value;
            this.validateBody();
            this.updateSubmitButton();
        });

        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }

    validateTitle() {
        const titleError = this.shadowRoot.querySelector('#title-error');

        if (!this.title || this.title.trim().length === 0) {
            this.errors.title = 'Title is required';
            titleError.textContent = this.errors.title;
            titleError.classList.add('show');
            return false;
        } else if (this.title.trim().length < 3) {
            this.errors.title = 'Title must be at least 3 characters';
            titleError.textContent = this.errors.title;
            titleError.classList.add('show');
            return false;
        } else {
            this.errors.title = '';
            titleError.classList.remove('show');
            return true;
        }
    }

    validateBody() {
        const bodyError = this.shadowRoot.querySelector('#body-error');

        if (!this.body || this.body.trim().length === 0) {
            this.errors.body = 'Note content is required';
            bodyError.textContent = this.errors.body;
            bodyError.classList.add('show');
            return false;
        } else if (this.body.trim().length < 10) {
            this.errors.body = 'Content must be at least 10 characters';
            bodyError.textContent = this.errors.body;
            bodyError.classList.add('show');
            return false;
        } else {
            this.errors.body = '';
            bodyError.classList.remove('show');
            return true;
        }
    }

    updateSubmitButton() {
        const submitBtn = this.shadowRoot.querySelector('#submit-btn');
        const isTitleValid = this.title && this.title.trim().length >= 3;
        const isBodyValid = this.body && this.body.trim().length >= 10;

        submitBtn.disabled = !(isTitleValid && isBodyValid);
    }

    handleSubmit() {
        if (!this.validateTitle() || !this.validateBody()) {
            return;
        }

        // Dispatch custom event with note data
        const noteData = {
            id: `notes-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            title: this.title.trim(),
            body: this.body.trim(),
            createdAt: new Date().toISOString(),
            archived: false,
        };

        this.dispatchEvent(
            new CustomEvent('note-submit', {
                detail: noteData,
                bubbles: true,
                composed: true,
            })
        );

        // Reset form
        this.title = '';
        this.body = '';
        this.shadowRoot.querySelector('#title').value = '';
        this.shadowRoot.querySelector('#body').value = '';
        this.updateSubmitButton();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                .form-container {
                    background: white;
                    padding: 2rem;
                    border-radius: 12px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }

                .form-title {
                    font-size: 1.5rem;
                    margin-bottom: 1.5rem;
                    color: #2D3748;
                }

                .form-group {
                    margin-bottom: 1.5rem;
                }

                .form-group label {
                    display: block;
                    margin-bottom: 0.5rem;
                    font-weight: 600;
                    color: #2D3748;
                }

                .form-group input,
                .form-group textarea {
                    width: 100%;
                    padding: 0.75rem 1rem;
                    border: 2px solid #E2E8F0;
                    border-radius: 8px;
                    font-size: 1rem;
                    font-family: inherit;
                    transition: all 0.3s ease;
                }

                .form-group input:focus,
                .form-group textarea:focus {
                    outline: none;
                    border-color: #6C63FF;
                    box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.1);
                }

                .form-group input.error,
                .form-group textarea.error {
                    border-color: #F56565;
                }

                .error-message {
                    color: #F56565;
                    font-size: 0.875rem;
                    margin-top: 0.5rem;
                    display: none;
                }

                .error-message.show {
                    display: block;
                }

                .form-group textarea {
                    min-height: 150px;
                    resize: vertical;
                }

                .btn-submit {
                    background: linear-gradient(135deg, #6C63FF, #5A52D5);
                    color: white;
                    border: none;
                    padding: 0.875rem 2rem;
                    font-size: 1rem;
                    font-weight: 600;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    width: 100%;
                }

                .btn-submit:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
                }

                .btn-submit:active {
                    transform: translateY(0);
                }

                .btn-submit:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                    transform: none;
                }
            </style>
            <div class="form-container">
                <h2 class="form-title">Add New Note</h2>
                <form id="note-form">
                    <div class="form-group">
                        <label for="title">Title</label>
                        <input 
                            type="text" 
                            id="title" 
                            placeholder="Enter note title..."
                            required
                        >
                        <div class="error-message" id="title-error"></div>
                    </div>
                    
                    <div class="form-group">
                        <label for="body">Content</label>
                        <textarea 
                            id="body" 
                            placeholder="Write your note here..."
                            required
                        ></textarea>
                        <div class="error-message" id="body-error"></div>
                    </div>
                    
                    <button type="submit" class="btn-submit" id="submit-btn" disabled>
                        Add Note
                    </button>
                </form>
            </div>
        `;
    }
}

customElements.define('note-form', NoteForm);

export default NoteForm;
