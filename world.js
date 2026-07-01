import { eli } from "./eli.js";

export const camera = {
  x: 0,
  y: 0,
  zoom: 1
};

export const animals = [];

export function updateCamera(targetX, targetY, stress = 0) {
  const world = document.getElementById("worldContainer");

  // 🎥 camera urmărește Eli (smooth)
  camera.x += (targetX - camera.x) * 0.08;
  camera.y += (targetY - camera.y) * 0.08;

  // 🔍 zoom din emoții
  camera.zoom = 1 - stress / 200;

  world.style.transform =
    `translate(${-camera.x + window.innerWidth/2}px,
               ${-camera.y + window.innerHeight/2}px)
     scale(${camera.zoom})`;
}

export function moveWorld(dx, dy) {
  camera.x += dx;
  camera.y += dy;
  updateCamera(camera.x, camera.y);
}

export function initWorld() {
  spawnAnimals();
  setInterval(weatherCycle, 8000);
  setInterval(randomEvents, 5000);
  requestAnimationFrame(loop);
}

// 🐿️ animale care se plimbă
function spawnAnimals() {
  for (let i = 0; i < 8; i++) {
    animals.push({
      x: Math.random() * 1500,
      y: Math.random() * 1500,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      emoji: ["🦋","🐦","🐞","🐿️"][Math.floor(Math.random()*4)]
    });
  }
}

// 🌦️ vreme
let weather = "sunny";

function weatherCycle() {
  const states = ["sunny", "cloudy", "rainy"];

  weather = states[Math.floor(Math.random() * states.length)];

  const world = document.getElementById("gameWorld");

  if (weather === "sunny") {
    world.style.filter = "brightness(1.1)";
  }
  if (weather === "cloudy") {
    world.style.filter = "brightness(0.9)";
  }
  if (weather === "rainy") {
    world.style.filter = "brightness(0.7) saturate(1.2)";
  }
}

// 🎲 evenimente random
function randomEvents() {
  const event = Math.random();

  if (event < 0.3) {
    eli.stress -= 5; // natură calmă
  } else if (event > 0.7) {
    eli.stress += 5; // zgomot / haos
  }
}

// 🎨 render animale
function renderAnimals() {
  const layer = document.getElementById("animalsLayer");
  layer.innerHTML = "";

  animals.forEach(a => {
    const el = document.createElement("div");
    el.className = "animal";
    el.innerText = a.emoji;
    el.style.position = "absolute";
    el.style.left = a.x + "px";
    el.style.top = a.y + "px";
    el.style.fontSize = "30px";

    layer.appendChild(el);
  });
}

// 🔁 loop lume
function loop() {
  animals.forEach(a => {
    a.x += a.vx;
    a.y += a.vy;

    // bounce
    if (a.x < 0 || a.x > 1800) a.vx *= -1;
    if (a.y < 0 || a.y > 1800) a.vy *= -1;
  });

  renderAnimals();

  requestAnimationFrame(loop);
}
