/**
 * UIManager - Gestiona HUD și UI elements
 * 📊 Afișează stats real-time
 */

export class UIManager {
  constructor(scene) {
    this.scene = scene;
    this.elements = {};
  }

  /**
   * Creeaza HUD-ul principal
   */
  createHUD(emotionManager, eli) {
    // ======= TOP BAR =======
    // Emotion Display
    const emotionContainer = this.scene.add.graphics();
    emotionContainer.fillStyle(0xffffff, 0.8);
    emotionContainer.fillRect(20, 20, 120, 50);
    emotionContainer.lineStyle(2, emotionManager.getEmotionColor());
    emotionContainer.strokeRect(20, 20, 120, 50);

    this.elements.emotionText = this.scene.add.text(80, 35, '', {
      fontSize: '28px',
      align: 'center'
    }).setOrigin(0.5);

    this.elements.emotionName = this.scene.add.text(80, 60, '', {
      fontSize: '12px',
      color: '#666666',
      align: 'center'
    }).setOrigin(0.5);

    // ======= STAT BARS (Right Side) =======
    const statX = 1200;
    const barWidth = 60;
    const barHeight = 12;

    // Happiness
    this.scene.add.text(statX - 80, 30, '😊', { fontSize: '16px' });
    this.elements.happinessBar = this.createStatBar(statX, 30, barWidth, barHeight, 0xffeb3b);

    // Energy
    this.scene.add.text(statX - 80, 50, '⚡', { fontSize: '16px' });
    this.elements.energyBar = this.createStatBar(statX, 50, barWidth, barHeight, 0xff9800);

    // Stress
    this.scene.add.text(statX - 80, 70, '😰', { fontSize: '16px' });
    this.elements.stressBar = this.createStatBar(statX, 70, barWidth, barHeight, 0xf44336);

    // Health
    this.scene.add.text(statX - 80, 90, '❤️', { fontSize: '16px' });
    this.elements.healthBar = this.createStatBar(statX, 90, barWidth, barHeight, 0x4caf50);

    // ======= DIALOGUE BUBBLE =======
    this.elements.dialogueBubble = null;
    this.elements.dialogueTimeout = null;

    return this.elements;
  }

  /**
   * Creează o stat bar
   */
  createStatBar(x, y, width, height, color) {
    const bg = this.scene.add.graphics();
    bg.fillStyle(0xdddddd);
    bg.fillRect(x, y, width, height);
    bg.lineStyle(1, 0x999999);
    bg.strokeRect(x, y, width, height);

    const fill = this.scene.add.graphics();
    fill.fillStyle(color);
    fill.fillRect(x, y, width, height);

    return { background: bg, fill: fill, x, y, width, height, color };
  }

  /**
   * Updateaza HUD-ul
   */
  updateHUD(emotionManager) {
    const stats = emotionManager.getStats();

    // Update emotion display
    this.elements.emotionText.setText(stats.emoji);
    this.elements.emotionName.setText(emotionManager.emotion.name);

    // Update stat bars
    this.updateStatBar(this.elements.happinessBar, stats.happiness);
    this.updateStatBar(this.elements.energyBar, stats.energy);
    
    // Update stress bar with emotion color
    this.updateStatBar(this.elements.stressBar, stats.stress);
    this.elements.stressBar.color = emotionManager.emotion.color;
    
    // Update health bar with health color
    this.updateStatBar(this.elements.healthBar, stats.health);
    this.elements.healthBar.color = emotionManager.getHealthColor();
  }

  /**
   * Update stat bar fill
   */
  updateStatBar(bar, value) {
    const percentage = Math.max(0, Math.min(100, value)) / 100;
    const fillWidth = bar.width * percentage;

    bar.fill.clear();
    bar.fill.fillStyle(bar.color);
    bar.fill.fillRect(bar.x, bar.y, fillWidth, bar.height);
  }

  /**
   * Afișează dialogue bubble
   */
  showDialogue(text, duration = 3000, emotionManager = null) {
    // Remove previous dialogue
    if (this.elements.dialogueBubble) {
      this.elements.dialogueBubble.destroy();
      if (this.elements.dialogueTimeout) {
        clearTimeout(this.elements.dialogueTimeout);
      }
    }

    // Create bubble
    const bubbleText = this.scene.add.text(640, 500, text, {
      fontSize: '16px',
      color: '#ffffff',
      align: 'center',
      padding: { left: 20, right: 20, top: 10, bottom: 10 },
      backgroundColor: emotionManager ? emotionManager.emotion.color : 0x333333,
      wordWrap: { width: 300 }
    }).setOrigin(0.5);

    // Add bubble background
    const bg = this.scene.add.graphics();
    bg.fillStyle(emotionManager ? emotionManager.emotion.color : 0x333333, 0.9);
    bg.fillRect(bubbleText.x - 160, bubbleText.y - 35, 320, 70);
    bg.lineStyle(2, 0xffffff);
    bg.strokeRect(bubbleText.x - 160, bubbleText.y - 35, 320, 70);

    // Bring text to front
    bubbleText.setDepth(100);

    this.elements.dialogueBubble = bubbleText;

    // Auto-dismiss
    this.elements.dialogueTimeout = setTimeout(() => {
      if (this.elements.dialogueBubble) {
        this.elements.dialogueBubble.destroy();
        bg.destroy();
        this.elements.dialogueBubble = null;
      }
    }, duration);

    return bubbleText;
  }

  /**
   * Afișează notification (top center)
   */
  showNotification(text, color = 0x4caf50, duration = 2000) {
    // Play success sound for positive notifications
    if (color === 0x4caf50 && this.scene.soundManager) {
      this.scene.soundManager.playSuccessSound();
    }

    const notification = this.scene.add.text(640, 50, text, {
      fontSize: '18px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: color,
      padding: { left: 15, right: 15, top: 8, bottom: 8 }
    }).setOrigin(0.5);

    setTimeout(() => {
      notification.destroy();
    }, duration);

    return notification;
  }

  /**
   * Cleanup
   */
  cleanup() {
    if (this.elements.dialogueTimeout) {
      clearTimeout(this.elements.dialogueTimeout);
    }
  }
}
