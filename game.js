// KINETIC - Main Game Controller (Level 1 - Phase 2: Anemometer Tower & Rotor Cups)

(function () {
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");
  const overlayStart = document.getElementById("overlay-start");
  const btnPlay = document.getElementById("btn-play");
  const statusMsg = document.getElementById("status-msg");

  const W = canvas.width;
  const H = canvas.height;

  let started = false;
  let lastTime = 0;

  // Anemometer Tower & Rotor state
  const anemometer = {
    x: 150,
    baseY: 430,
    towerHeight: 155,
    angle: 0,           // current rotor spin angle (radians)
    angularVel: 1.8,    // rad/s
    targetVel: 1.8,     // controlled by user
    tiltAngle: 0,       // rotor arm tilt control (-0.6 to 0.6 rad)
    cupRadius: 11,
    armLength: 42
  };

  const keys = { left: false, right: false, up: false, down: false };

  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keys.left = true;
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keys.right = true;
    if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") keys.up = true;
    if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") keys.down = true;
  });

  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keys.left = false;
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keys.right = false;
    if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") keys.up = false;
    if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") keys.down = false;
  });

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

    // Ground platform under anemometer
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(40, 430, 220, 24);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(40, 430, 220, 24);
  }

  function drawAnemometerTower() {
    const { x, baseY, towerHeight, angle, tiltAngle, armLength, cupRadius } = anemometer;
    const hubY = baseY - towerHeight;

    // Tower legs (tapered metallic truss)
    ctx.save();
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 22, baseY);
    ctx.lineTo(x - 5, hubY);
    ctx.moveTo(x + 22, baseY);
    ctx.lineTo(x + 5, hubY);
    ctx.stroke();

    // Cross braces
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#475569";
    for (let i = 1; i <= 4; i++) {
      const t = i / 5;
      const y = baseY - towerHeight * t;
      const halfW = 22 * (1 - t) + 5 * t;
      ctx.beginPath();
      ctx.moveTo(x - halfW, y);
      ctx.lineTo(x + halfW, y);
      ctx.stroke();
    }

    // Base plate
    ctx.fillStyle = "#334155";
    ctx.fillRect(x - 28, baseY - 6, 56, 6);

    // Rotor assembly (with user tilt angle & smooth spin)
    ctx.translate(x, hubY);
    ctx.rotate(tiltAngle);

    // 3 rotating arms + hemispherical rotor cups
    for (let i = 0; i < 3; i++) {
      const a = angle + (i * Math.PI * 2) / 3;
      const cx = Math.cos(a) * armLength;
      const cy = Math.sin(a) * armLength;

      // Arm rod
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      // Rotor cup
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a + Math.PI / 2);
      ctx.fillStyle = i === 0 ? "#f59e0b" : "#38bdf8";
      ctx.beginPath();
      ctx.arc(0, 0, cupRadius, 0, Math.PI, false);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    // Center hub
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();

    // HUD readout for rotor controls
    if (started && statusMsg) {
      const rpm = Math.round((Math.abs(anemometer.angularVel) * 60) / (Math.PI * 2));
      const deg = Math.round((anemometer.tiltAngle * 180) / Math.PI);
      const reading = getWindReading();
      statusMsg.textContent = `Wind: ${reading.toFixed(1)} m/s | Target: ${windGauge.target.toFixed(1)} m/s | Angle: ${deg}° | RPM: ${rpm}`;
    }
  }

  // Windspeed gauge state (Phase 3)
  const windGauge = {
    x: 780,
    y: 170,
    radius: 78,
    min: 0,
    max: 25,
    current: 0,
    target: 12.0,
    tolerance: 1.5
  };

  function getWindReading() {
    // Connect rotor angular velocity and tilt angle alignment to windspeed reading
    const alignment = Math.cos(anemometer.tiltAngle); // 1.0 when straight, lower when tilted
    const speedFactor = anemometer.angularVel * 2.1;
    const raw = Math.max(0, Math.min(windGauge.max, speedFactor * alignment));
    return raw;
  }

  function drawWindGauge() {
    const { x, y, radius, min, max, current, target, tolerance } = windGauge;
    const startAngle = Math.PI * 0.75;
    const endAngle = Math.PI * 2.25;
    const sweep = endAngle - startAngle;

    const valToAngle = (v) => startAngle + ((v - min) / (max - min)) * sweep;

    ctx.save();
    // Panel backdrop
    ctx.fillStyle = "rgba(18, 26, 43, 0.9)";
    ctx.strokeStyle = "#24324d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x - 115, y - 105, 230, 215, 16);
    ctx.fill();
    ctx.stroke();

    // Gauge arc background
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(x, y, radius, startAngle, endAngle);
    ctx.stroke();

    // Target zone arc
    const tLow = Math.max(min, target - tolerance);
    const tHigh = Math.min(max, target + tolerance);
    ctx.strokeStyle = "rgba(16, 185, 129, 0.55)";
    ctx.beginPath();
    ctx.arc(x, y, radius, valToAngle(tLow), valToAngle(tHigh));
    ctx.stroke();

    // Active windspeed arc
    const inTarget = Math.abs(current - target) <= tolerance;
    ctx.strokeStyle = inTarget ? "#10b981" : "#38bdf8";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(x, y, radius, startAngle, valToAngle(current));
    ctx.stroke();

    // Tick marks
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#64748b";
    for (let v = 0; v <= max; v += 5) {
      const a = valToAngle(v);
      const r1 = radius - 18;
      const r2 = radius - 9;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1);
      ctx.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2);
      ctx.stroke();
    }

    // Needle
    const na = valToAngle(current);
    ctx.strokeStyle = inTarget ? "#10b981" : "#f59e0b";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(na) * (radius - 16), y + Math.sin(na) * (radius - 16));
    ctx.stroke();

    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fill();

    // Numeric readings
    ctx.textAlign = "center";
    ctx.fillStyle = "#e8eef7";
    ctx.font = "bold 24px system-ui, sans-serif";
    ctx.fillText(`${current.toFixed(1)}`, x, y + 48);
    ctx.font = "600 11px system-ui, sans-serif";
    ctx.fillStyle = "#8ea0bd";
    ctx.fillText("m/s WIND SPEED", x, y + 65);

    // Target badge
    ctx.fillStyle = inTarget ? "#10b981" : "#f59e0b";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText(
      inTarget ? `TARGET MATCHED (${target.toFixed(1)} m/s)` : `TARGET: ${target.toFixed(1)} ± ${tolerance.toFixed(1)} m/s`,
      x,
      y + 92
    );

    ctx.restore();
  }

  function update(dt) {
    // Rotor angle controls
    if (keys.left) anemometer.tiltAngle -= 1.4 * dt;
    if (keys.right) anemometer.tiltAngle += 1.4 * dt;
    anemometer.tiltAngle = Math.max(-0.6, Math.min(0.6, anemometer.tiltAngle));

    // Rotor speed controls
    if (keys.up) anemometer.targetVel += 4.5 * dt;
    if (keys.down) anemometer.targetVel -= 4.5 * dt;
    anemometer.targetVel = Math.max(0.4, Math.min(12, anemometer.targetVel));

    // Smooth angular velocity interpolation
    anemometer.angularVel += (anemometer.targetVel - anemometer.angularVel) * Math.min(1, dt * 6);
    anemometer.angle += anemometer.angularVel * dt;

    // Smoothly update windspeed gauge from rotor angle & speed
    const targetReading = getWindReading();
    windGauge.current += (targetReading - windGauge.current) * Math.min(1, dt * 8);
  }

  function loop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
    lastTime = timestamp;

    update(dt);
    drawBackground();
    drawAnemometerTower();
    drawWindGauge();

    requestAnimationFrame(loop);
  }

  if (btnPlay) {
    btnPlay.addEventListener("click", () => {
      started = true;
      overlayStart.classList.remove("visible");
      if (statusMsg) statusMsg.textContent = "Rotor active — use arrow keys or WASD";
    });
  }

  requestAnimationFrame(loop);
})();
