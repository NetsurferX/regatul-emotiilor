/**
 * MiniGameUI - Interfață pentru mini-games
 * 🎮 Menu și buton pentru accesare
 */

export class MiniGameUI {
  constructor(scene) {
    this.scene = scene;
    this.gameMenuOpen = false;
  }

  /**
   * Create mini-games button (bottom-right)
   */
  createMiniGameButton() {
    const button = this.scene.add.rectangle(1220, 650, 50, 50, 0x9c27b0);
    button.setStrokeStyle(2, 0x6a1b9a);
    button.setInteractive();

    const text = this.scene.add.text(1220, 650, '🎮', {
      fontSize: '28px'
    }).setOrigin(0.5);

    button.on('pointerover', () => {
      button.setFillStyle(0xb039d3);
    });

    button.on('pointerout', () => {
      button.setFillStyle(0x9c27b0);
    });

    button.on('pointerdown', () => {
      this.scene.soundManager.playClickSound();
      this.showMiniGameMenu();
    });
  }

  /**
   * Show mini-games menu
   */
  showMiniGameMenu() {
    if (this.gameMenuOpen) return;
    this.gameMenuOpen = true;

    // Menu background
    const menuBg = this.scene.add.rectangle(640, 360, 600, 400, 0x1a1a1a, 0.95);
    menuBg.setStrokeStyle(3, 0x9c27b0);
    menuBg.setInteractive();

    // Title
    const title = this.scene.add.text(640, 150, '🎮 MINI-GAMES', {
      fontSize: '32px',
      fontStyle: 'bold',
      color: '#9c27b0',
      align: 'center'
    }).setOrigin(0.5);

    // Memory Game button
    this.createGameButton(640, 220, '🧠 Memory Game', 'memory', [menuBg, title]);

    // Slider Game button
    this.createGameButton(640, 290, '🎚️ Slider Game', 'slider', [menuBg, title]);

    // Quiz Game button
    this.createGameButton(640, 360, '❓ Quiz Game', 'quiz', [menuBg, title]);

    // Close button
    const closeBtn = this.scene.add.rectangle(640, 480, 120, 50, 0xf44336);
    closeBtn.setInteractive();
    const closeText = this.scene.add.text(640, 480, 'Close', {
      fontSize: '16px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    closeBtn.on('pointerdown', () => {
      this.scene.soundManager.playClickSound();
      [menuBg, title, closeBtn, closeText].forEach(el => {
        if (el && el.destroy) el.destroy();
      });
      this.gameMenuOpen = false;
    });
  }

  /**
   * Create game button
   */
  createGameButton(x, y, label, gameType, parentElements) {
    const btn = this.scene.add.rectangle(x, y, 300, 50, 0x333333);
    btn.setStrokeStyle(2, 0x666666);
    btn.setInteractive();

    const btnText = this.scene.add.text(x, y, label, {
      fontSize: '18px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    btn.on('pointerover', () => {
      btn.setFillStyle(0x4caf50);
      btn.setStrokeStyle(2, 0x2e7d32);
    });

    btn.on('pointerout', () => {
      btn.setFillStyle(0x333333);
      btn.setStrokeStyle(2, 0x666666);
    });

    btn.on('pointerdown', () => {
      this.scene.soundManager.playGameStartSound();
      
      // Close menu
      parentElements.forEach(el => {
        if (el && el.destroy) el.destroy();
      });
      btn.destroy();
      btnText.destroy();
      this.gameMenuOpen = false;

      // Start game
      this.scene.miniGameManager.startMiniGame(gameType);
    });
  }
}
