/**
 * SaveManager - Gestiona salvarea și încărcarea jocului
 * 💾 localStorage integration pentru persistență
 */

export class SaveManager {
  constructor(scene) {
    this.scene = scene;
    this.STORAGE_KEY = 'regatul-emotiilor-save';
    this.PLAYERS_KEY = 'regatul-emotiilor-players';
  }

  /**
   * Create new player save
   */
  createNewGame(playerName) {
    const saveData = {
      playerName: playerName || 'Player',
      playTime: 0,
      lastPlayed: new Date().toISOString(),
      stats: {
        totalStars: 0,
        badgesCollected: [],
        questsCompleted: [],
        npcsSpoken: [],
        totalZonesVisited: 0
      },
      currentEmotion: 'HAPPY',
      emotionStats: {
        happiness: 70,
        energy: 80,
        stress: 30,
        health: 90
      },
      progress: {
        eliX: 640,
        eliY: 360
      }
    };

    this.saveCurrentGame(saveData);
    return saveData;
  }

  /**
   * Save current game state
   */
  saveCurrentGame(overrideData = null) {
    const saveData = overrideData || this.gatherGameState();

    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(saveData));
      console.log('💾 Game saved successfully!');
      return true;
    } catch (e) {
      console.error('❌ Error saving game:', e);
      return false;
    }
  }

  /**
   * Gather all current game state
   */
  gatherGameState() {
    const emotionManager = this.scene.emotionManager;
    const questManager = this.scene.questManager;
    const npcManager = this.scene.npcManager;

    return {
      playerName: localStorage.getItem('playerName') || 'Player',
      playTime: (Date.now() - (this._startTime || Date.now())) / 1000,
      lastPlayed: new Date().toISOString(),
      stats: {
        totalStars: questManager.totalStars,
        badgesCollected: questManager.badges,
        questsCompleted: questManager.completedQuests,
        npcsSpoken: npcManager.npcs
          .filter(npc => npc.isSpoken)
          .map(npc => npc.id),
        totalZonesVisited: Object.keys(emotionManager.zonesVisited).length
      },
      currentEmotion: emotionManager.emotion.key,
      emotionStats: {
        happiness: emotionManager.happiness,
        energy: emotionManager.energy,
        stress: emotionManager.stress,
        health: emotionManager.health
      },
      progress: {
        eliX: this.scene.eli.x,
        eliY: this.scene.eli.y
      }
    };
  }

  /**
   * Load game from save
   */
  loadGame() {
    try {
      const saveData = localStorage.getItem(this.STORAGE_KEY);
      if (!saveData) {
        console.warn('⚠️ No save found');
        return null;
      }

      const data = JSON.parse(saveData);
      console.log('📂 Game loaded:', data.playerName);
      return data;
    } catch (e) {
      console.error('❌ Error loading game:', e);
      return null;
    }
  }

  /**
   * Apply loaded game state to scene
   */
  applyLoadedState(saveData) {
    if (!saveData) return false;

    try {
      // Restore emotion stats
      this.scene.emotionManager.happiness = saveData.emotionStats.happiness;
      this.scene.emotionManager.energy = saveData.emotionStats.energy;
      this.scene.emotionManager.stress = saveData.emotionStats.stress;
      this.scene.emotionManager.health = saveData.emotionStats.health;

      // Restore emotion
      if (saveData.currentEmotion) {
        this.scene.emotionManager.changeEmotion(saveData.currentEmotion);
      }

      // Restore position
      if (saveData.progress) {
        this.scene.eli.x = saveData.progress.eliX;
        this.scene.eli.y = saveData.progress.eliY;
      }

      // Restore quests
      if (saveData.stats.questsCompleted) {
        saveData.stats.questsCompleted.forEach(questId => {
          const quest = this.scene.questManager.quests.find(q => q.id === questId);
          if (quest) {
            this.scene.questManager.completeQuest(quest);
          }
        });
      }

      // Restore NPC conversations
      if (saveData.stats.npcsSpoken) {
        saveData.stats.npcsSpoken.forEach(npcId => {
          const npc = this.scene.npcManager.npcs.find(n => n.id === npcId);
          if (npc) {
            npc.isSpoken = true;
          }
        });
      }

      console.log('✅ Game state restored!');
      return true;
    } catch (e) {
      console.error('❌ Error applying loaded state:', e);
      return false;
    }
  }

  /**
   * Get all saved games
   */
  getAllSaves() {
    try {
      const saves = JSON.parse(localStorage.getItem(this.PLAYERS_KEY) || '[]');
      return saves;
    } catch (e) {
      return [];
    }
  }

  /**
   * Add save to list
   */
  addToSaveList(playerName) {
    try {
      const saves = this.getAllSaves();
      const saveInfo = {
        playerName: playerName,
        timestamp: new Date().toISOString(),
        totalStars: this.scene.questManager.totalStars,
        questsCompleted: this.scene.questManager.completedQuests.length
      };

      saves.push(saveInfo);
      localStorage.setItem(this.PLAYERS_KEY, JSON.stringify(saves));
      return true;
    } catch (e) {
      console.error('❌ Error adding to save list:', e);
      return false;
    }
  }

  /**
   * Delete save
   */
  deleteSave() {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      console.log('🗑️  Save deleted');
      return true;
    } catch (e) {
      console.error('❌ Error deleting save:', e);
      return false;
    }
  }

  /**
   * Export save as JSON (for backup)
   */
  exportSave() {
    const saveData = this.gatherGameState();
    const dataStr = JSON.stringify(saveData, null, 2);
    return dataStr;
  }

  /**
   * Import save from JSON
   */
  importSave(jsonData) {
    try {
      const saveData = JSON.parse(jsonData);
      this.saveCurrentGame(saveData);
      return true;
    } catch (e) {
      console.error('❌ Error importing save:', e);
      return false;
    }
  }

  /**
   * Get save statistics
   */
  getSaveStats() {
    const saveData = this.loadGame();
    if (!saveData) return null;

    return {
      playerName: saveData.playerName,
      playTime: Math.round(saveData.playTime),
      lastPlayed: new Date(saveData.lastPlayed).toLocaleDateString(),
      stats: saveData.stats
    };
  }
}
