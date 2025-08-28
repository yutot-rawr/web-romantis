const cube = document.getElementById("cube");
const shadow = document.getElementById("cubeShadow");

let isDragging = false;
let startX, startY;
let currentX = -20, currentY = 20;

function updateCube() {
  cube.style.transform = `rotateX(${currentX}deg) rotateY(${currentY}deg)`;
  shadow.style.transform = `translateX(-50%) scale(${1 + Math.abs(currentX)/200}, ${1 + Math.abs(currentY)/200})`;
}

// Mouse
document.addEventListener("mousedown", (e) => {
  isDragging = true;
  startX = e.clientX;
  startY = e.clientY;
});

document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    let dx = e.clientX - startX;
    let dy = e.clientY - startY;
    currentY += dx * 0.3;
    currentX -= dy * 0.3;
    updateCube();
    startX = e.clientX;
    startY = e.clientY;
  }
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});

// Touch (HP)
document.addEventListener("touchstart", (e) => {
  isDragging = true;
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
});

document.addEventListener("touchmove", (e) => {
  if (isDragging) {
    let dx = e.touches[0].clientX - startX;
    let dy = e.touches[0].clientY - startY;
    currentY += dx * 0.3;
    currentX -= dy * 0.3;
    updateCube();
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }
});

document.addEventListener("touchend", () => {
  isDragging = false;
});

// Atur posisi awal
updateCube();

document.addEventListener("contextmenu", e => e.preventDefault());
document.onkeydown = function(e) {
  if(e.key == "F12" || (e.ctrlKey && e.shiftKey && e.key == "I")) {
    e.preventDefault();
  }
}
