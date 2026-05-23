// Loading Indicator Web Component
class LoadingIndicator extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    static get observedAttributes() {
        return ['message'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'message' && this.shadowRoot) {
            const messageElement = this.shadowRoot.querySelector('.loading-message');
            if (messageElement) {
                messageElement.textContent = newValue || 'Loading...';
            }
        }
    }

    render() {
        const message = this.getAttribute('message') || 'Loading...';

        this.shadowRoot.innerHTML = `
            <style>
                .loading-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                    gap: 1rem;
                }

                .spinner {
                    width: 50px;
                    height: 50px;
                    border: 4px solid rgba(99, 102, 241, 0.2);
                    border-top-color: #6366f1;
                    border-radius: 50%;
                    animation: spin 0.8s linear infinite;
                }

                @keyframes spin {
                    to {
                        transform: rotate(360deg);
                    }
                }

                .loading-message {
                    color: #6b7280;
                    font-size: 1rem;
                    text-align: center;
                }
            </style>
            <div class="loading-container">
                <div class="spinner"></div>
                <div class="loading-message">${message}</div>
            </div>
        `;
    }
}

customElements.define('loading-indicator', LoadingIndicator);

export default LoadingIndicator;
