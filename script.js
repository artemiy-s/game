class GuessNumberGame {
    constructor() {
        this.secretNumber = this.generateRandomNumber();
        this.attempts = 0;
        this.previousGuesses = [];
        this.gameOver = false;
        
        this.initializeElements();
        this.attachEventListeners();
    }
    
    generateRandomNumber() {
        return Math.floor(Math.random() * 100) + 1;
    }
    
    initializeElements() {
        this.guessInput = document.getElementById('guessInput');
        this.guessButton = document.getElementById('guessButton');
        this.result = document.getElementById('result');
        this.attemptsDisplay = document.getElementById('attempts');
        this.previousGuessesDisplay = document.getElementById('previousGuesses');
        this.restartButton = document.getElementById('restartButton');
    }
    
    attachEventListeners() {
        this.guessButton.addEventListener('click', () => this.checkGuess());
        this.restartButton.addEventListener('click', () => this.restartGame());
        this.guessInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.checkGuess();
            }
        });
    }
    
    checkGuess() {
        if (this.gameOver) return;
        
        const userGuess = parseInt(this.guessInput.value);
        
        if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
            this.showResult('Пожалуйста, введите число от 1 до 100!', 'wrong-input');
            return;
        }
        
        this.attempts++;
        this.previousGuesses.push(userGuess);
        
        this.updateDisplay();
        
        if (userGuess === this.secretNumber) {
            this.showResult(`🎉 Поздравляю! Вы угадали число ${this.secretNumber} за ${this.attempts} попыток!`, 'correct');
            this.gameOver = true;
            this.guessButton.disabled = true;
        } else if (userGuess > this.secretNumber) {
            this.showResult('Слишком большое число! Попробуйте еще.', 'high');
        } else {
            this.showResult('Слишком маленькое число! Попробуйте еще.', 'low');
        }
        
        this.guessInput.value = '';
        this.guessInput.focus();
    }
    
    showResult(message, className) {
        this.result.textContent = message;
        this.result.className = 'result ' + className;
    }
    
    updateDisplay() {
        this.attemptsDisplay.textContent = `Попытки: ${this.attempts}`;
        this.previousGuessesDisplay.textContent = `Предыдущие попытки: ${this.previousGuesses.join(', ')}`;
    }
    
    restartGame() {
        this.secretNumber = this.generateRandomNumber();
        this.attempts = 0;
        this.previousGuesses = [];
        this.gameOver = false;
        
        this.guessInput.value = '';
        this.guessButton.disabled = false;
        this.result.textContent = '';
        this.result.className = 'result';
        this.attemptsDisplay.textContent = 'Попытки: 0';
        this.previousGuessesDisplay.textContent = '';
        
        this.guessInput.focus();
    }
}

// Запуск игры при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new GuessNumberGame();
});