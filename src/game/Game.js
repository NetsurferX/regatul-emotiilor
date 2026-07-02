import Phaser from "phaser";
import { config } from "./config.js";

export class Game extends Phaser.Game {
  constructor() {
    super(config);
  }
}
