// App Bar Web Component with Custom Attribute
class AppBar extends HTMLElement {
    static get observedAttributes() {
        return ['app-title'];
    }

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'app-title' && oldValue !== newValue) {
            this.render();
        }
    }

    render() {
        const title = this.getAttribute('app-title') || 'Notes App';

        this.shadowRoot.innerHTML = `
            <style>
                .app-bar {
                    background: linear-gradient(135deg, #6C63FF, #5A52D5);
                    color: white;
                    padding: 1.5rem 2rem;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }
                
                .app-bar-content h1 {
                    font-size: 2rem;
                    font-weight: 700;
                    letter-spacing: -0.5px;
                    margin: 0;
                }
            </style>
            <div class="app-bar">
                <div class="app-bar-content">
                    <h1>${title}</h1>
                </div>
            </div>
        `;
    }
}

customElements.define('app-bar', AppBar);

export default AppBar;
