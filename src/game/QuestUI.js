/**
 * QuestUI - Afișează quest-urile în UI
 * 🎯 Quest tracking, progress bars, notifications
 */

export class QuestUI {
  constructor(scene, uiManager) {
    this.scene = scene;
    this.uiManager = uiManager;
    this.questPanelX = 20;
    this.questPanelY = 120;
    this.questElements = [];
  }

  /**
   * Create quest panel - shows active quests
   */
  createQuestPanel() {
    // Clear old elements
    this.questElements.forEach(el => {
      if (el.destroy) el.destroy();
    });
    this.questElements = [];

    // Panel background
    const panelBg = this.scene.add.graphics();
    panelBg.fillStyle(0x333333, 0.8);
    panelBg.fillRect(this.questPanelX, this.questPanelY, 280, 200);
    panelBg.lineStyle(2, 0x4caf50);
    panelBg.strokeRect(this.questPanelX, this.questPanelY, 280, 200);
    this.questElements.push(panelBg);

    // Title
    const titleText = this.scene.add.text(
      this.questPanelX + 10,
      this.questPanelY + 10,
      '🎯 QUESTS',
      {
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#4caf50'
      }
    );
    this.questElements.push(titleText);

    // Get active quests
    const quests = this.scene.questManager.getActiveQuestsInfo();

    // Display up to 3 active quests
    let yOffset = this.questPanelY + 35;
    quests.slice(0, 3).forEach((quest, index) => {
      if (yOffset > this.questPanelY + 180) return;

      // Quest title
      const titleColor = quest.completed ? '#4caf50' : '#ffffff';
      const titlePrefix = quest.completed ? '✅' : '🔲';

      const questTitle = this.scene.add.text(
        this.questPanelX + 15,
        yOffset,
        `${titlePrefix} ${quest.title}`,
        {
          fontSize: '12px',
          color: titleColor,
          fontStyle: quest.completed ? 'bold' : 'normal'
        }
      );
      this.questElements.push(questTitle);

      // Progress bar
      if (!quest.completed) {
        const barWidth = 250;
        const barHeight = 8;
        const barX = this.questPanelX + 15;
        const barY = yOffset + 18;

        // Background
        const barBg = this.scene.add.graphics();
        barBg.fillStyle(0x555555);
        barBg.fillRect(barX, barY, barWidth, barHeight);
        this.questElements.push(barBg);

        // Progress fill
        const fillWidth = (barWidth * quest.progress) / 100;
        const barFill = this.scene.add.graphics();
        barFill.fillStyle(0x4caf50);
        barFill.fillRect(barX, barY, fillWidth, barHeight);
        this.questElements.push(barFill);

        // Progress text
        const progressText = this.scene.add.text(
          barX + barWidth / 2,
          barY + barHeight / 2,
          `${Math.round(quest.progress)}%`,
          {
            fontSize: '10px',
            color: '#ffffff',
            align: 'center'
          }
        ).setOrigin(0.5);
        this.questElements.push(progressText);
      }

      yOffset += 45;
    });

    // Stats line
    const stats = this.scene.questManager.getPlayerStats();
    const statsText = this.scene.add.text(
      this.questPanelX + 145,
      this.questPanelY + 185,
      `⭐ ${stats.totalStars} | 🎖️ ${stats.badges.length}`,
      {
        fontSize: '11px',
        color: '#ffeb3b'
      }
    ).setOrigin(0.5);
    this.questElements.push(statsText);
  }

  /**
   * Update quest panel display
   */
  updateQuestPanel() {
    this.createQuestPanel();
  }
}
