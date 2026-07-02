/**
 * QuestManager - Gestiona sistemul de misiuni educative
 * 🎯 Quest tracking, rewards, progression
 */

export const QUESTS = [
  {
    id: 'quest_1',
    title: '😊 Vesel!',
    description: 'Fă-l pe Eli vesel (emoție HAPPY)',
    objective: { type: 'emotion', emotion: 'HAPPY', count: 1 },
    reward: { stars: 10, badge: 'FIRST_SMILE' },
    completed: false,
    progress: 0
  },
  {
    id: 'quest_2',
    title: '😌 Calm Down',
    description: 'Reduce stresul sub 40%',
    objective: { type: 'stat', stat: 'stress', operator: '<', value: 40 },
    reward: { stars: 15, badge: 'ZEN_MASTER' },
    completed: false,
    progress: 0
  },
  {
    id: 'quest_3',
    title: '⚡ Full Energy',
    description: 'Crește energia peste 80%',
    objective: { type: 'stat', stat: 'energy', operator: '>', value: 80 },
    reward: { stars: 12, badge: 'ENERGIZER' },
    completed: false,
    progress: 0
  },
  {
    id: 'quest_4',
    title: '🌈 Emotion Master',
    description: 'Vizitează toate 4 zone-le emoțiilor',
    objective: { type: 'zones', zones: ['HAPPY_ZONE', 'CALM_ZONE', 'SAD_ZONE', 'ANGRY_ZONE'] },
    reward: { stars: 25, badge: 'EMOTION_EXPLORER' },
    completed: false,
    progress: 0
  },
  {
    id: 'quest_5',
    title: '💪 Health Guardian',
    description: 'Menține sănătatea peste 70%',
    objective: { type: 'stat', stat: 'health', operator: '>', value: 70 },
    reward: { stars: 18, badge: 'HEALTH_GUARDIAN' },
    completed: false,
    progress: 0
  },
  {
    id: 'quest_6',
    title: '😊😌 Mixed Emotions',
    description: 'Schimbă emoția de 5 ori',
    objective: { type: 'count', item: 'emotion_changes', count: 5 },
    reward: { stars: 20, badge: 'EMOTION_SHIFTER' },
    completed: false,
    progress: 0
  },
  {
    id: 'quest_7',
    title: '😢 Stay Sad',
    description: 'Rămâi trist (emoție SAD) pentru 30 secunde',
    objective: { type: 'emotion_duration', emotion: 'SAD', duration: 30 },
    reward: { stars: 14, badge: 'SAD_EXPLORER' },
    completed: false,
    progress: 0
  },
  {
    id: 'quest_8',
    title: '😠 Angry Explorer',
    description: 'Ajunge emoția ANGRY și explorează',
    objective: { type: 'emotion', emotion: 'ANGRY', count: 1 },
    reward: { stars: 11, badge: 'ANGRY_EXPLORER' },
    completed: false,
    progress: 0
  },
  {
    id: 'quest_9',
    title: '😨 Fear Conqueror',
    description: 'Confruntă-te cu emoția SCARED',
    objective: { type: 'emotion', emotion: 'SCARED', count: 1 },
    reward: { stars: 13, badge: 'BRAVE_HEART' },
    completed: false,
    progress: 0
  },
  {
    id: 'quest_10',
    title: '🏆 Master Gardener',
    description: 'Completează 5 misiuni',
    objective: { type: 'meta', completed_quests: 5 },
    reward: { stars: 50, badge: 'QUEST_MASTER' },
    completed: false,
    progress: 0
  }
];

export class QuestManager {
  constructor(scene, emotionManager) {
    this.scene = scene;
    this.emotionManager = emotionManager;
    
    // Initialize quests
    this.quests = QUESTS.map(q => ({ ...q }));
    this.activeQuests = this.quests.slice(0, 3); // Show first 3
    this.completedQuests = [];
    
    // Tracking
    this.totalStars = 0;
    this.badges = [];
    this.emotionChanges = 0;
    this.lastEmotion = emotionManager.emotion.key;
    this.zonesVisited = new Set();
    this.emotionStartTime = {};
  }

  /**
   * Update quest progress based on current state
   */
  updateQuestProgress() {
    const stats = this.emotionManager.getStats();
    const currentEmotion = this.emotionManager.emotion.key;

    // Track emotion changes
    if (currentEmotion !== this.lastEmotion) {
      this.emotionChanges++;
      this.lastEmotion = currentEmotion;
    }

    // Track zones visited
    if (this.emotionManager.zonesVisited) {
      Object.keys(this.emotionManager.zonesVisited).forEach(zone => {
        this.zonesVisited.add(zone);
      });
    }

    // Check each quest for completion
    this.activeQuests.forEach(quest => {
      if (quest.completed) return;

      switch (quest.objective.type) {
        case 'emotion':
          if (currentEmotion === quest.objective.emotion) {
            this.completeQuest(quest);
          }
          break;

        case 'stat':
          const statValue = stats[quest.objective.stat];
          if (this.checkCondition(statValue, quest.objective.operator, quest.objective.value)) {
            this.completeQuest(quest);
          }
          break;

        case 'zones':
          const visitedCount = quest.objective.zones.filter(z => 
            this.zonesVisited.has(z)
          ).length;
          quest.progress = visitedCount;
          if (visitedCount === quest.objective.zones.length) {
            this.completeQuest(quest);
          }
          break;

        case 'count':
          if (quest.objective.item === 'emotion_changes') {
            quest.progress = this.emotionChanges;
            if (this.emotionChanges >= quest.objective.count) {
              this.completeQuest(quest);
            }
          }
          break;

        case 'emotion_duration':
          if (currentEmotion === quest.objective.emotion) {
            if (!this.emotionStartTime[quest.id]) {
              this.emotionStartTime[quest.id] = Date.now();
            }
            const duration = (Date.now() - this.emotionStartTime[quest.id]) / 1000;
            quest.progress = Math.min(duration, quest.objective.duration);
            
            if (duration >= quest.objective.duration) {
              this.completeQuest(quest);
            }
          } else {
            this.emotionStartTime[quest.id] = null;
            quest.progress = 0;
          }
          break;

        case 'meta':
          if (quest.objective.completed_quests) {
            quest.progress = this.completedQuests.length;
            if (this.completedQuests.length >= quest.objective.completed_quests) {
              this.completeQuest(quest);
            }
          }
          break;
      }
    });
  }

  /**
   * Check if condition is met
   */
  checkCondition(value, operator, target) {
    switch (operator) {
      case '>':
        return value > target;
      case '<':
        return value < target;
      case '>=':
        return value >= target;
      case '<=':
        return value <= target;
      case '==':
        return value === target;
      default:
        return false;
    }
  }

  /**
   * Mark quest as completed
   */
  completeQuest(quest) {
    quest.completed = true;
    this.completedQuests.push(quest.id);

    // Award stars
    this.totalStars += quest.reward.stars;

    // Award badge
    if (quest.reward.badge && !this.badges.includes(quest.reward.badge)) {
      this.badges.push(quest.reward.badge);
    }

    // Play quest completion sound
    if (this.scene.soundManager) {
      this.scene.soundManager.playQuestCompleteSound();
    }

    console.log(`✅ Quest Completed: ${quest.title} +${quest.reward.stars}⭐`);

    // Show notification
    this.scene.uiManager.showNotification(
      `🎉 Quest Completed!\n${quest.title}\n+${quest.reward.stars}⭐`,
      0x4caf50,
      3000
    );

    // Try to unlock new quests
    this.unlockNextQuests();
  }

  /**
   * Unlock quests after completing others
   */
  unlockNextQuests() {
    if (this.activeQuests.length < this.quests.length) {
      const nextUnlocked = this.quests.find(q => 
        !this.activeQuests.includes(q) && !q.completed
      );
      if (nextUnlocked) {
        this.activeQuests.push(nextUnlocked);
        this.scene.uiManager.showNotification(
          `🔓 New Quest Unlocked:\n${nextUnlocked.title}`,
          0x2196f3,
          2000
        );
      }
    }
  }

  /**
   * Get quest progress percentage
   */
  getQuestProgress(quest) {
    if (!quest.objective) return 0;

    switch (quest.objective.type) {
      case 'emotion':
        return this.emotionManager.emotion.key === quest.objective.emotion ? 100 : 0;

      case 'stat':
        const statValue = this.emotionManager.getStats()[quest.objective.stat];
        if (quest.objective.operator === '>') {
          return Math.min(100, (statValue / quest.objective.value) * 100);
        } else if (quest.objective.operator === '<') {
          return Math.min(100, ((100 - statValue) / (100 - quest.objective.value)) * 100);
        }
        break;

      case 'zones':
        return (quest.progress / quest.objective.zones.length) * 100;

      case 'count':
        return Math.min(100, (quest.progress / quest.objective.count) * 100);

      case 'emotion_duration':
        return Math.min(100, (quest.progress / quest.objective.duration) * 100);

      case 'meta':
        return (quest.progress / quest.objective.completed_quests) * 100;
    }

    return 0;
  }

  /**
   * Get all active quest info
   */
  getActiveQuestsInfo() {
    return this.activeQuests
      .filter(q => !q.completed)
      .map(q => ({
        ...q,
        progress: this.getQuestProgress(q)
      }));
  }

  /**
   * Get player stats
   */
  getPlayerStats() {
    return {
      totalStars: this.totalStars,
      badges: this.badges,
      completedQuests: this.completedQuests.length,
      totalQuests: this.quests.length
    };
  }
}
