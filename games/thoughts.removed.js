export function initThoughtGame() {
  const apples = document.querySelectorAll(".apple");
  const eli = document.getElementById("eliReaction");

  if (!apples.length) {
    console.error("Nu există merele!");
    return;
  }

  apples.forEach(apple => {
    apple.addEventListener("click", () => {

      const type = apple.dataset.type;

      if (type === "positive") {
        eli.innerText = "🐘😊";
        eli.style.transform = "scale(1.3)";
        eli.style.filter = "drop-shadow(0 0 10px lightgreen)";
      } else {
        eli.innerText = "🐘😟";
        eli.style.transform = "scale(0.9)";
        eli.style.filter = "drop-shadow(0 0 10px red)";
      }

      setTimeout(() => {
        eli.innerText = "🐘";
        eli.style.transform = "scale(1)";
        eli.style.filter = "none";
      }, 1000);

    });
  });
}