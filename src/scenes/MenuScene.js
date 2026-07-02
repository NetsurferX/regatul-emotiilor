import Phaser from 'phaser';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    // Simple gradient background using rectangles
    this.add.rectangle(640, 180, 1280, 360, 0x667eea);
    this.add.rectangle(640, 540, 1280, 360, 0x764ba2);

    // Titlu principal - cu efect de scale
    const title = this.add.text(640, 150, '🌈 Regatul Emoțiilor', {
      fontSize: '56px',
      fontStyle: 'bold',
      color: '#ffffff',
      align: 'center',
      shadow: {
        offsetX: 3,
        offsetY: 3,
        color: '#000000',
        blur: 8,
        fill: true
      }
    }).setOrigin(0.5);

    // Subtitle
    this.add.text(640, 220, 'O aventură cu Eli 🐘 în lumea emoțiilor', {
      fontSize: '20px',
      color: '#e0e0e0',
      align: 'center'
    }).setOrigin(0.5);

    // Start button
    const startBtn = this.add.text(640, 360, '▶ Start Aventura', {
      fontSize: '28px',
      backgroundColor: '#4cd137',
      padding: { left: 30, right: 30, top: 12, bottom: 12 },
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5).setInteractive();

    // Hover effects
    startBtn.on('pointerover', () => {
      startBtn.setScale(1.1);
      startBtn.setBackgroundColor('#2ecc71');
    });

    startBtn.on('pointerout', () => {
      startBtn.setScale(1);
      startBtn.setBackgroundColor('#4cd137');
    });

    startBtn.on('pointerdown', () => {
      this.scene.start('WorldScene');
    });

    // Credits text
    this.add.text(640, 680, '© 2026 Regatul Emoțiilor | Built with Phaser + Vite', {
      fontSize: '12px',
      color: '#cccccc',
      align: 'center'
    }).setOrigin(0.5);

    console.log('🏠 MenuScene - Pregătit pentru joc');
  }
}
