import { updateCamera } from "./world.js";

export const eli = {
  x: 400,
  y: 400,
  targetX: 400,
  targetY: 400,
  stress: 50,
  happy: 50
};

const el = document.getElementById("eli");

export function initEli() {

  document.addEventListener("mousemove", (e) => {
    eli.targetX = e.clientX;
    eli.targetY = e.clientY;
  });

  requestAnimationFrame(loop);
}

function loop() {

  // mișcare Eli
  eli.x += (eli.targetX - eli.x) * 0.06;
  eli.y += (eli.targetY - eli.y) * 0.06;

  el.style.left = eli.x + "px";
  el.style.top = eli.y + "px";

  const dist = Math.hypot(eli.targetX - eli.x, eli.targetY - eli.y);

  // 🧠 emoții
  if (dist < 40) {
    eli.stress -= 1;
    el.innerText = "🐘😊";
  } else if (dist < 150) {
    el.innerText = "🐘";
  } else {
    eli.stress += 1;
    el.innerText = "🐘😟";
  }

  eli.stress = Math.max(0, Math.min(100, eli.stress));

  // 🎥 UPDATE CAMERA (AICI MAGIA)
  updateCamera(eli.x, eli.y, eli.stress);

  requestAnimationFrame(loop);
}