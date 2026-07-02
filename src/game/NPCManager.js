/**
 * NPCManager - Gestiona personajele non-jucatori (NPCs)
 * 👥 5 animal characters with emotions and dialogues
 */

export const NPC_DATA = [
  {
    id: 'npc_lion',
    name: 'Leeah',
    emoji: '🦁',
    emotion: 'CALM',
    position: { x: 200, y: 300 },
    dialogues: [
      "Salut! Sunt Leeah, leul calm. 🦁",
      "Calea spre pace este prin respiraţie profundă.",
      "Ai nevoie de ajutor cu emoţiile tale?",
      "Mă găseşti aici când ai nevoie de liniște."
    ],
    quest: { id: 'talk_leeah', title: 'Vorbește cu Leeah', reward: 5 },
    quoteWisdom: "Calmul este puterea ta interioară."
  },
  {
    id: 'npc_zebra',
    name: 'Zippy',
    emoji: '🦓',
    emotion: 'HAPPY',
    position: { x: 1080, y: 300 },
    dialogues: [
      "Yay! Sunt Zippy, zebra veselă! 🦓",
      "Joacă, zâmbește și fii fericit!",
      "Veseelia se prinde greu!",
      "Hai să ne distrăm împreună!"
    ],
    quest: { id: 'talk_zippy', title: 'Vorbește cu Zippy', reward: 5 },
    quoteWisdom: "Fiecare moment este o șansă să fii vesel!"
  },
  {
    id: 'npc_elephant',
    name: 'Ella',
    emoji: '🐘',
    emotion: 'SAD',
    position: { x: 640, y: 200 },
    dialogues: [
      "Salut... Sunt Ella, elefanță... 🐘",
      "Uneori mă simt trist, dar asta e ok.",
      "E normal să fiu trist câteodată.",
      "Poate vrei să-mi ții companie?"
    ],
    quest: { id: 'comfort_ella', title: 'Confortează pe Ella', reward: 8 },
    quoteWisdom: "Tristeţea e parte din viaţă, dar trece."
  },
  {
    id: 'npc_bear',
    name: 'Bruno',
    emoji: '🐻',
    emotion: 'ANGRY',
    position: { x: 400, y: 500 },
    dialogues: [
      "RAAAHHH! Sunt Bruno, ursul furios! 🐻",
      "Mă doare când nu sunt ascultat!",
      "Uneori furia e justă, dar trebuie calmată.",
      "Poate mă poți ajuta să mă liniștesc?"
    ],
    quest: { id: 'calm_bruno', title: 'Calmează pe Bruno', reward: 10 },
    quoteWisdom: "Furia e doar durere care necesită atenție."
  },
  {
    id: 'npc_butterfly',
    name: 'Maya',
    emoji: '🦋',
    emotion: 'SCARED',
    position: { x: 850, y: 450 },
    dialogues: [
      "Oh no! Sunt Maya, fluturele speriat! 🦋",
      "Lumea pare atât de mare și înfricoșătoare...",
      "Dar cu ajutor sunt mai curajoasă!",
      "Vrei să mă ajuți?"
    ],
    quest: { id: 'help_maya', title: 'Ajută pe Maya', reward: 7 },
    quoteWisdom: "Curajul nu înseamnă să nu ai frică, ci să acționezi oricum."
  }
];

export class NPCManager {
  constructor(scene) {
    this.scene = scene;
    this.npcs = NPC_DATA.map(npc => ({
      ...npc,
      isSpoken: false,
      lastDialogueIndex: 0
    }));
    
    this.activeNPC = null;
    this.npcGraphics = {}; // Store graphics for each NPC
    this.npcDistance = 120; // Distance to interact with NPC
  }

  /**
   * Render all NPCs on the map
   */
  createNPCs() {
    this.npcs.forEach(npc => {
      const { x, y } = npc.position;

      // Create NPC group
      const group = this.scene.add.group();

      // Body (circle with NPC color)
      const body = this.scene.add.circle(x, y, 25, 0xcccccc, 0.7);
      body.setStrokeStyle(2, 0x999999);

      // Emoji/Character
      const emoji = this.scene.add.text(x, y, npc.emoji, {
        fontSize: '32px',
        align: 'center'
      }).setOrigin(0.5);

      // Name label
      const nameLabel = this.scene.add.text(x, y + 45, npc.name, {
        fontSize: '12px',
        color: '#333333',
        fontStyle: 'bold',
        align: 'center'
      }).setOrigin(0.5);

      // Emotion indicator
      const emotionEmoji = this.scene.add.text(x - 20, y - 30, '💬', {
        fontSize: '16px'
      });

      // Store reference
      this.npcGraphics[npc.id] = {
        body,
        emoji,
        nameLabel,
        emotionEmoji,
        group: [body, emoji, nameLabel, emotionEmoji]
      };

      // Make interactive (invisible zone)
      const zone = this.scene.add.zone(x, y, 60, 60).setInteractive();

      zone.on('pointerover', () => {
        body.setAlpha(1);
        body.setStrokeStyle(3, 0xffeb3b);
        emotionEmoji.setText('💭');
      });

      zone.on('pointerout', () => {
        body.setAlpha(0.7);
        body.setStrokeStyle(2, 0x999999);
        emotionEmoji.setText('💬');
      });

      zone.on('pointerdown', () => {
        this.talkToNPC(npc);
      });
    });
  }

  /**
   * Talk to NPC - display dialogue
   */
  talkToNPC(npc) {
    this.activeNPC = npc;

    // Get next dialogue
    const dialogue = npc.dialogues[npc.lastDialogueIndex % npc.dialogues.length];
    npc.lastDialogueIndex++;
    npc.isSpoken = true;

    // Play NPC interaction sound
    if (this.scene.soundManager) {
      this.scene.soundManager.playNPCSound();
    }

    // Show dialogue bubble
    this.scene.uiManager.showDialogue(
      dialogue,
      3000,
      { emotion: { color: 0x9999ff } }
    );

    // Show NPC name
    this.scene.add.text(640, 480, `💬 ${npc.name} zice:`, {
      fontSize: '14px',
      color: '#333333',
      fontStyle: 'bold',
      align: 'center'
    }).setOrigin(0.5);

    // Add wisdom quote periodically
    if (npc.lastDialogueIndex % 4 === 0) {
      setTimeout(() => {
        this.showNPCWisdom(npc);
      }, 3500);
    }
  }

  /**
   * Show wisdom quote from NPC
   */
  showNPCWisdom(npc) {
    this.scene.uiManager.showNotification(
      `"${npc.quoteWisdom}" - ${npc.name}`,
      0xffc107,
      4000
    );
  }

  /**
   * Check if player is near any NPC
   */
  checkNPCProximity(playerX, playerY) {
    this.npcs.forEach(npc => {
      const distance = Phaser.Math.Distance.Between(
        playerX, playerY,
        npc.position.x, npc.position.y
      );

      // Show interaction hint when close
      if (distance < this.npcDistance && distance > 60) {
        const graphics = this.npcGraphics[npc.id];
        if (graphics) {
          graphics.emotionEmoji.setText('✨');
        }
      }
    });
  }

  /**
   * Get NPC emoji
   */
  getNPCEmoji(npcId) {
    const npc = this.npcs.find(n => n.id === npcId);
    return npc ? npc.emoji : '❓';
  }

  /**
   * Get all NPC interaction quests
   */
  getNPCQuests() {
    return this.npcs.map(npc => npc.quest);
  }

  /**
   * Check if all NPCs have been talked to
   */
  allNPCsSpoken() {
    return this.npcs.every(npc => npc.isSpoken);
  }

  /**
   * Get NPC social stats
   */
  getSocialStats() {
    return {
      totalNPCs: this.npcs.length,
      spokenTo: this.npcs.filter(npc => npc.isSpoken).length,
      lastActive: this.activeNPC ? this.activeNPC.name : 'Nobody'
    };
  }
}
