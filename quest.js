import { eli } from "./eli.js";

export const quest = {
  active: true,
  progress: 0,
  goal: 100
};

const questBox = document.createElement("div");
questBox.id = "questBox";
document.body.appendChild(questBox);

export function initQuest() {
  updateUI();
  requestAnimationFrame(loop);
}

function loop() {
  // progres bazat pe stres (cu cât e mai calm, cu atât progresează)
  if (eli.stress < 30) {
    quest.progress += 0.3;
  } else {
    quest.progress -= 0.2;
  }

  quest.progress = Math.max(0, Math.min(100, quest.progress));

  updateUI();

  if (quest.progress >= 100) {
    completeQuest();
  }

  requestAnimationFrame(loop);
}

function updateUI() {
  questBox.innerHTML = `
    <div class="quest">
      🎯 Ajută-l pe Eli să devină calm
      <br><br>
      ⭐ Progres: ${Math.floor(quest.progress)}%
      <div class="bar">
        <div class="fill" style="width:${quest.progress}%"></div>
      </div>
    </div>
  `;
}

function completeQuest() {
  questBox.innerHTML = `
    <div class="quest done">
      🎉 Misiune completă!
      <br>
      🐘 Eli este calm și fericit
      <br><br>
      ⭐ +1 Stea
    </div>
  `;

  quest.active = false;
}
