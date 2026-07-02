/**
 * EmotionManager - Gestiona emoțiile și starea lui Eli
 * 🎭 5 emoții cu sistemu de stats complet
 */

export const EMOTIONS = {
  HAPPY: {
    key: 'HAPPY',
    emoji: '😊',
    color: 0xffeb3b,
    energy: 100,
    name: 'Vesel'
  },
  CALM: {
    key: 'CALM',
    emoji: '😌',
    color: 0x4caf50,
    energy: 60,
    name: 'Calm'
  },
  SAD: {
    key: 'SAD',
    emoji: '😢',
    color: 0x2196f3,
    energy: 30,
    name: 'Trist'
  },
  ANGRY: {
    key: 'ANGRY',
    emoji: '😠',
    color: 0xf44336,
    energy: 70,
    name: 'Supărat'
  },
  SCARED: {
    key: 'SCARED',
    emoji: '😨',
    color: 0x9c27b0,
    energy: 20,
    name: 'Speriat'
  }
};

export class EmotionManager {
  constructor(scene) {
    this.scene = scene;
    
    // Current state
    this.emotion = EMOTIONS.HAPPY;
    this.happiness = 70;      // 0-100
    this.energy = 80;         // 0-100
    this.stress = 30;         // 0-100
    this.health = 90;         // 0-100
    this.playTime = 0;        // seconds
    
    // Tracking
    this.emotionHistory = ['HAPPY'];
    this.zonesVisited = {};
    this.lastEmotionChange = 0;
  }

  /**
   * Schimbă emoția lui Eli
   */
  changeEmotion(newEmotionKey) {
    const newEmotion = EMOTIONS[newEmotionKey];
    if (!newEmotion) return;

    this.emotion = newEmotion;
    this.lastEmotionChange = Date.now();
    this.emotionHistory.push(newEmotionKey);

    console.log(`🎭 Eli e acum ${this.emotion.name} ${this.emotion.emoji}`);
    
    return this.emotion;
  }

  /**
   * Update stats pe baza emoției curente
   */
  updateStats(deltaTime) {
    // Decay energy over time
    this.energy = Math.max(0, this.energy - 0.1 * deltaTime / 100);
    
    // Stress affects health
    if (this.stress > 70) {
      this.health = Math.max(0, this.health - 0.05 * deltaTime / 100);
    }

    // Happy state increases happiness
    if (this.emotion.key === 'HAPPY') {
      this.happiness = Math.min(100, this.happiness + 0.2 * deltaTime / 100);
      this.stress = Math.max(0, this.stress - 0.1 * deltaTime / 100);
    }

    // Stressed states
    if (this.emotion.key === 'ANGRY' || this.emotion.key === 'SCARED') {
      this.stress = Math.min(100, this.stress + 0.15 * deltaTime / 100);
      this.happiness = Math.max(0, this.happiness - 0.1 * deltaTime / 100);
    }

    // Sad state
    if (this.emotion.key === 'SAD') {
      this.energy = Math.max(0, this.energy - 0.15 * deltaTime / 100);
      this.happiness = Math.max(0, this.happiness - 0.05 * deltaTime / 100);
    }

    // Calm state
    if (this.emotion.key === 'CALM') {
      this.stress = Math.max(0, this.stress - 0.2 * deltaTime / 100);
      this.energy = Math.min(100, this.energy + 0.1 * deltaTime / 100);
      this.health = Math.min(100, this.health + 0.05 * deltaTime / 100);
    }

    // Clamp values
    this.happiness = Math.max(0, Math.min(100, this.happiness));
    this.energy = Math.max(0, Math.min(100, this.energy));
    this.stress = Math.max(0, Math.min(100, this.stress));
    this.health = Math.max(0, Math.min(100, this.health));
  }

  /**
   * Determina emoția pe baza stats
   */
  getAutomaticEmotion() {
    // Very stressed → Scared or Angry
    if (this.stress > 80) {
      return this.energy < 50 ? 'SCARED' : 'ANGRY';
    }

    // Low energy → Sad
    if (this.energy < 30) {
      return 'SAD';
    }

    // High stress, medium energy → Angry
    if (this.stress > 60 && this.energy > 50) {
      return 'ANGRY';
    }

    // Low stress → Happy or Calm
    if (this.stress < 40) {
      return this.energy > 60 ? 'HAPPY' : 'CALM';
    }

    // Default
    return 'CALM';
  }

  /**
   * Aplică efect din zone
   */
  applyZoneEffect(zoneName) {
    this.zonesVisited[zoneName] = (this.zonesVisited[zoneName] || 0) + 1;

    switch (zoneName) {
      case 'HAPPY_ZONE':
        this.happiness = Math.min(100, this.happiness + 20);
        this.stress = Math.max(0, this.stress - 10);
        this.energy = Math.min(100, this.energy + 5);
        this.changeEmotion('HAPPY');
        break;

      case 'CALM_ZONE':
        this.stress = Math.max(0, this.stress - 25);
        this.health = Math.min(100, this.health + 15);
        this.energy = Math.min(100, this.energy + 10);
        this.changeEmotion('CALM');
        break;

      case 'SAD_ZONE':
        this.happiness = Math.max(0, this.happiness - 15);
        this.energy = Math.max(0, this.energy - 10);
        this.changeEmotion('SAD');
        break;

      case 'ANGRY_ZONE':
        this.stress = Math.min(100, this.stress + 20);
        this.energy = Math.min(100, this.energy + 15);
        this.changeEmotion('ANGRY');
        break;

      case 'SCARED_ZONE':
        this.stress = Math.min(100, this.stress + 30);
        this.energy = Math.max(0, this.energy - 20);
        this.changeEmotion('SCARED');
        break;
    }
  }

  /**
   * Get current emotion color
   */
  getEmotionColor() {
    return this.emotion.color;
  }

  /**
   * Get stats snapshot
   */
  getStats() {
    return {
      emotion: this.emotion.key,
      emoji: this.emotion.emoji,
      happiness: Math.round(this.happiness),
      energy: Math.round(this.energy),
      stress: Math.round(this.stress),
      health: Math.round(this.health)
    };
  }

  /**
   * Get status bar color (red = bad, green = good)
   */
  getHealthColor() {
    if (this.health > 70) return 0x4caf50; // Green
    if (this.health > 40) return 0xffc107; // Yellow
    return 0xf44336; // Red
  }

  /**
   * Reset to default
   */
  reset() {
    this.emotion = EMOTIONS.HAPPY;
    this.happiness = 70;
    this.energy = 80;
    this.stress = 30;
    this.health = 90;
    this.emotionHistory = ['HAPPY'];
    this.zonesVisited = {};
  }
}
