// Note Item Web Component with Custom Attributes
class NoteItem extends HTMLElement {
    static get observedAttributes() {
        return ['note-id', 'note-title', 'note-body', 'note-date', 'note-archived'];
    }

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
        this.attachEventListeners();
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            this.render();
        }
    }

    attachEventListeners() {
        const archiveBtn = this.shadowRoot.querySelector('.btn-archive');
        const deleteBtn = this.shadowRoot.querySelector('.btn-delete');

        if (archiveBtn) {
            archiveBtn.addEventListener('click', () => {
                this.dispatchEvent(
                    new CustomEvent('note-archive', {
                        detail: { id: this.getAttribute('note-id') },
                        bubbles: true,
                        composed: true,
                    })
                );
            });
        }

        if (deleteBtn) {
            deleteBtn.addEventListener('click', () => {
                this.dispatchEvent(
                    new CustomEvent('note-delete', {
                        detail: { id: this.getAttribute('note-id') },
                        bubbles: true,
                        composed: true,
                    })
                );
            });
        }
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        };
        return date.toLocaleDateString('en-US', options);
    }

    render() {
        const title = this.getAttribute('note-title') || 'Untitled';
        const body = this.getAttribute('note-body') || '';
        const date = this.getAttribute('note-date');
        const isArchived = this.getAttribute('note-archived') === 'true';
        const formattedDate = date ? this.formatDate(date) : 'Unknown date';

        this.shadowRoot.innerHTML = `
            <style>
                .note-card {
                    background: white;
                    border-radius: 12px;
                    padding: 1.5rem;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
                    transition: all 0.3s ease;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                }

                .note-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
                }

                .note-header {
                    margin-bottom: 1rem;
                }

                .note-title {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #2D3748;
                    margin-bottom: 0.5rem;
                    word-wrap: break-word;
                }

                .note-date {
                    font-size: 0.875rem;
                    color: #718096;
                }

                .note-body {
                    flex: 1;
                    color: #718096;
                    line-height: 1.6;
                    word-wrap: break-word;
                    white-space: pre-wrap;
                }

                .note-actions {
                    margin-top: 1rem;
                    display: flex;
                    gap: 0.5rem;
                }

                .btn-action {
                    padding: 0.5rem 1rem;
                    border: none;
                    border-radius: 8px;
                    font-size: 0.875rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .btn-archive {
                    background-color: ${isArchived ? '#ED8936' : '#48BB78'};
                    color: white;
                }

                .btn-archive:hover {
                    background-color: ${isArchived ? '#DD6B20' : '#38A169'};
                }

                .btn-delete {
                    background-color: #F56565;
                    color: white;
                }

                .btn-delete:hover {
                    background-color: #E53E3E;
                }

                .archived-badge {
                    display: inline-block;
                    background-color: #ED8936;
                    color: white;
                    padding: 0.25rem 0.5rem;
                    border-radius: 4px;
                    font-size: 0.75rem;
                    font-weight: 600;
                    margin-left: 0.5rem;
                }
            </style>
            <div class="note-card">
                <div class="note-header">
                    <h3 class="note-title">
                        ${title}
                        ${isArchived ? '<span class="archived-badge">Archived</span>' : ''}
                    </h3>
                    <div class="note-date">${formattedDate}</div>
                </div>
                <div class="note-body">${body}</div>
                <div class="note-actions">
                    <button class="btn-action btn-archive">
                        ${isArchived ? 'Unarchive' : 'Archive'}
                    </button>
                    <button class="btn-action btn-delete">Delete</button>
                </div>
            </div>
        `;
    }
}

customElements.define('note-item', NoteItem);

export default NoteItem;
