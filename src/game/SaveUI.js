/**
 * SaveUI - Interfață pentru salvare și încărcare
 * 💾 Save/Load menu și game over screen
 */

export class SaveUI {
  constructor(scene, uiManager) {
    this.scene = scene;
    this.uiManager = uiManager;
  }

  /**
   * Show save game notification
   */
  showSaveNotification() {
    this.uiManager.showNotification(
      '💾 Game Auto-Saved!',
      0x4caf50,
      1500
    );
  }

  /**
   * Show load game notification
   */
  showLoadNotification() {
    this.uiManager.showNotification(
      '📂 Game Loaded!',
      0x2196f3,
      2000
    );
  }

  /**
   * Show game stats screen
   */
  showGameStats() {
    const stats = this.scene.questManager.getPlayerStats();
    const emotionStats = this.scene.emotionManager.getStats();
    const npcStats = this.scene.npcManager.getSocialStats();

    const message = `
🎮 GAME STATS
━━━━━━━━━━━━━━━━
⭐ Stars: ${stats.totalStars}
🎖️ Badges: ${stats.badges.length}
✅ Quests: ${stats.completedQuests}/${stats.totalQuests}
💬 NPCs: ${npcStats.spokenTo}/${npcStats.totalNPCs}
━━━━━━━━━━━━━━━━
😊 Happiness: ${emotionStats.happiness}%
⚡ Energy: ${emotionStats.energy}%
😰 Stress: ${emotionStats.stress}%
❤️ Health: ${emotionStats.health}%
    `;

    this.uiManager.showNotification(message, 0xffc107, 5000);
  }

  /**
   * Show achievement unlocked
   */
  showAchievementUnlocked(badge, description) {
    const message = `🏆 ACHIEVEMENT UNLOCKED!\n${badge}\n${description}`;
    this.uiManager.showNotification(message, 0xffeb3b, 3000);
  }
}
