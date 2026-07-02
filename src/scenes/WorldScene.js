import Phaser from 'phaser';
import { EmotionManager, EMOTIONS } from '../game/EmotionManager.js';
import { UIManager } from '../game/UIManager.js';

export class WorldScene extends Phaser.Scene {
  constructor() {
    super('WorldScene');
    this.emotionManager = null;
    this.uiManager = null;
  }

  create() {
    // Background
    this.cameras.main.setBackgroundColor('#87ceeb');
    this.add.rectangle(640, 200, 1280, 400, 0x87ceeb);
    this.add.rectangle(640, 600, 1280, 240, 0x90ee90);

    // Initialize managers
    this.emotionManager = new EmotionManager(this);
    this.uiManager = new UIManager(this);

    // 🐘 Eli - personaj principal
    this.eli = this.add.graphics();
    this.eliContainer = this.add.container(640, 360);
    this.eliBody = this.add.circle(0, 0, 35, EMOTIONS.HAPPY.color);
    this.eliBody.setStrokeStyle(3, 0xff9900);
    
    // Eyes
    this.leftEye = this.add.circle(-10, -10, 5, 0x000000);
    this.rightEye = this.add.circle(10, -10, 5, 0x000000);
    
    // Mouth (smiley)
    this.mouth = this.add.arc(0, 10, 15, Math.PI * 0.2, Math.PI * 0.8, false);
    this.mouth.setStrokeStyle(2, 0x000000);

    this.eliContainer.add([this.eliBody, this.leftEye, this.rightEye, this.mouth]);

    // Create HUD
    this.uiManager.createHUD(this.emotionManager, this.eliContainer);

    // Create emotion zones - Interactive rectangles
    this.zones = {
      HAPPY_ZONE: this.createZone(200, 150, 100, 100, EMOTIONS.HAPPY.color, '😊 Veselie'),
      CALM_ZONE: this.createZone(1080, 150, 100, 100, EMOTIONS.CALM.color, '😌 Calm'),
      SAD_ZONE: this.createZone(200, 550, 100, 100, EMOTIONS.SAD.color, '😢 Tristețe'),
      ANGRY_ZONE: this.createZone(1080, 550, 100, 100, EMOTIONS.ANGRY.color, '😠 Supărare')
    };

    // Keyboard input
    this.cursors = this.input.keyboard.createCursorKeys();

    // Welcome message
    setTimeout(() => {
      this.uiManager.showDialogue(
        'Salut! Sunt Eli! 🐘\nMută-mă pentru a schimba emoția!',
        4000,
        this.emotionManager
      );
    }, 500);

    console.log('🌍 WorldScene - Emotion System Active!');
  }

  /**
   * Creează o zonă interactivă
   */
  createZone(x, y, width, height, color, label) {
    const zone = this.add.zone(x, y, width, height).setInteractive();
    
    // Visual background
    const bg = this.add.rectangle(x, y, width, height, color, 0.3);
    bg.setStrokeStyle(2, color);

    // Label
    const text = this.add.text(x, y, label, {
      fontSize: '14px',
      color: '#ffffff',
      align: 'center',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Hover effects
    zone.on('pointerover', () => {
      bg.setAlpha(0.6);
      text.setScale(1.1);
    });

    zone.on('pointerout', () => {
      bg.setAlpha(0.3);
      text.setScale(1);
    });

    // Click to navigate
    zone.on('pointerdown', () => {
      this.eliContainer.x = x;
      this.eliContainer.y = y;
    });

    return { zone, bg, text };
  }

  /**
   * Determina zona în care se află Eli
   */
  checkZoneCollision() {
    const eliX = this.eliContainer.x;
    const eliY = this.eliContainer.y;

    for (const [zoneName, zoneObj] of Object.entries(this.zones)) {
      const zone = zoneObj.zone;
      const distance = Phaser.Math.Distance.Between(
        eliX, eliY,
        zone.x, zone.y
      );

      if (distance < 80) {
        this.emotionManager.applyZoneEffect(zoneName);
        this.uiManager.showNotification(
          `${this.emotionManager.emotion.emoji} ${this.emotionManager.emotion.name}!`,
          this.emotionManager.emotion.color
        );
      }
    }
  }

  /**
   * Desenează Eli cu expresie pe baza emoției
   */
  updateEliExpression() {
    const emotion = this.emotionManager.emotion;

    // Update body color
    this.eliBody.setFillStyle(emotion.color);

    // Destroy old mouth and create new one based on emotion
    if (this.mouth) {
      this.mouth.destroy();
    }

    const mouthX = 0;
    const mouthY = 10;

    switch (emotion.key) {
      case 'HAPPY':
        // Big smiley - use graphics to draw curve
        this.mouth = this.add.graphics();
        this.mouth.lineStyle(2, 0x000000);
        this.mouth.beginPath();
        this.mouth.arc(mouthX, mouthY, 15, Math.PI * 0.2, Math.PI * 0.8, false);
        this.mouth.strokePath();
        break;

      case 'CALM':
        // Straight line
        this.mouth = this.add.line(mouthX - 5, mouthY, mouthX + 5, mouthY, 0x000000);
        this.mouth.setLineWidth(2);
        break;

      case 'SAD':
        // Sad frown
        this.mouth = this.add.graphics();
        this.mouth.lineStyle(2, 0x000000);
        this.mouth.beginPath();
        this.mouth.arc(mouthX, mouthY + 5, 12, -Math.PI * 0.8, -Math.PI * 0.2, false);
        this.mouth.strokePath();
        break;

      case 'ANGRY':
        // Angry frown - V shape
        this.mouth = this.add.graphics();
        this.mouth.lineStyle(2, 0x000000);
        this.mouth.beginPath();
        this.mouth.moveTo(mouthX - 10, mouthY - 3);
        this.mouth.lineTo(mouthX, mouthY + 5);
        this.mouth.lineTo(mouthX + 10, mouthY - 3);
        this.mouth.strokePath();
        break;

      case 'SCARED':
        // O shape (small circle)
        this.mouth = this.add.circle(mouthX, mouthY, 3, 0x000000);
        break;
    }

    // Add mouth to container if not already there
    if (this.mouth && this.mouth.parentContainer !== this.eliContainer) {
      this.eliContainer.add(this.mouth);
    }
  }

  update() {
    const speed = 4;

    // Movement
    if (this.cursors.left.isDown) {
      this.eliContainer.x -= speed;
    }
    if (this.cursors.right.isDown) {
      this.eliContainer.x += speed;
    }
    if (this.cursors.up.isDown) {
      this.eliContainer.y -= speed;
    }
    if (this.cursors.down.isDown) {
      this.eliContainer.y += speed;
    }

    // Boundaries
    this.eliContainer.x = Phaser.Math.Clamp(this.eliContainer.x, 80, 1200);
    this.eliContainer.y = Phaser.Math.Clamp(this.eliContainer.y, 80, 650);

    // Update stats
    this.emotionManager.updateStats(this.sys.game.loop.deltaTime);
    
    // Check zone collisions
    this.checkZoneCollision();

    // Update UI
    this.uiManager.updateHUD(this.emotionManager);
    
    // Update Eli's expression
    this.updateEliExpression();
  }

  shutdown() {
    this.uiManager.cleanup();
  }
}
