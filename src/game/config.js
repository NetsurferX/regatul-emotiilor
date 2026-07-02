import Phaser from "phaser";

import { BootScene } from "../scenes/BootScene.js";
import { MenuScene } from "../scenes/MenuScene.js";
import { WorldScene } from "../scenes/WorldScene.js";

export const config = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  parent: "game",
  backgroundColor: "#cfe9ff",

  physics: {
    default: "arcade",
    arcade: {
      debug: false
    }
  },

  scene: [
    BootScene,
    MenuScene,
    WorldScene
  ]
};
