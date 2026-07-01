import { initEli } from "./eli.js";
import { moveWorld, initWorld } from "./world.js";
import { initQuest } from "./quest.js";
import { initStory } from "./story.js";

const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  document.getElementById("menu").style.display = "none";
  document.getElementById("gameWorld").style.display = "block";

  initEli();
  initQuest();
  initWorld();
  initStory();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") moveWorld(50, 0);
  if (e.key === "ArrowLeft") moveWorld(-50, 0);
  if (e.key === "ArrowUp") moveWorld(0, -50);
  if (e.key === "ArrowDown") moveWorld(0, 50);
});
