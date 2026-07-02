/**
 * SoundManager - Audio system with emotion sounds & music
 * Uses Web Audio API for dynamic sound generation
 */

export class SoundManager {
  constructor(scene) {
    this.scene = scene;
    this.audioContext = null;
    this.soundVolume = 0.3;
    this.musicVolume = 0.2;
    this.isMuted = false;
    this.backgroundMusic = null;
    this.musicStartTime = 0;

    // Initialize Web Audio API
    this.initAudio();
  }

  /**
   * Initialize Web Audio API context
   */
  initAudio() {
    if (!window.AudioContext && !window.webkitAudioContext) {
      console.warn('Web Audio API not supported');
      return;
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.audioContext = new AudioContext();
  }

  /**
   * Play emotion sound based on emotion type
   */
  playEmotionSound(emotionKey) {
    if (this.isMuted || !this.audioContext) return;

    switch (emotionKey) {
      case 'HAPPY':
        this.playTone(523.25, 0.1, 'sine', 0.05); // C5
        setTimeout(() => this.playTone(659.25, 0.1, 'sine', 0.05), 50); // E5
        setTimeout(() => this.playTone(783.99, 0.15, 'sine', 0.1), 100); // G5
        break;
      case 'CALM':
        this.playTone(261.63, 0.3, 'sine', 0.1); // C4
        break;
      case 'SAD':
        this.playTone(349.23, 0.2, 'sine', 0.08); // F4
        setTimeout(() => this.playTone(329.63, 0.15, 'sine', 0.1), 100); // E4
        break;
      case 'ANGRY':
        this.playTone(164.81, 0.05, 'square', 0.02); // E3
        this.playTone(246.94, 0.05, 'square', 0.02); // B3
        break;
      case 'SCARED':
        this.playTone(880, 0.08, 'sine', 0.02); // A5
        setTimeout(() => this.playTone(659.25, 0.08, 'sine', 0.02), 40); // E5
        setTimeout(() => this.playTone(523.25, 0.1, 'sine', 0.03), 80); // C5
        break;
    }
  }

  /**
   * Play button click sound
   */
  playClickSound() {
    if (this.isMuted || !this.audioContext) return;
    this.playTone(800, 0.05, 'square', 0.02);
  }

  /**
   * Play quest completion sound
   */
  playQuestCompleteSound() {
    if (this.isMuted || !this.audioContext) return;
    // Fanfare: C5 - E5 - G5 - C6
    this.playTone(523.25, 0.15, 'sine', 0.08); // C5
    setTimeout(() => this.playTone(659.25, 0.15, 'sine', 0.08), 100); // E5
    setTimeout(() => this.playTone(783.99, 0.15, 'sine', 0.08), 200); // G5
    setTimeout(() => this.playTone(1046.5, 0.25, 'sine', 0.15), 300); // C6
  }

  /**
   * Play mini-game start sound
   */
  playGameStartSound() {
    if (this.isMuted || !this.audioContext) return;
    this.playTone(587.33, 0.1, 'sine', 0.05); // D5
    setTimeout(() => this.playTone(783.99, 0.1, 'sine', 0.05), 60); // G5
  }

  /**
   * Play mini-game end sound
   */
  playGameEndSound() {
    if (this.isMuted || !this.audioContext) return;
    this.playTone(1046.5, 0.1, 'sine', 0.05); // C6
    setTimeout(() => this.playTone(783.99, 0.1, 'sine', 0.05), 60); // G5
    setTimeout(() => this.playTone(587.33, 0.15, 'sine', 0.08), 120); // D5
  }

  /**
   * Play success sound
   */
  playSuccessSound() {
    if (this.isMuted || !this.audioContext) return;
    this.playTone(523.25, 0.1, 'sine', 0.05); // C5
    setTimeout(() => this.playTone(659.25, 0.1, 'sine', 0.05), 80); // E5
    setTimeout(() => this.playTone(783.99, 0.15, 'sine', 0.08), 160); // G5
  }

  /**
   * Play error sound
   */
  playErrorSound() {
    if (this.isMuted || !this.audioContext) return;
    this.playTone(200, 0.05, 'square', 0.02); // Low buzz
    setTimeout(() => this.playTone(150, 0.05, 'square', 0.02), 60); // Lower buzz
  }

  /**
   * Play NPC interaction sound
   */
  playNPCSound() {
    if (this.isMuted || !this.audioContext) return;
    this.playTone(440, 0.1, 'sine', 0.05); // A4
    setTimeout(() => this.playTone(554.37, 0.1, 'sine', 0.05), 80); // C#5
  }

  /**
   * Core tone generator using Web Audio API
   */
  playTone(frequency, duration, waveform = 'sine', attackTime = 0.05) {
    if (!this.audioContext) return;

    try {
      const now = this.audioContext.currentTime;
      const endTime = now + duration;

      // Create oscillator
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.type = waveform;
      oscillator.frequency.value = frequency;

      // Envelope: attack -> sustain -> release
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(this.soundVolume, now + attackTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, endTime);

      oscillator.start(now);
      oscillator.stop(endTime);
    } catch (e) {
      console.warn('Error playing tone:', e);
    }
  }

  /**
   * Start background music (looping ambient music)
   */
  startBackgroundMusic(tempo = 'world') {
    if (this.isMuted || !this.audioContext) return;

    // Stop existing music if playing
    if (this.backgroundMusicTimeout) {
      clearTimeout(this.backgroundMusicTimeout);
    }

    const melodies = {
      menu: [
        { freq: 261.63, dur: 0.4 }, // C4
        { freq: 329.63, dur: 0.4 }, // E4
        { freq: 392.0, dur: 0.8 },  // G4
        { freq: 329.63, dur: 0.4 }, // E4
        { freq: 392.0, dur: 0.8 },  // G4
      ],
      world: [
        { freq: 293.66, dur: 0.3 }, // D4
        { freq: 329.63, dur: 0.3 }, // E4
        { freq: 392.0, dur: 0.6 },  // G4
        { freq: 440.0, dur: 0.3 },  // A4
        { freq: 392.0, dur: 0.3 },  // G4
        { freq: 329.63, dur: 0.6 }, // E4
      ]
    };

    const melody = melodies[tempo] || melodies.world;
    this.playMelodyLoop(melody);
  }

  /**
   * Play melody in loop
   */
  playMelodyLoop(melody) {
    let totalTime = 0;

    const playNextNote = (index) => {
      if (index >= melody.length) {
        // Restart loop
        this.backgroundMusicTimeout = setTimeout(
          () => this.playMelodyLoop(melody),
          300
        );
        return;
      }

      const note = melody[index];
      setTimeout(() => {
        this.playTone(note.freq, note.dur, 'sine', 0.1);
      }, totalTime * 1000);

      totalTime += note.dur;
      playNextNote(index + 1);
    };

    playNextNote(0);
  }

  /**
   * Stop background music
   */
  stopBackgroundMusic() {
    if (this.backgroundMusicTimeout) {
      clearTimeout(this.backgroundMusicTimeout);
    }
  }

  /**
   * Toggle mute
   */
  toggleMute() {
    this.isMuted = !this.isMuted;
    return !this.isMuted;
  }

  /**
   * Set sound volume (0-1)
   */
  setSoundVolume(volume) {
    this.soundVolume = Math.max(0, Math.min(1, volume));
  }

  /**
   * Set music volume (0-1)
   */
  setMusicVolume(volume) {
    this.musicVolume = Math.max(0, Math.min(1, volume));
  }
}
