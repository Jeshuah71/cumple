const confettiLayer = document.querySelector(".confetti");
const sparkleButton = document.querySelector("#sparkleButton");
const themeButton = document.querySelector("#themeButton");

const palettes = [
  {
    start: "#ff8fb3",
    mid: "#7dd3fc",
    end: "#ffe66d",
    accent: "#ff4f8b",
    strong: "#9b5cff",
  },
  {
    start: "#7c3aed",
    mid: "#14b8a6",
    end: "#facc15",
    accent: "#06b6d4",
    strong: "#ec4899",
  },
  {
    start: "#fb7185",
    mid: "#a7f3d0",
    end: "#fef08a",
    accent: "#e11d48",
    strong: "#0f766e",
  },
];

let paletteIndex = 0;

function launchConfetti(amount = 72) {
  const colors = ["#ff4f8b", "#9b5cff", "#2dd4bf", "#ffe66d", "#ffffff"];

  for (let index = 0; index < amount; index += 1) {
    const piece = document.createElement("span");
    const size = 7 + Math.random() * 9;

    piece.className = "confetti-piece";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = `${size}px`;
    piece.style.height = `${size * 1.6}px`;
    piece.style.setProperty("--x", `${Math.random() * window.innerWidth}px`);
    piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    piece.style.setProperty("--duration", `${2.6 + Math.random() * 2.2}s`);
    piece.style.animationDelay = `${Math.random() * 0.35}s`;

    confettiLayer.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

function changePalette() {
  paletteIndex = (paletteIndex + 1) % palettes.length;
  const palette = palettes[paletteIndex];
  const root = document.documentElement;

  root.style.setProperty("--bg-start", palette.start);
  root.style.setProperty("--bg-mid", palette.mid);
  root.style.setProperty("--bg-end", palette.end);
  root.style.setProperty("--accent", palette.accent);
  root.style.setProperty("--accent-strong", palette.strong);
}

sparkleButton.addEventListener("click", () => launchConfetti(96));
themeButton.addEventListener("click", changePalette);

window.addEventListener("load", () => launchConfetti(48));
