// KINETIC - Main Game Controller (Level 1 - Phase 2: Anemometer Tower & Rotor Cups)

(function () {
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");
  const overlayStart = document.getElementById("overlay-start");
  const overlayWin = document.getElementById("overlay-win");
  const winHeading = document.getElementById("win-heading");
  const winStars = document.getElementById("win-stars");
  const winStats = document.getElementById("win-stats");
  const btnPlay = document.getElementById("btn-play");
  const btnReset = document.getElementById("btn-reset");
  const btnReplay = document.getElementById("btn-replay");
  const statusMsg = document.getElementById("status-msg");
  const starDisplay = document.getElementById("star-display");

  const W = canvas.width;
  const H = canvas.height;

  let started = false;
  let lastTime = 0;
  let levelElapsed = 0;
  let finalScore = 0;
  let winShown = false;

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

  // Phase 4: Temperature, Containment Ring & Calibration state
  const calibration = {
    tempC: 24.0,
    maxTempC: 100.0,
    targetTiltDeg: 0,
    tiltToleranceDeg: 10,
    progress: 0,      // 0..100
    complete: false,
    pulsePhase: 0
  };

  function drawContainmentRing() {
    const cx = 465;
    const cy = 270;
    const r = 108;
    const pulse = Math.sin(calibration.pulsePhase) * 4;
    const windOk = Math.abs(windGauge.current - windGauge.target) <= windGauge.tolerance;
    const tiltDeg = (anemometer.tiltAngle * 180) / Math.PI;
    const alignOk = Math.abs(tiltDeg - calibration.targetTiltDeg) <= calibration.tiltToleranceDeg;
    const bothOk = windOk && alignOk;

    ctx.save();
    // Outer ring glow
    ctx.strokeStyle = calibration.complete
      ? "rgba(16, 185, 129, 0.85)"
      : bothOk
        ? "rgba(56, 189, 248, 0.75)"
        : "rgba(100, 116, 139, 0.45)";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, r + pulse, 0, Math.PI * 2);
    ctx.stroke();

    // Calibration progress arc around containment ring
    if (calibration.progress > 0) {
      ctx.strokeStyle = calibration.complete ? "#10b981" : "#f59e0b";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(
        cx,
        cy,
        r - 12,
        -Math.PI / 2,
        -Math.PI / 2 + (calibration.progress / 100) * Math.PI * 2
      );
      ctx.stroke();
    }

    // Center readout
    ctx.textAlign = "center";
    ctx.fillStyle = "#8ea0bd";
    ctx.font = "700 11px system-ui, sans-serif";
    ctx.fillText("CONTAINMENT RING", cx, cy - 28);

    ctx.fillStyle = calibration.complete ? "#10b981" : "#e8eef7";
    ctx.font = "bold 28px system-ui, sans-serif";
    ctx.fillText(`${Math.round(calibration.progress)}%`, cx, cy + 8);

    ctx.font = "600 11px system-ui, sans-serif";
    ctx.fillStyle = alignOk ? "#10b981" : "#f59e0b";
    ctx.fillText(
      `ALIGN: ${tiltDeg.toFixed(0)}° (GOAL: ${calibration.targetTiltDeg}° ± ${calibration.tiltToleranceDeg}°)`,
      cx,
      cy + 32
    );

    ctx.fillStyle = windOk ? "#10b981" : "#f59e0b";
    ctx.fillText(windOk ? "WIND: LOCKED" : "WIND: ADJUST", cx, cy + 50);

    ctx.restore();
  }

  function drawTemperatureIndicator() {
    const x = 675;
    const y = 325;
    const w = 210;
    const h = 18;
    const ratio = Math.max(0, Math.min(1, calibration.tempC / calibration.maxTempC));
    const hot = calibration.tempC >= 70;

    ctx.save();
    ctx.fillStyle = "rgba(18, 26, 43, 0.9)";
    ctx.strokeStyle = "#24324d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x - 10, y - 34, w + 20, 74, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#8ea0bd";
    ctx.font = "700 11px system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("ROTOR TEMPERATURE", x, y - 12);

    ctx.textAlign = "right";
    ctx.fillStyle = hot ? "#f43f5e" : "#38bdf8";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText(`${calibration.tempC.toFixed(1)} °C`, x + w, y - 12);

    // Bar background
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 9);
    ctx.fill();

    // Active thermal bar
    const grad = ctx.createLinearGradient(x, y, x + w, y);
    grad.addColorStop(0, "#38bdf8");
    grad.addColorStop(0.6, "#f59e0b");
    grad.addColorStop(1, "#f43f5e");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, w * ratio, h, 9);
    ctx.fill();

    ctx.textAlign = "center";
    ctx.fillStyle = hot ? "#f43f5e" : "#8ea0bd";
    ctx.font = "600 10px system-ui, sans-serif";
    ctx.fillText(hot ? "THERMAL WARNING: HIGH RPM" : "NOMINAL OPERATING TEMP", x + w / 2, y + 32);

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

    // Phase 4: Temperature reacts to rotor speed
    const targetTemp = 22 + anemometer.angularVel * 6.2;
    calibration.tempC += (targetTemp - calibration.tempC) * Math.min(1, dt * 2.5);
    calibration.pulsePhase += dt * (started ? 3.2 : 1.5);

    // Calibration progress when wind & alignment objectives are met
    if (started && !calibration.complete) {
      levelElapsed += dt;
      const windOk = Math.abs(windGauge.current - windGauge.target) <= windGauge.tolerance;
      const tiltDeg = (anemometer.tiltAngle * 180) / Math.PI;
      const alignOk = Math.abs(tiltDeg - calibration.targetTiltDeg) <= calibration.tiltToleranceDeg;
      const tempOk = calibration.tempC < 75;
      if (windOk && alignOk && tempOk) {
        calibration.progress = Math.min(100, calibration.progress + 34 * dt);
        if (calibration.progress >= 100) {
          calibration.complete = true;
          triggerLevelComplete();
        }
      } else {
        calibration.progress = Math.max(0, calibration.progress - 12 * dt);
      }
    }
  }

  function triggerLevelComplete() {
    if (winShown) return;
    winShown = true;

    const timeBonus = Math.max(0, Math.round(500 - levelElapsed * 15));
    const tempBonus = Math.max(0, Math.round((80 - calibration.tempC) * 10));
    finalScore = 500 + timeBonus + tempBonus;

    const starsEarned = finalScore >= 900 ? 3 : finalScore >= 700 ? 2 : 1;

    if (starDisplay) {
      Array.from(starDisplay.children).forEach((el, idx) => {
        el.classList.toggle("earned", idx < starsEarned);
      });
    }

    if (winHeading) winHeading.textContent = "LEVEL 1 COMPLETE";
    if (winStars) {
      winStars.innerHTML = [0, 1, 2]
        .map((i) => `<span class="star ${i < starsEarned ? "earned" : ""}">★</span>`)
        .join("");
    }
    if (winStats) {
      winStats.textContent = `Score: ${finalScore}  ·  Time: ${levelElapsed.toFixed(1)}s  ·  Temp: ${calibration.tempC.toFixed(1)} °C`;
    }
    if (overlayWin) overlayWin.classList.add("visible");
    if (statusMsg) statusMsg.textContent = `Level 1 Complete — Final Score: ${finalScore}`;
  }

  function resetLevel1() {
    anemometer.angularVel = 1.8;
    anemometer.targetVel = 1.8;
    anemometer.tiltAngle = 0;
    windGauge.current = 0;
    calibration.tempC = 24.0;
    calibration.progress = 0;
    calibration.complete = false;
    levelElapsed = 0;
    finalScore = 0;
    winShown = false;

    if (starDisplay) {
      Array.from(starDisplay.children).forEach((el) => el.classList.remove("earned"));
    }
    if (overlayWin) overlayWin.classList.remove("visible");
    if (statusMsg) statusMsg.textContent = "Level 1 Reset — Ready";
  }

  function drawFinishPoint() {
    const x = 465;
    const y = 445;
    const active = calibration.complete;
    ctx.save();
    ctx.fillStyle = active ? "rgba(16, 185, 129, 0.25)" : "rgba(56, 189, 248, 0.12)";
    ctx.strokeStyle = active ? "#10b981" : "#38bdf8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x - 85, y - 22, 170, 44, 10);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = active ? "#10b981" : "#e8eef7";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText(active ? "FINISH: EQUALIZED!" : "FINISH POINT", x, y - 2);
    ctx.fillStyle = "#8ea0bd";
    ctx.font = "600 10px system-ui, sans-serif";
    ctx.fillText(active ? `SCORE: ${finalScore}` : "EQUALIZE GAUGES TO COMPLETE", x, y + 14);
    ctx.restore();
  }

  function loop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
    lastTime = timestamp;

    update(dt);
    drawBackground();
    drawAnemometerTower();
    drawContainmentRing();
    drawWindGauge();
    drawTemperatureIndicator();
    drawFinishPoint();

    requestAnimationFrame(loop);
  }

  if (btnReset) btnReset.addEventListener("click", resetLevel1);
  if (btnReplay) btnReplay.addEventListener("click", resetLevel1);
  window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "r") resetLevel1();
  });

  if (btnPlay) {
    btnPlay.addEventListener("click", () => {
      started = true;
      overlayStart.classList.remove("visible");
      if (statusMsg) statusMsg.textContent = "Rotor active — use arrow keys or WASD";
    });
  }

  requestAnimationFrame(loop);
})();
