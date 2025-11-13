class ColorWidget extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.backgroundColor = '#ffffff';
    this.isToggled = false;
  }

  connectedCallback() {
    this.render();
    this.attachEventListeners();
  }

  generateRandomColor() {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  }

  handleToggle() {
    this.isToggled = !this.isToggled;
    this.backgroundColor = this.generateRandomColor();
    this.updateStyles();
    this.updateToggleDisplay();
  }

  updateStyles() {
    const container = this.shadowRoot.querySelector('.widget-container');
    if (container) {
      container.style.backgroundColor = this.backgroundColor;
    }
  }

  updateToggleDisplay() {
    const toggleState = this.shadowRoot.querySelector('.toggle-state');
    const colorDisplay = this.shadowRoot.querySelector('.color-display');
    const toggleTrack = this.shadowRoot.querySelector('.toggle-track');
    const toggleThumb = this.shadowRoot.querySelector('.toggle-thumb');

    if (toggleState) {
      toggleState.textContent = this.isToggled ? 'ON' : 'OFF';
    }

    if (toggleTrack) {
      toggleTrack.style.backgroundColor = this.isToggled ? '#10b981' : '#d1d5db';
    }

    if (toggleThumb) {
      toggleThumb.style.transform = this.isToggled ? 'translateX(32px)' : 'translateX(0)';
    }

    if (colorDisplay) {
      if (this.isToggled) {
        colorDisplay.style.display = 'block';
        colorDisplay.textContent = `Color: ${this.backgroundColor.toUpperCase()}`;
      } else {
        colorDisplay.style.display = 'none';
      }
    }
  }

  attachEventListeners() {
    const toggleInput = this.shadowRoot.querySelector('#toggle-input');
    if (toggleInput) {
      toggleInput.addEventListener('change', () => this.handleToggle());
    }
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          height: 80vh;
        }

        .widget-container {
          width: 100%;
          height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.3s ease;
          background-color: ${this.backgroundColor};
        }

        .widget-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .toggle-wrapper {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
        }

        .toggle-state {
          color: white;
          font-size: 1.125rem;
          font-weight: 600;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .toggle-container {
          position: relative;
        }

        .toggle-input {
          position: absolute;
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-track {
          width: 4rem;
          height: 2rem;
          border-radius: 9999px;
          background-color: #d1d5db;
          transition: background-color 0.3s ease;
          position: relative;
        }

        .toggle-thumb {
          position: absolute;
          top: 0.25rem;
          left: 0.25rem;
          width: 1.5rem;
          height: 1.5rem;
          background-color: white;
          border-radius: 9999px;
          transition: transform 0.3s ease;
          transform: translateX(0);
        }

        .color-display {
          color: white;
          font-size: 0.875rem;
          font-weight: 500;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          margin-top: 0.5rem;
          display: none;
        }
      </style>
      <div class="widget-container">
        <div class="widget-content">
          <label class="toggle-wrapper">
            <span class="toggle-state">${this.isToggled ? 'ON' : 'OFF'}</span>
            <div class="toggle-container">
              <input 
                type="checkbox" 
                id="toggle-input" 
                class="toggle-input"
                ${this.isToggled ? 'checked' : ''}
              />
              <div class="toggle-track" style="background-color: ${this.isToggled ? '#10b981' : '#d1d5db'}">
                <div class="toggle-thumb" style="transform: ${this.isToggled ? 'translateX(32px)' : 'translateX(0)'}"></div>
              </div>
            </div>
          </label>
          ${this.isToggled ? `<div class="color-display" style="display: block;">Color: ${this.backgroundColor.toUpperCase()}</div>` : '<div class="color-display"></div>'}
        </div>
      </div>
    `;
  }
}

customElements.define('color-widget', ColorWidget);

