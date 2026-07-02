import Phaser from 'phaser';
import { EmotionManager, EMOTIONS } from '../game/EmotionManager.js';
import { UIManager } from '../game/UIManager.js';
import { AnimationManager } from '../game/AnimationManager.js';
import { QuestManager } from '../game/QuestManager.js';
import { QuestUI } from '../game/QuestUI.js';
import { NPCManager } from '../game/NPCManager.js';
import { SaveManager } from '../game/SaveManager.js';
import { SaveUI } from '../game/SaveUI.js';
import { MiniGameManager } from '../game/MiniGameManager.js';
import { MiniGameUI } from '../game/MiniGameUI.js';
import { SoundManager } from '../game/SoundManager.js';

export class WorldScene extends Phaser.Scene {
  constructor() {
    super('WorldScene');
    this.emotionManager = null;
    this.uiManager = null;
    this.animationManager = null;
    this.questManager = null;
    this.questUI = null;
    this.npcManager = null;
    this.saveManager = null;
    this.saveUI = null;
    this.miniGameManager = null;
    this.miniGameUI = null;
    this.soundManager = null;
  }

  create() {
    // Background
    this.cameras.main.setBackgroundColor('#87ceeb');
    this.add.rectangle(640, 200, 1280, 400, 0x87ceeb);
    this.add.rectangle(640, 600, 1280, 240, 0x90ee90);

    // Initialize managers
    this.emotionManager = new EmotionManager(this);
    this.uiManager = new UIManager(this);
    this.questManager = new QuestManager(this, this.emotionManager);
    this.questUI = new QuestUI(this, this.uiManager);
    this.npcManager = new NPCManager(this);
    this.saveManager = new SaveManager(this);
    this.saveUI = new SaveUI(this, this.uiManager);
    this.miniGameManager = new MiniGameManager(this);
    this.miniGameUI = new MiniGameUI(this);
    this.soundManager = new SoundManager(this);
    
    // Try to load existing save
    const loadedSave = this.saveManager.loadGame();
    
    // Store eli reference early for animation manager
    this.eli = null;
    
    // Auto-save timer
    this.autoSaveTimer = 0;
    this.autoSaveInterval = 30000; // 30 seconds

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

    // Store reference for animation manager
    this.eli = this.eliContainer;

    // Initialize animation manager
    this.animationManager = new AnimationManager(this, this.eli, this.emotionManager);

    // Create HUD
    this.uiManager.createHUD(this.emotionManager, this.eliContainer);

    // Start idle animation
    this.animationManager.playEmotionIdleAnimation();

    // Create quest panel
    this.questUI.createQuestPanel();

    // Create NPCs
    this.npcManager.createNPCs();

    // Create mini-games UI
    this.miniGameUI.createMiniGameButton();

    // Apply loaded save if exists
    if (loadedSave) {
      this.saveManager.applyLoadedState(loadedSave);
      this.saveUI.showLoadNotification();
    }

    // Create emotion zones - Interactive rectangles
    this.zones = {
      HAPPY_ZONE: this.createZone(200, 150, 100, 100, EMOTIONS.HAPPY.color, '😊 Veselie'),
      CALM_ZONE: this.createZone(1080, 150, 100, 100, EMOTIONS.CALM.color, '😌 Calm'),
      SAD_ZONE: this.createZone(200, 550, 100, 100, EMOTIONS.SAD.color, '😢 Tristețe'),
      ANGRY_ZONE: this.createZone(1080, 550, 100, 100, EMOTIONS.ANGRY.color, '😠 Supărare')
    };

    // Keyboard input
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.X,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D
    });

    // Welcome message
    this.soundManager.playGameStartSound();
    setTimeout(() => {
      this.uiManager.showDialogue(
        'Salut! Sunt Eli! 🐘\nMută-mă pentru a schimba emoția!',
        4000,
        this.emotionManager
      );
    }, 500);

    // Keyboard shortcuts
    this.input.keyboard.on('keydown-S', () => {
      this.saveManager.saveCurrentGame();
      this.saveUI.showSaveNotification();
      this.soundManager.playClickSound();
    });

    this.input.keyboard.on('keydown-L', () => {
      this.saveUI.showGameStats();
      this.soundManager.playClickSound();
    });

    // Start background music
    this.soundManager.startBackgroundMusic('world');

    console.log('🌍 WorldScene - Complete! Press S to save, L for stats, 🎮 for mini-games');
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
    const eliX = this.eli.x;
    const eliY = this.eli.y;
    let previousEmotion = this.emotionManager.emotion.key;

    for (const [zoneName, zoneObj] of Object.entries(this.zones)) {
      const zone = zoneObj.zone;
      const distance = Phaser.Math.Distance.Between(
        eliX, eliY,
        zone.x, zone.y
      );

      if (distance < 80) {
        this.emotionManager.applyZoneEffect(zoneName);
        
        // If emotion changed, play reaction animation
        if (previousEmotion !== this.emotionManager.emotion.key) {
          const fromColor = EMOTIONS[previousEmotion].color;
          const toColor = this.emotionManager.emotion.color;
          
          // Play emotion sound
          this.soundManager.playEmotionSound(this.emotionManager.emotion.key);
          
          // Smooth color transition
          this.animationManager.playEmotionTransition(fromColor, toColor);
          
          // Reaction animation
          this.animationManager.playEmotionReaction();
          
          // Update idle animation for new emotion
          setTimeout(() => {
            this.animationManager.playEmotionIdleAnimation();
          }, 400);
        }
        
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
    let isMovingThisFrame = false;

    // Keyboard movement (Arrow keys + WASD)
    if (this.cursors.left.isDown || this.wasd.left.isDown) {
      this.eli.x -= speed;
      isMovingThisFrame = true;
    }
    if (this.cursors.right.isDown || this.wasd.right.isDown) {
      this.eli.x += speed;
      isMovingThisFrame = true;
    }
    if (this.cursors.up.isDown || this.wasd.up.isDown) {
      this.eli.y -= speed;
      isMovingThisFrame = true;
    }
    if (this.cursors.down.isDown || this.wasd.down.isDown) {
      this.eli.y += speed;
      isMovingThisFrame = true;
    }

    // Mouse click to move towards cursor
    if (this.input.activePointer.isDown) {
      const pointerX = this.input.activePointer.x;
      const pointerY = this.input.activePointer.y;
      
      // Don't move if clicking on UI
      if (pointerY > 120) {
        const dx = pointerX - this.eli.x;
        const dy = pointerY - this.eli.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 10) {
          const moveX = (dx / distance) * speed;
          const moveY = (dy / distance) * speed;

          this.eli.x += moveX;
          this.eli.y += moveY;
          isMovingThisFrame = true;
        }
      }
    }

    // Play walk animation if moving
    if (isMovingThisFrame && !this.animationManager.isMoving) {
      this.animationManager.playWalkAnimation();
    } else if (!isMovingThisFrame && this.animationManager.isMoving) {
      this.animationManager.playEmotionIdleAnimation();
    }

    // Boundaries
    this.eli.x = Phaser.Math.Clamp(this.eli.x, 80, 1200);
    this.eli.y = Phaser.Math.Clamp(this.eli.y, 80, 650);

    // Update quest progress
    this.questManager.updateQuestProgress();

    // Check NPC proximity
    this.npcManager.checkNPCProximity(this.eli.x, this.eli.y);

    // Update stats
    this.emotionManager.updateStats(this.sys.game.loop.deltaTime);
    
    // Check zone collisions
    this.checkZoneCollision();

    // Update UI
    this.uiManager.updateHUD(this.emotionManager);
    this.questUI.updateQuestPanel();
    
    // Update Eli's expression
    this.updateEliExpression();

    // Auto-save every 30 seconds
    this.autoSaveTimer += this.sys.game.loop.deltaTime;
    if (this.autoSaveTimer >= this.autoSaveInterval) {
      this.saveManager.saveCurrentGame();
      this.autoSaveTimer = 0;
    }
  }

  shutdown() {
    this.uiManager.cleanup();
  }
}
