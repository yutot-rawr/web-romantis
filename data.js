// Neon glitter effect
const neonColors = ["#fcf8fcff"];
const glitterContainer = document.querySelector(".glitter");

for (let i = 0; i < 60; i++) { // jumlah titik neon
  let sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");
  sparkle.style.left = Math.random() * 100 + "vw";
  sparkle.style.top = Math.random() * 100 + "vh";
  sparkle.style.animationDelay = (Math.random() * 2) + "s";
  sparkle.style.color = neonColors[Math.floor(Math.random() * neonColors.length)];
  glitterContainer.appendChild(sparkle);
}
