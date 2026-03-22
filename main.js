class LottoNumbers extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        const container = document.createElement('div');
        container.setAttribute('class', 'number-container');
        shadow.appendChild(container);
        this.generateAndDisplayNumbers();
    }

    generateNumbers() {
        const numbers = new Set();
        while (numbers.size < 6) {
            numbers.add(Math.floor(Math.random() * 45) + 1);
        }
        return Array.from(numbers).sort((a, b) => a - b);
    }

    displayNumbers(numbers) {
        const container = this.shadowRoot.querySelector('.number-container');
        container.innerHTML = '';
        for (const number of numbers) {
            const numberDiv = document.createElement('div');
            numberDiv.setAttribute('class', 'number');
            numberDiv.textContent = number;
            container.appendChild(numberDiv);
        }
    }

    generateAndDisplayNumbers() {
        const numbers = this.generateNumbers();
        this.displayNumbers(numbers);
    }
}

customElements.define('lotto-numbers', LottoNumbers);

document.getElementById('generate-btn').addEventListener('click', () => {
    document.querySelector('lotto-numbers').generateAndDisplayNumbers();
});
