// Game Module for Biology Fun Park
class GameModule {
    constructor() {
        this.currentGame = null;
        this.scores = {
            animalMatch: 0,
            plantGrowth: 0,
            bodyParts: 0,
            microbeSort: 0
        };
        this.highScores = JSON.parse(localStorage.getItem('bioGameHighScores')) || {};
        this.init();
    }

    init() {
        console.log('GameModule initialized! 🎮');
        this.loadScores();
        this.setupGameListeners();
    }

    loadScores() {
        try {
            const saved = localStorage.getItem('bioGameScores');
            if (saved) {
                this.scores = JSON.parse(saved);
            }
        } catch (e) {
            console.log('Error loading game scores:', e);
        }
    }

    saveScores() {
        try {
            localStorage.setItem('bioGameScores', JSON.stringify(this.scores));
        } catch (e) {
            console.log('Error saving game scores:', e);
        }
    }

    setupGameListeners() {
        // Game item click handlers
        document.addEventListener('click', (e) => {
            if (e.target.closest('.game-item')) {
                this.handleGameItemClick(e.target.closest('.game-item'));
            }
        });

        // Game control handlers
        document.addEventListener('click', (e) => {
            if (e.target.closest('.play-btn')) {
                this.startAnimalMatchGame();
            }
            if (e.target.closest('.reset-btn')) {
                this.resetAnimalMatchGame();
            }
            if (e.target.closest('.hint-btn')) {
                this.showGameHint();
            }
        });
    }

    handleGameItemClick(gameItem) {
        const animal = gameItem.querySelector('.animal-name')?.textContent.toLowerCase();
        if (animal && this.currentGame === 'animalMatch') {
            this.checkAnimalMatch(animal, gameItem);
        }
    }

    startAnimalMatchGame() {
        this.currentGame = 'animalMatch';
        this.currentTargetAnimal = this.getRandomAnimal();
        
        // Play target animal sound
        setTimeout(() => {
            this.playAnimalSound(this.currentTargetAnimal);
        }, 500);

        // Show notification
        this.showGameNotification(`Find the ${this.currentTargetAnimal}! Click on the picture to hear sounds.`);
    }

    getRandomAnimal() {
        const animals = ['lion', 'elephant', 'bird'];
        return animals[Math.floor(Math.random() * animals.length)];
    }

    playAnimalSound(animal) {
        if (window.soundManager) {
            window.soundManager.play(animal, 0.6);
        } else {
            // Fallback
            const sounds = {
                lion: 'https://assets.mixkit.co/sfx/preview/mixkit-lion-roar-4-112.mp3',
                elephant: 'https://assets.mixkit.co/sfx/preview/mixkit-elephant-roar-1090.mp3',
                bird: 'https://assets.mixkit.co/sfx/preview/mixkit-bird-chirping-124.mp3'
            };
            
            if (sounds[animal]) {
                const audio = new Audio(sounds[animal]);
                audio.volume = 0.6;
                audio.play().catch(e => console.log('Sound error:', e));
            }
        }
    }

    checkAnimalMatch(selectedAnimal, element) {
        if (this.currentGame !== 'animalMatch') return;

        // Play the selected animal sound
        this.playAnimalSound(selectedAnimal);

        if (selectedAnimal === this.currentTargetAnimal) {
            // Correct!
            this.scores.animalMatch++;
            this.saveScores();
            this.updateGameScoreDisplay();
            
            // Visual feedback
            if (element) {
                element.classList.add('correct');
                setTimeout(() => element.classList.remove('correct'), 1000);
            }

            // Celebration
            this.showGameNotification(`✅ Correct! That's the ${this.currentTargetAnimal}!`, 'success');
            
            if (window.soundManager) {
                window.soundManager.play('success', 0.6);
            }

            // Start new round
            setTimeout(() => {
                this.startAnimalMatchGame();
            }, 2000);
        } else {
            // Incorrect
            this.showGameNotification(`🔄 Try again! Listen for the ${this.currentTargetAnimal}.`, 'info');
            
            if (element) {
                element.classList.add('incorrect');
                setTimeout(() => element.classList.remove('incorrect'), 1000);
            }
        }
    }

    updateGameScoreDisplay() {
        const scoreElement = document.getElementById('game-score');
        if (scoreElement) {
            scoreElement.textContent = `${this.scores.animalMatch}/10`;
            
            // Animation
            scoreElement.classList.add('score-update');
            setTimeout(() => {
                scoreElement.classList.remove('score-update');
            }, 300);
        }
    }

    resetAnimalMatchGame() {
        this.scores.animalMatch = 0;
        this.saveScores();
        this.updateGameScoreDisplay();
        this.currentGame = null;
        this.showGameNotification('🔄 Game reset! Click "Play Game" to start!', 'info');
    }

    showGameHint() {
        if (this.currentGame === 'animalMatch' && this.currentTargetAnimal) {
            const hints = {
                lion: 'Hint: This animal is known as the "King of the Jungle"!',
                elephant: 'Hint: This animal has big ears and a long trunk!',
                bird: 'Hint: This animal has feathers and can fly!'
            };
            
            const hint = hints[this.currentTargetAnimal];
            if (hint) {
                this.showGameNotification(hint, 'info');
            }
        } else {
            this.showGameNotification('Start the game first by clicking "Play Game"!', 'info');
        }
    }

    showGameNotification(message, type = 'info') {
        if (window.showNotification) {
            window.showNotification(message, type);
        } else {
            // Fallback notification
            const notification = document.createElement('div');
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#F44336' : '#2196F3'};
                color: white;
                padding: 12px 24px;
                border-radius: 25px;
                z-index: 9999;
                animation: slideIn 0.3s ease, slideOut 0.3s ease 2.7s forwards;
            `;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 3000);
        }
    }

    // Additional game types can be added here
    startPlantGrowthGame() {
        this.currentGame = 'plantGrowth';
        this.showGameNotification('🌱 Plant Growth Game: Water the plant and watch it grow!', 'info');
    }

    startBodyPartsGame() {
        this.currentGame = 'bodyParts';
        this.showGameNotification('💪 Body Parts Game: Match the body parts to their names!', 'info');
    }

    startMicrobeSortGame() {
        this.currentGame = 'microbeSort';
        this.showGameNotification('🔬 Microbe Sort Game: Sort the good and bad microbes!', 'info');
    }
}

// Initialize game module
const gameModule = new GameModule();

// Export to window
window.gameModule = gameModule;

// Style for game animations
const gameStyles = document.createElement('style');
gameStyles.textContent = `
    .correct {
        animation: correctGuess 0.5s ease;
        box-shadow: 0 0 20px #4CAF50 !important;
    }
    
    .incorrect {
        animation: incorrectGuess 0.5s ease;
        box-shadow: 0 0 20px #F44336 !important;
    }
    
    .score-update {
        animation: scoreBounce 0.3s ease;
        color: #FFD700 !important;
    }
    
    @keyframes correctGuess {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    @keyframes incorrectGuess {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    @keyframes scoreBounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(gameStyles);

console.log('GameModule loaded successfully! 🎯');