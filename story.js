import { eli } from "./eli.js";

export const story = {
  chapter: 0
};

const overlay = document.createElement("div");
overlay.id = "storyOverlay";
document.body.appendChild(overlay);

export function initStory() {
  setTimeout(() => showChapter(0), 500);
}

export function nextChapter() {
  story.chapter++;
  showChapter(story.chapter);
}

function showChapter(c) {

  if (c === 0) {
    overlay.style.display = "flex";
    overlay.innerHTML = `
      <div class="story">
        🌈 Regatul Emoțiilor
        <p>Eli se trezește într-o lume vie...</p>
        <button id="next">Continuă</button>
      </div>
    `;
  }

  if (c === 1) {
    overlay.innerHTML = `
      <div class="story">
        😟 Problema
        <p>Lumea este haotică și emoțiile sunt instabile.</p>
        <button id="next">Continuă</button>
      </div>
    `;
  }

  if (c === 2) {
    overlay.innerHTML = `
      <div class="story">
        🧠 Învățarea
        <p>Eli descoperă că gândurile schimbă emoțiile.</p>
        <button id="next">Continuă</button>
      </div>
    `;
  }

  if (c === 3) {
    overlay.innerHTML = `
      <div class="story">
        🌟 Transformarea
        <p>Eli devine mai calm și învață să ajute lumea.</p>
        <button id="next">Continuă</button>
      </div>
    `;
  }

  if (c === 4) {
    overlay.style.display = "flex";
    overlay.innerHTML = `
      <div class="story final">
        🎉 FINAL
        <h2>Eli este acum Gardianul Emoțiilor</h2>
        <p>Ai terminat aventura.</p>
      </div>
    `;
  }

  if (c > 0 && c < 4) {
    overlay.style.display = "flex";
  }

  const btn = document.getElementById("next");
  if (btn) {
    btn.onclick = nextChapter;
  }
}
