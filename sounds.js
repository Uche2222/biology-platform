// Sound Manager for Biology Fun Park
class SoundManager {
    constructor() {
        this.sounds = new Map();
        this.isEnabled = true;
        this.volume = 0.7;
        this.loadBasicSounds();
    }

    loadBasicSounds() {
        // Load essential sounds
        const soundUrls = {
            click: 'https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3',
            success: 'https://assets.mixkit.co/sfx/preview/mixkit-correct-answer-tone-2870.mp3',
            celebration: 'https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3',
            error: 'https://assets.mixkit.co/sfx/preview/mixkit-wrong-answer-fail-notification-946.mp3',
            hover: 'https://assets.mixkit.co/sfx/preview/mixkit-software-interface-start-2574.mp3',
            lion: 'https://assets.mixkit.co/sfx/preview/mixkit-lion-roar-4-112.mp3',
            elephant: 'https://assets.mixkit.co/sfx/preview/mixkit-elephant-roar-1090.mp3',
            bird: 'https://assets.mixkit.co/sfx/preview/mixkit-bird-chirping-124.mp3',
            monkey: 'https://assets.mixkit.co/sfx/preview/mixkit-monkey-little-55.mp3',
            dog: 'https://assets.mixkit.co/sfx/preview/mixkit-dog-barking-twice-1.mp3',
            heartbeat: 'https://assets.mixkit.co/sfx/preview/mixkit-heartbeat-1186.mp3',
            wind: 'https://assets.mixkit.co/sfx/preview/mixkit-wind-in-the-leaves-1325.mp3',
            microbe: 'https://assets.mixkit.co/sfx/preview/mixkit-science-fiction-microbe-907.mp3',
            laugh: 'https://assets.mixkit.co/sfx/preview/mixkit-cartoon-cute-laugh-400.mp3'
        };

        // Preload sounds
        Object.entries(soundUrls).forEach(([name, url]) => {
            this.preloadSound(name, url);
        });

        console.log('SoundManager: Loaded', this.sounds.size, 'sounds');
    }

    preloadSound(name, url) {
        const audio = new Audio();
        audio.src = url;
        audio.preload = 'auto';
        audio.volume = this.volume;
        this.sounds.set(name, audio);
    }

    play(name, customVolume = null) {
        if (!this.isEnabled) return null;
        
        const sound = this.sounds.get(name);
        if (sound) {
            try {
                sound.currentTime = 0;
                if (customVolume !== null) {
                    sound.volume = customVolume;
                }
                const playPromise = sound.play();
                
                if (playPromise !== undefined) {
                    playPromise.catch(error => {
                        console.log('Sound play failed:', name, error);
                    });
                }
                
                return sound;
            } catch (error) {
                console.log('Sound error:', name, error);
                return null;
            }
        } else {
            // If sound not preloaded, create and play it
            console.log('Sound not preloaded, loading:', name);
            return this.playDirect(name);
        }
    }

    playDirect(name, customVolume = null) {
        if (!this.isEnabled) return null;
        
        const soundUrls = {
            click: 'https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3',
            success: 'https://assets.mixkit.co/sfx/preview/mixkit-correct-answer-tone-2870.mp3',
            celebration: 'https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3',
            error: 'https://assets.mixkit.co/sfx/preview/mixkit-wrong-answer-fail-notification-946.mp3',
            hover: 'https://assets.mixkit.co/sfx/preview/mixkit-software-interface-start-2574.mp3',
            lion: 'https://assets.mixkit.co/sfx/preview/mixkit-lion-roar-4-112.mp3',
            elephant: 'https://assets.mixkit.co/sfx/preview/mixkit-elephant-roar-1090.mp3',
            bird: 'https://assets.mixkit.co/sfx/preview/mixkit-bird-chirping-124.mp3',
            monkey: 'https://assets.mixkit.co/sfx/preview/mixkit-monkey-little-55.mp3',
            dog: 'https://assets.mixkit.co/sfx/preview/mixkit-dog-barking-twice-1.mp3',
            heartbeat: 'https://assets.mixkit.co/sfx/preview/mixkit-heartbeat-1186.mp3',
            wind: 'https://assets.mixkit.co/sfx/preview/mixkit-wind-in-the-leaves-1325.mp3',
            microbe: 'https://assets.mixkit.co/sfx/preview/mixkit-science-fiction-microbe-907.mp3',
            laugh: 'https://assets.mixkit.co/sfx/preview/mixkit-cartoon-cute-laugh-400.mp3'
        };

        const url = soundUrls[name];
        if (!url) {
            console.log('Sound not found:', name);
            return null;
        }

        try {
            const audio = new Audio(url);
            audio.volume = customVolume !== null ? customVolume : this.volume;
            const playPromise = audio.play();
            
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log('Direct sound play failed:', name, error);
                });
            }
            
            return audio;
        } catch (error) {
            console.log('Direct sound error:', name, error);
            return null;
        }
    }

    toggle() {
        this.isEnabled = !this.isEnabled;
        return this.isEnabled;
    }

    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
        // Update volume for all preloaded sounds
        this.sounds.forEach(sound => {
            sound.volume = this.volume;
        });
    }

    stopAll() {
        this.sounds.forEach(sound => {
            sound.pause();
            sound.currentTime = 0;
        });
    }

    getRandomAnimalSound() {
        const animalSounds = ['lion', 'elephant', 'bird', 'monkey', 'dog'];
        const randomSound = animalSounds[Math.floor(Math.random() * animalSounds.length)];
        return this.play(randomSound);
    }
}

// Initialize global sound manager
const soundManager = new SoundManager();

// Export for use in other scripts
window.soundManager = soundManager;

console.log('SoundManager initialized! 🔊');