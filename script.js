// ===== GLOBAL STATE =====
const AppState = {
    soundEnabled: true,
    musicEnabled: true,
    highContrast: false,
    currentProgress: {
        animals: 75,
        plants: 45,
        body: 30,
        microbes: 60
    },
    gameScore: 0,
    achievements: ['Explorer', 'Gardener', 'Animal Friend', 'Brainiac'],
    lastCelebration: null,
    musicIcon: null,
    soundIcon: null
};

// ===== AUDIO ELEMENTS =====
const audioElements = {
    clickSound: document.getElementById('click-sound'),
    successSound: document.getElementById('success-sound'),
    celebrationSound: document.getElementById('celebration-sound'),
    animalSound: document.getElementById('animal-sound'),
    backgroundMusic: document.getElementById('background-music')
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('Biology Fun Park initialized! 🎉');
    
    // Set up audio elements
    if (audioElements.backgroundMusic) {
        audioElements.backgroundMusic.volume = 0.3;
    }
    
    if (audioElements.clickSound) {
        audioElements.clickSound.volume = 0.5;
    }
    
    if (audioElements.successSound) {
        audioElements.successSound.volume = 0.6;
    }
    
    if (audioElements.celebrationSound) {
        audioElements.celebrationSound.volume = 0.7;
    }
    
    if (audioElements.animalSound) {
        audioElements.animalSound.volume = 0.6;
    }
    
    // Load saved preferences
    loadPreferences();
    
    // Initialize icons
    AppState.musicIcon = document.getElementById('music-icon');
    AppState.soundIcon = document.getElementById('sound-icon');
    
    // Update icon states
    updateControlIcons();
    
    // Show welcome popup
    setTimeout(() => {
        if (!sessionStorage.getItem('welcomeShown')) {
            showWelcomePopup();
        }
    }, 500);
    
    // Add click sounds to all buttons
    document.querySelectorAll('button, .clickable, .topic-card, .game-item').forEach(element => {
        element.addEventListener('click', function(e) {
            if (AppState.soundEnabled && audioElements.clickSound) {
                audioElements.clickSound.currentTime = 0;
                audioElements.clickSound.play().catch(e => console.log('Click sound error:', e));
            }
        });
    });
    
    // Add hover sounds
    document.querySelectorAll('button, .topic-card, .game-item').forEach(element => {
        element.addEventListener('mouseenter', function() {
            if (AppState.soundEnabled) {
                // Play a subtle hover sound
                const hoverSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3');
                hoverSound.volume = 0.2;
                hoverSound.play().catch(e => console.log('Hover sound error:', e));
            }
        });
    });
    
    console.log('All systems ready! 🚀');
});

// ===== PREFERENCE MANAGEMENT =====
function loadPreferences() {
    try {
        const savedSound = localStorage.getItem('bioSoundEnabled');
        const savedMusic = localStorage.getItem('bioMusicEnabled');
        const savedContrast = localStorage.getItem('bioHighContrast');
        
        if (savedSound !== null) AppState.soundEnabled = savedSound === 'true';
        if (savedMusic !== null) AppState.musicEnabled = savedMusic === 'true';
        if (savedContrast === 'true') {
            AppState.highContrast = true;
            document.body.classList.add('high-contrast');
        }
    } catch (e) {
        console.log('Error loading preferences:', e);
    }
}

function savePreferences() {
    try {
        localStorage.setItem('bioSoundEnabled', AppState.soundEnabled);
        localStorage.setItem('bioMusicEnabled', AppState.musicEnabled);
        localStorage.setItem('bioHighContrast', AppState.highContrast);
    } catch (e) {
        console.log('Error saving preferences:', e);
    }
}

// ===== AUDIO CONTROLS =====
function toggleMusic() {
    AppState.musicEnabled = !AppState.musicEnabled;
    
    if (audioElements.backgroundMusic) {
        if (AppState.musicEnabled) {
            audioElements.backgroundMusic.play().catch(e => {
                console.log('Music play failed:', e);
                showNotification('Click anywhere to enable music!', 'info');
            });
            showNotification('🎵 Music enabled!');
        } else {
            audioElements.backgroundMusic.pause();
            showNotification('🔇 Music muted');
        }
    }
    
    updateControlIcons();
    savePreferences();
}

function toggleSound() {
    AppState.soundEnabled = !AppState.soundEnabled;
    
    if (AppState.soundEnabled) {
        showNotification('🔊 Sounds enabled!');
    } else {
        showNotification('🔇 Sounds muted');
    }
    
    updateControlIcons();
    savePreferences();
}

function updateControlIcons() {
    if (AppState.musicIcon) {
        AppState.musicIcon.className = AppState.musicEnabled ? 'fas fa-music' : 'fas fa-volume-mute';
    }
    
    if (AppState.soundIcon) {
        AppState.soundIcon.className = AppState.soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-off';
    }
    
    // Update tooltips
    document.querySelectorAll('.music-toggle .control-tooltip').forEach(tooltip => {
        tooltip.textContent = AppState.musicEnabled ? 'Music: ON' : 'Music: OFF';
    });
    
    document.querySelectorAll('.sound-toggle .control-tooltip').forEach(tooltip => {
        tooltip.textContent = AppState.soundEnabled ? 'Sounds: ON' : 'Sounds: OFF';
    });
}

// ===== SOUND FUNCTIONS =====
function playClickSound() {
    if (!AppState.soundEnabled || !audioElements.clickSound) return;
    
    try {
        audioElements.clickSound.currentTime = 0;
        audioElements.clickSound.play();
    } catch (e) {
        console.log('Click sound error:', e);
    }
}

function playSuccessSound() {
    if (!AppState.soundEnabled || !audioElements.successSound) return;
    
    try {
        audioElements.successSound.currentTime = 0;
        audioElements.successSound.play();
    } catch (e) {
        console.log('Success sound error:', e);
    }
}

function playCelebrationSound() {
    if (!AppState.soundEnabled || !audioElements.celebrationSound) return;
    
    try {
        audioElements.celebrationSound.currentTime = 0;
        audioElements.celebrationSound.play();
    } catch (e) {
        console.log('Celebration sound error:', e);
    }
}

function playAnimalSound() {
    if (!AppState.soundEnabled || !audioElements.animalSound) return;
    
    try {
        audioElements.animalSound.currentTime = 0;
        audioElements.animalSound.play();
    } catch (e) {
        console.log('Animal sound error:', e);
    }
}

function playTestSound() {
    playClickSound();
    showNotification('✅ Sound test successful!', 'success');
}

// ===== WELCOME POPUP =====
function showWelcomePopup() {
    const popup = document.getElementById('welcomePopup');
    if (popup) {
        popup.style.display = 'flex';
    }
}

function closeWelcomePopup() {
    const popup = document.getElementById('welcomePopup');
    if (popup) {
        popup.style.display = 'none';
        sessionStorage.setItem('welcomeShown', 'true');
        
        // Try to start music
        if (AppState.musicEnabled && audioElements.backgroundMusic) {
            audioElements.backgroundMusic.play().catch(e => {
                console.log('Autoplay blocked:', e);
                showNotification('Click anywhere to enable music!', 'info');
            });
        }
        
        playSuccessSound();
        showNotification('🎉 Welcome to Biology Fun Park!', 'success');
    }
}

// ===== TOPIC NAVIGATION =====
function navigateToTopic(topic) {
    playClickSound();
    
    const topicNames = {
        animals: 'Animal Adventures',
        plants: 'Plant Playground',
        body: 'My Amazing Body',
        microbes: 'Tiny World Explorers'
    };
    
    showLoading(`🚀 Launching ${topicNames[topic]}...`);
    
    // Simulate loading
    setTimeout(() => {
        hideLoading();
        showTopicPreview(topic);
    }, 1500);
}

function showLoading(message) {
    const loading = document.createElement('div');
    loading.className = 'loading-overlay';
    loading.innerHTML = `
        <div class="loading-content">
            <div class="loading-spinner"></div>
            <div class="loading-text">${message}</div>
            <div class="loading-progress">
                <div class="loading-bar"></div>
            </div>
        </div>
    `;
    
    document.body.appendChild(loading);
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        }
        .loading-content {
            text-align: center;
            color: white;
        }
        .loading-spinner {
            width: 80px;
            height: 80px;
            border: 5px solid rgba(255, 255, 255, 0.1);
            border-top: 5px solid var(--primary-green);
            border-radius: 50%;
            margin: 0 auto 20px;
            animation: spin 1s linear infinite;
        }
        .loading-text {
            font-size: 1.5rem;
            margin-bottom: 20px;
            font-family: var(--font-heading);
        }
        .loading-progress {
            width: 300px;
            height: 10px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 5px;
            overflow: hidden;
        }
        .loading-bar {
            height: 100%;
            background: linear-gradient(90deg, var(--primary-green), var(--primary-blue));
            width: 0%;
            animation: loadProgress 1.5s ease-in-out;
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        @keyframes loadProgress {
            0% { width: 0%; }
            100% { width: 100%; }
        }
    `;
    document.head.appendChild(style);
}

function hideLoading() {
    const loading = document.querySelector('.loading-overlay');
    const style = document.querySelector('style');
    if (loading) loading.remove();
    if (style) style.remove();
}

function showTopicPreview(topic) {
    playSuccessSound();
    
    const topicInfo = {
        animals: {
            title: '🐾 Animal Adventures',
            fact: 'Did you know? A lion\'s roar can be heard up to 8 kilometers away!',
            activities: ['Animal Sound Matching', 'Habitat Explorer', 'Food Chain Game']
        },
        plants: {
            title: '🌱 Plant Playground',
            fact: 'Did you know? Some bamboo plants can grow 91 cm in just one day!',
            activities: ['Virtual Garden', 'Photosynthesis Simulator', 'Flower Parts Quiz']
        },
        body: {
            title: '💪 My Amazing Body',
            fact: 'Did you know? Your brain uses about 20% of your body\'s energy!',
            activities: ['Body Parts Puzzle', 'Heartbeat Monitor', 'Digestive System Journey']
        },
        microbes: {
            title: '🔬 Tiny World Explorers',
            fact: 'Did you know? There are more bacteria in your mouth than people on Earth!',
            activities: ['Virtual Microscope', 'Germ Buster Game', 'Microbe Sorting']
        }
    };
    
    const info = topicInfo[topic];
    
    showNotification(`🎉 Welcome to ${info.title}! ${info.fact}`, 'success');
    
    // Show activities in a notification
    setTimeout(() => {
        showNotification(`Activities available: ${info.activities.join(', ')}`, 'info');
    }, 2000);
}

// ===== SOUND FUNCTIONS FOR BUTTONS =====
function playWelcomeSound() {
    playClickSound();
    showNotification('👋 Hi there! Let\'s learn together!', 'info');
}

function playAnimalSound(event) {
    if (event) event.stopPropagation();
    
    if (!AppState.soundEnabled) return;
    
    const animalSounds = [
        'https://assets.mixkit.co/sfx/preview/mixkit-lion-roar-4-112.mp3',
        'https://assets.mixkit.co/sfx/preview/mixkit-monkey-little-55.mp3',
        'https://assets.mixkit.co/sfx/preview/mixkit-dog-barking-twice-1.mp3',
        'https://assets.mixkit.co/sfx/preview/mixkit-bird-chirping-124.mp3'
    ];
    
    const randomSound = animalSounds[Math.floor(Math.random() * animalSounds.length)];
    
    try {
        const audio = new Audio(randomSound);
        audio.volume = 0.6;
        audio.play();
        showNotification('🦁 Listen to that animal!', 'info');
    } catch (e) {
        console.log('Animal sound error:', e);
    }
}

function playPlantSound(event) {
    if (event) event.stopPropagation();
    
    if (!AppState.soundEnabled) return;
    
    try {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-wind-in-the-leaves-1325.mp3');
        audio.volume = 0.4;
        audio.play();
        showNotification('🌱 Plants make the air fresh!', 'info');
    } catch (e) {
        console.log('Plant sound error:', e);
    }
}

function playBodySound(event) {
    if (event) event.stopPropagation();
    
    if (!AppState.soundEnabled) return;
    
    try {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-heartbeat-1186.mp3');
        audio.volume = 0.5;
        audio.play();
        showNotification('❤️ That\'s a healthy heartbeat!', 'info');
    } catch (e) {
        console.log('Body sound error:', e);
    }
}

function playMicrobeSound(event) {
    if (event) event.stopPropagation();
    
    if (!AppState.soundEnabled) return;
    
    try {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-science-fiction-microbe-907.mp3');
        audio.volume = 0.5;
        audio.play();
        showNotification('🔬 Discovering tiny microbes!', 'info');
    } catch (e) {
        console.log('Microbe sound error:', e);
    }
}

// ===== GAME FUNCTIONS =====
let gameState = {
    score: 0,
    currentAnimal: null,
    attempts: 0
};

const gameSounds = {
    lion: 'https://assets.mixkit.co/sfx/preview/mixkit-lion-roar-4-112.mp3',
    elephant: 'https://assets.mixkit.co/sfx/preview/mixkit-elephant-roar-1090.mp3',
    bird: 'https://assets.mixkit.co/sfx/preview/mixkit-bird-chirping-124.mp3'
};

function playGameSound(animal, element) {
    if (!AppState.soundEnabled) return;
    
    try {
        const audio = new Audio(gameSounds[animal]);
        audio.volume = 0.6;
        audio.play();
        
        // Visual feedback
        if (element) {
            element.classList.add('animate__animated', 'animate__pulse');
            setTimeout(() => {
                element.classList.remove('animate__animated', 'animate__pulse');
            }, 300);
        }
        
        // Update score if this is the correct animal in the game
        if (gameState.currentAnimal === animal) {
            gameState.score++;
            updateGameScore();
            playSuccessSound();
            showNotification(`✅ Correct! You identified the ${animal}!`, 'success');
            
            // Pick new animal
            setTimeout(() => {
                startGame();
            }, 1500);
        } else {
            gameState.attempts++;
            showNotification(`🔄 Try again! Listen carefully to the sound.`, 'info');
        }
    } catch (e) {
        console.log('Game sound error:', e);
    }
}

function startGame() {
    playClickSound();
    
    const animals = Object.keys(gameSounds);
    gameState.currentAnimal = animals[Math.floor(Math.random() * animals.length)];
    gameState.attempts = 0;
    
    showNotification(`🎮 Game started! Find the ${gameState.currentAnimal}!`, 'info');
    
    // Play the target sound
    setTimeout(() => {
        if (AppState.soundEnabled) {
            const audio = new Audio(gameSounds[gameState.currentAnimal]);
            audio.volume = 0.6;
            audio.play();
        }
    }, 1000);
}

function showGameHint() {
    playClickSound();
    
    if (gameState.currentAnimal) {
        const hints = {
            lion: 'Hint: This animal is known as the king of the jungle!',
            elephant: 'Hint: This animal has a very long trunk!',
            bird: 'Hint: This animal can fly and has feathers!'
        };
        
        showNotification(hints[gameState.currentAnimal] || 'Listen carefully to the sound!', 'info');
    } else {
        showNotification('Start the game first by clicking "Play Game"!', 'info');
    }
}

function resetGame() {
    playClickSound();
    
    gameState = {
        score: 0,
        currentAnimal: null,
        attempts: 0
    };
    
    updateGameScore();
    showNotification('🔄 Game reset! Ready to play again?', 'info');
}

function updateGameScore() {
    const scoreElement = document.getElementById('game-score');
    if (scoreElement) {
        scoreElement.textContent = `${gameState.score}/3`;
        
        // Add animation
        scoreElement.classList.add('animate__animated', 'animate__bounce');
        setTimeout(() => {
            scoreElement.classList.remove('animate__animated', 'animate__bounce');
        }, 300);
    }
}

// ===== PROGRESS & ACHIEVEMENTS =====
function celebrateProgress() {
    playClickSound();
    playCelebrationSound();
    
    const overlay = document.getElementById('celebration-overlay');
    if (overlay) {
        overlay.style.display = 'flex';
        
        // Trigger confetti
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
        
        // More confetti
        setTimeout(() => {
            confetti({
                particleCount: 100,
                angle: 60,
                spread: 55,
                origin: { x: 0 }
            });
        }, 250);
        
        setTimeout(() => {
            confetti({
                particleCount: 100,
                angle: 120,
                spread: 55,
                origin: { x: 1 }
            });
        }, 500);
    }
    
    AppState.lastCelebration = new Date();
    showNotification('🎉 Celebration time! You\'re doing amazing!', 'success');
}

function closeCelebration() {
    const overlay = document.getElementById('celebration-overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
    playClickSound();
}

// ===== ACCESSIBILITY =====
function toggleAccessibility() {
    AppState.highContrast = !AppState.highContrast;
    
    if (AppState.highContrast) {
        document.body.classList.add('high-contrast');
        showNotification('👁️ High contrast mode enabled', 'info');
    } else {
        document.body.classList.remove('high-contrast');
        showNotification('🌈 Regular colors restored', 'info');
    }
    
    savePreferences();
}

// ===== UI HELPERS =====
function showNotification(message, type = 'info') {
    const container = document.getElementById('notification-container') || createNotificationContainer();
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    // Add icon based on type
    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '❌';
    if (type === 'warning') icon = '⚠️';
    
    notification.innerHTML = `
        <span class="notification-icon">${icon}</span>
        <span class="notification-text">${message}</span>
    `;
    
    // Add type-specific styling
    if (type === 'success') {
        notification.style.background = 'linear-gradient(45deg, var(--primary-green), var(--primary-blue))';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(45deg, var(--body-color), #FF6B6B)';
    } else if (type === 'warning') {
        notification.style.background = 'linear-gradient(45deg, var(--primary-yellow), #FF9500)';
    }
    
    container.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 3000);
}

function createNotificationContainer() {
    const container = document.createElement('div');
    container.id = 'notification-container';
    container.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
    `;
    document.body.appendChild(container);
    return container;
}

function showHint() {
    const hints = [
        "💡 Tip: Click on the animal pictures to hear their sounds!",
        "💡 Tip: Complete activities to make your progress garden grow!",
        "💡 Tip: Try the Animal Sound Match game for quick fun!",
        "💡 Tip: Each topic has different games and activities!",
        "💡 Tip: Don't forget to celebrate your progress with confetti!",
        "💡 Tip: Use the sound and music buttons to adjust audio!",
        "💡 Tip: Try high contrast mode for better visibility!"
    ];
    
    const randomHint = hints[Math.floor(Math.random() * hints.length)];
    showNotification(randomHint, 'info');
    playClickSound();
}

// ===== FOOTER FUNCTIONS =====
function showParentGuide(event) {
    if (event) event.preventDefault();
    playClickSound();
    showNotification('📚 Parent guide: Help your child explore biology safely!', 'info');
}

function showTeacherResources(event) {
    if (event) event.preventDefault();
    playClickSound();
    showNotification('👩‍🏫 Teacher resources: Lesson plans and activity guides!', 'info');
}

function showSafetyInfo(event) {
    if (event) event.preventDefault();
    playClickSound();
    showNotification('🛡️ Safety guide: All content is child-safe and educational!', 'info');
}

function showPrintableActivities(event) {
    if (event) event.preventDefault();
    playClickSound();
    showNotification('🖨️ Printable activities: Worksheets and coloring pages!', 'info');
}

function showAnimalFacts(event) {
    if (event) event.preventDefault();
    playClickSound();
    const facts = [
        "🐘 Elephants can recognize themselves in mirrors!",
        "🦁 Lions sleep for 20 hours a day!",
        "🐬 Dolphins have names for each other!",
        "🐧 Penguins propose with pebbles!"
    ];
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    showNotification(randomFact, 'info');
}

function showPlantFacts(event) {
    if (event) event.preventDefault();
    playClickSound();
    const facts = [
        "🌻 Sunflowers follow the sun across the sky!",
        "🌵 Cacti can survive for years without rain!",
        "🍄 Mushrooms are more closely related to animals than plants!",
        "🎋 Bamboo is the fastest growing plant on Earth!"
    ];
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    showNotification(randomFact, 'info');
}

function showBodyFacts(event) {
    if (event) event.preventDefault();
    playClickSound();
    const facts = [
        "💪 Your nose can remember 50,000 different scents!",
        "👀 Your eyes can distinguish about 10 million different colors!",
        "🧠 Your brain generates about 12-25 watts of electricity!",
        "❤️ Your heart beats about 100,000 times a day!"
    ];
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    showNotification(randomFact, 'info');
}

function showMicrobeFacts(event) {
    if (event) event.preventDefault();
    playClickSound();
    const facts = [
        "🦠 There are more microbes in your body than human cells!",
        "🧫 Some bacteria can survive in space!",
        "🦠 The largest virus is bigger than some bacteria!",
        "🧬 Microbes have been on Earth for 3.5 billion years!"
    ];
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    showNotification(randomFact, 'info');
}

function showPrivacyPolicy(event) {
    if (event) event.preventDefault();
    playClickSound();
    showNotification('🔒 Privacy: We don\'t collect any personal data!', 'info');
}

function showTerms(event) {
    if (event) event.preventDefault();
    playClickSound();
    showNotification('📄 Terms: Educational use only, free for all!', 'info');
}

function showAbout(event) {
    if (event) event.preventDefault();
    playClickSound();
    showNotification('ℹ️ About: Making biology fun since 2024!', 'info');
}

function showCredits(event) {
    if (event) event.preventDefault();
    playClickSound();
    showNotification('🙏 Credits: Images from Unsplash, sounds from Mixkit!', 'info');
}

function playSocialSound() {
    playClickSound();
}

// ===== WINDOW FUNCTIONS =====
// Make functions available globally
window.toggleMusic = toggleMusic;
window.toggleSound = toggleSound;
window.toggleAccessibility = toggleAccessibility;
window.playTestSound = playTestSound;
window.closeWelcomePopup = closeWelcomePopup;
window.navigateToTopic = navigateToTopic;
window.playWelcomeSound = playWelcomeSound;
window.playAnimalSound = playAnimalSound;
window.playPlantSound = playPlantSound;
window.playBodySound = playBodySound;
window.playMicrobeSound = playMicrobeSound;
window.playClickSound = playClickSound;
window.playGameSound = playGameSound;
window.startGame = startGame;
window.showGameHint = showGameHint;
window.resetGame = resetGame;
window.celebrateProgress = celebrateProgress;
window.closeCelebration = closeCelebration;
window.showHint = showHint;
window.showParentGuide = showParentGuide;
window.showTeacherResources = showTeacherResources;
window.showSafetyInfo = showSafetyInfo;
window.showPrintableActivities = showPrintableActivities;
window.showAnimalFacts = showAnimalFacts;
window.showPlantFacts = showPlantFacts;
window.showBodyFacts = showBodyFacts;
window.showMicrobeFacts = showMicrobeFacts;
window.showPrivacyPolicy = showPrivacyPolicy;
window.showTerms = showTerms;
window.showAbout = showAbout;
window.showCredits = showCredits;
window.playSocialSound = playSocialSound;

// ===== AUTOPLAY HANDLING =====
// Enable audio on first user interaction
document.addEventListener('click', function initAudioOnClick() {
    if (AppState.musicEnabled && audioElements.backgroundMusic) {
        audioElements.backgroundMusic.play().catch(e => {
            console.log('Autoplay blocked, waiting for user interaction');
        });
    }
    
    // Remove this listener after first click
    document.removeEventListener('click', initAudioOnClick);
});

// Also enable on key press
document.addEventListener('keydown', function initAudioOnKey() {
    if (AppState.musicEnabled && audioElements.backgroundMusic) {
        audioElements.backgroundMusic.play().catch(e => {
            console.log('Autoplay blocked by key press');
        });
    }
    
    // Remove this listener after first key press
    document.removeEventListener('keydown', initAudioOnKey);
});