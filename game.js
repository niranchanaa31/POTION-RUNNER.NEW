// KINETIC - Main Game Controller (Level 1 - Phase 1: Initial Screen & Canvas)

(function () {
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");
  const overlayStart = document.getElementById("overlay-start");
  const btnPlay = document.getElementById("btn-play");
  const statusMsg = document.getElementById("status-msg");

  const W = canvas.width;
  const H = canvas.height;

  function drawBackground() {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#0d1526");
    grad.addColorStop(1, "#080d18");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle lab grid
    ctx.strokeStyle = "rgba(56, 189, 248, 0.06)";
    ctx.lineWidth = 1;
    const step = 40;
    for (let x = 0; x <= W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  }

  function renderInitialScreen() {
    drawBackground();
    const level = typeof LEVELS !== "undefined" ? LEVELS[0] : null;
    if (!level) return;

    // Preview spawn sphere glow
    const { x, y, r } = level.spawn;
    const glow = ctx.createRadialGradient(x, y, 2, x, y, r * 2.5);
    glow.addColorStop(0, "rgba(56, 189, 248, 0.6)");
    glow.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  if (btnPlay) {
    btnPlay.addEventListener("click", () => {
      overlayStart.classList.remove("visible");
      if (statusMsg) statusMsg.textContent = "Level 1 Ready";
    });
  }

  renderInitialScreen();
})();
