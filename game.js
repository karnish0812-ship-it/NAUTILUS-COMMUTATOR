(() => {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D context is unavailable.");

  const ui = {
    title: document.getElementById("title-screen"),
    pause: document.getElementById("pause-screen"),
    start: document.getElementById("start-button"),
    resume: document.getElementById("resume-button"),
    pauseRestart: document.getElementById("pause-restart-button"),
    pauseButton: document.getElementById("pause-button"),
    restart: document.getElementById("restart-button"),
    batteryOne: document.getElementById("battery-one-control"),
    batteryTwo: document.getElementById("battery-two-control"),
    current: document.getElementById("current-control"),
    batteryOneValue: document.getElementById("battery-one-value"),
    batteryTwoValue: document.getElementById("battery-two-value"),
    batteryOneMeter: document.getElementById("battery-one-meter"),
    batteryTwoMeter: document.getElementById("battery-two-meter"),
    currentIndicator: document.getElementById("current-indicator"),
    currentValue: document.getElementById("current-value"),
    currentCaption: document.getElementById("current-caption"),
    rotorIndicator: document.getElementById("rotor-indicator"),
    rotorValue: document.getElementById("rotor-value"),
    rotorRpm: document.getElementById("rotor-rpm"),
    gameStatus: document.getElementById("game-status"),
    gameStatusRing: document.getElementById("game-status-ring"),
    toast: document.getElementById("toast")
  };

  const state = {
    phase: "title",
    batteries: [true, true],
    current: false,
    rotorAngle: 0,
    particles: [],
    width: 0,
    height: 0,
    pixelRatio: 1,
    lastFrame: 0,
    toastTimer: 0
  };

  const random = (min, max) => min + Math.random() * (max - min);
  const machineBounds = () => ({
    x: state.width * 0.5,
    y: state.height * 0.65,
    scale: Math.min(state.width / 1100, state.height / 700, 1.15)
  });

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    state.width = bounds.width;
    state.height = bounds.height;
    state.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(state.width * state.pixelRatio);
    canvas.height = Math.round(state.height * state.pixelRatio);
    context.setTransform(state.pixelRatio, 0, 0, state.pixelRatio, 0, 0);
    state.particles = Array.from({ length: Math.max(34, Math.round(state.width / 22)) }, () => ({
      x: random(0, state.width),
      y: random(0, state.height),
      radius: random(0.5, 2),
      speed: random(5, 19),
      drift: random(-5, 5),
      alpha: random(0.12, 0.55)
    }));
    drawScene(0);
  }

  function drawBackground(time) {
    const { width, height } = state;
    const gradient = context.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, "#071827");
    gradient.addColorStop(0.43, "#082333");
    gradient.addColorStop(1, "#020a12");
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);

    const glow = context.createRadialGradient(width * 0.53, height * 0.44, 8, width * 0.53, height * 0.44, Math.max(width, height) * 0.7);
    glow.addColorStop(0, "#20879825");
    glow.addColorStop(0.5, "#14536b10");
    glow.addColorStop(1, "#02091400");
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);

    context.save();
    context.globalAlpha = 0.14;
    const beam = context.createLinearGradient(width * 0.4, 0, width * 0.5, height * 0.65);
    beam.addColorStop(0, "#73f1ed00");
    beam.addColorStop(0.45, "#69e4e51d");
    beam.addColorStop(1, "#63dbe900");
    context.fillStyle = beam;
    context.beginPath();
    context.moveTo(width * 0.21, 0);
    context.lineTo(width * 0.69, 0);
    context.lineTo(width * 0.61, height * 0.75);
    context.lineTo(width * 0.36, height * 0.75);
    context.closePath();
    context.fill();
    context.restore();

    drawTrenchRidge(time);
  }

  function drawTrenchRidge(time) {
    const { width, height } = state;
    const horizon = height * 0.76;
    context.beginPath();
    context.moveTo(0, horizon + height * 0.02);
    context.bezierCurveTo(width * 0.18, horizon - height * 0.045, width * 0.24, horizon + height * 0.04, width * 0.39, horizon + height * 0.01);
    context.bezierCurveTo(width * 0.53, horizon - height * 0.025, width * 0.65, horizon + height * 0.05, width * 0.77, horizon - height * 0.005);
    context.bezierCurveTo(width * 0.9, horizon - height * 0.05, width * 0.96, horizon + height * 0.005, width, horizon - height * 0.025);
    context.lineTo(width, height);
    context.lineTo(0, height);
    context.closePath();
    const rock = context.createLinearGradient(0, horizon, 0, height);
    rock.addColorStop(0, "#102532");
    rock.addColorStop(0.4, "#081722");
    rock.addColorStop(1, "#030a10");
    context.fillStyle = rock;
    context.fill();
    context.strokeStyle = "#47616a32";
    context.lineWidth = 1;
    context.stroke();

    context.save();
    context.globalAlpha = 0.22;
    for (let i = 0; i < 13; i += 1) {
      const x = ((i * 197 + time * 2) % (width + 100)) - 50;
      const y = horizon + 16 + (i % 4) * 17;
      context.fillStyle = i % 2 ? "#567079" : "#1d3841";
      context.beginPath();
      context.ellipse(x, y, 10 + (i % 5) * 3, 3 + (i % 3) * 1.5, 0, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawParticles(delta) {
    context.save();
    for (const particle of state.particles) {
      particle.y -= particle.speed * delta;
      particle.x += particle.drift * delta;
      if (particle.y < -4) {
        particle.y = state.height + 4;
        particle.x = random(0, state.width);
      }
      if (particle.x < -5) particle.x = state.width + 5;
      if (particle.x > state.width + 5) particle.x = -5;
      context.globalAlpha = particle.alpha;
      context.fillStyle = "#b9f5ef";
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawCable(points, energized) {
    context.save();
    context.beginPath();
    context.moveTo(points[0][0], points[0][1]);
    for (let index = 1; index < points.length; index += 1) {
      context.lineTo(points[index][0], points[index][1]);
    }
    context.lineCap = "round";
    context.lineJoin = "round";
    context.strokeStyle = "#101b22";
    context.lineWidth = 8;
    context.stroke();
    context.strokeStyle = energized ? "#62e5e2" : "#35515a";
    context.lineWidth = energized ? 2 : 1.5;
    if (energized) {
      context.shadowBlur = 12;
      context.shadowColor = "#62e5e2";
    }
    context.stroke();
    context.restore();
  }

  function drawBattery(x, y, number, online) {
    context.save();
    context.translate(x, y);
    context.fillStyle = "#091822";
    context.strokeStyle = online ? "#659596" : "#42555b";
    context.lineWidth = 1;
    context.beginPath();
    context.roundRect(-31, -42, 62, 84, 5);
    context.fill();
    context.stroke();
    context.fillStyle = "#243841";
    context.fillRect(-10, -48, 20, 6);
    context.fillStyle = online ? "#62e5e2" : "#69777b";
    context.globalAlpha = online ? 0.9 : 0.25;
    context.fillRect(-22, 24, 44, 4);
    context.globalAlpha = 1;
    context.fillStyle = "#93acb0";
    context.font = "9px monospace";
    context.textAlign = "center";
    context.fillText(`CELL 0${number}`, 0, -18);
    context.fillStyle = online ? "#d7f5ee" : "#829195";
    context.font = "16px monospace";
    context.fillText(online ? "◆" : "◇", 0, 9);
    context.fillStyle = online ? "#62e5e2" : "#f1ae7d";
    context.font = "7px monospace";
    context.fillText(online ? "ONLINE" : "OFFLINE", 0, 18);
    context.restore();
  }

  function drawMachine(time) {
    const { x, y, scale } = machineBounds();
    const active = state.current && state.batteries[0] && state.batteries[1];
    context.save();
    context.translate(x, y);
    context.scale(scale, scale);

    const machineGlow = context.createRadialGradient(0, 0, 15, 0, 0, 260);
    machineGlow.addColorStop(0, active ? "#35e7df20" : "#43898e13");
    machineGlow.addColorStop(1, "#08172000");
    context.fillStyle = machineGlow;
    context.fillRect(-280, -250, 560, 500);

    drawCable([[-181, 1], [-132, 1], [-132, -68], [-88, -68]], state.batteries[0] && active);
    drawCable([[181, 1], [132, 1], [132, -68], [88, -68]], state.batteries[1] && active);

    drawBattery(-210, 0, 1, state.batteries[0]);
    drawBattery(210, 0, 2, state.batteries[1]);

    context.fillStyle = "#0b1c25";
    context.strokeStyle = "#637f84";
    context.lineWidth = 2;
    context.beginPath();
    context.roundRect(-113, -101, 226, 202, 9);
    context.fill();
    context.stroke();
    context.strokeStyle = "#324b54";
    context.lineWidth = 1;
    context.strokeRect(-101, -89, 202, 178);

    context.fillStyle = "#a9c1c0";
    context.textAlign = "center";
    context.font = "9px monospace";
    context.fillText("NAUTILUS / ROTOR ASSEMBLY", 0, -71);

    context.save();
    context.translate(0, -2);
    context.rotate(state.rotorAngle);
    context.strokeStyle = active ? "#65e4df" : "#587078";
    context.lineWidth = 5;
    context.shadowBlur = active ? 12 : 0;
    context.shadowColor = "#62e5e2";
    context.beginPath();
    context.arc(0, 0, 48, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = "#263b44";
    for (let blade = 0; blade < 4; blade += 1) {
      context.rotate(Math.PI / 2);
      context.beginPath();
      context.roundRect(-7, -47, 14, 42, 4);
      context.fill();
      context.strokeStyle = active ? "#95f2e8" : "#587078";
      context.lineWidth = 1.5;
      context.stroke();
    }
    context.restore();

    context.fillStyle = "#07131c";
    context.strokeStyle = active ? "#75e9e1" : "#769095";
    context.lineWidth = 2;
    context.beginPath();
    context.arc(0, -2, 15, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.fillStyle = active ? "#74f0e5" : "#82979a";
    context.shadowBlur = active ? 13 : 0;
    context.shadowColor = "#62e5e2";
    context.beginPath();
    context.arc(0, -2, 4, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;

    context.fillStyle = "#0b1a22";
    context.strokeStyle = active ? "#62e5e2" : "#71878a";
    context.lineWidth = 1.5;
    context.beginPath();
    context.roundRect(-32, 63, 64, 30, 4);
    context.fill();
    context.stroke();
    context.fillStyle = active ? "#62e5e2" : "#819396";
    context.font = "8px monospace";
    context.fillText(active ? "CIRCUIT LIVE" : "OPEN CIRCUIT", 0, 82);

    for (const [px, py] of [[-89, -68], [89, -68], [-132, 1], [132, 1]]) {
      context.fillStyle = active ? "#74f0e5" : "#52666c";
      context.beginPath();
      context.arc(px, py, active ? 3 : 2, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawScene(delta) {
    const time = performance.now() / 1000;
    drawBackground(time);
    drawMachine(time);
    if (state.phase === "playing") drawParticles(delta);
    else drawParticles(Math.min(delta, 0.016));
  }

  function updateHud() {
    for (let index = 0; index < 2; index += 1) {
      const online = state.batteries[index];
      const value = index === 0 ? ui.batteryOneValue : ui.batteryTwoValue;
      const meter = index === 0 ? ui.batteryOneMeter : ui.batteryTwoMeter;
      const button = index === 0 ? ui.batteryOne : ui.batteryTwo;
      value.textContent = online ? "100" : "00";
      meter.style.width = online ? "100%" : "0%";
      meter.style.background = online ? "" : "#f1ae7d";
      button.textContent = online ? "ONLINE ↗" : "OFFLINE ↗";
      button.setAttribute("aria-pressed", String(online));
    }

    const active = state.current && state.batteries[0] && state.batteries[1];
    ui.currentIndicator.classList.toggle("active", active);
    ui.currentValue.textContent = active ? "FLOWING" : "STANDBY";
    ui.currentCaption.textContent = active ? "Circuit integrity stable" : "Awaiting circuit input";
    ui.rotorIndicator.classList.toggle("active", active);
    ui.rotorValue.textContent = active ? "ENGAGED" : "IDLE";
    ui.rotorRpm.textContent = active ? "120" : "000";
    ui.gameStatusRing.classList.toggle("active", state.phase === "playing");
    ui.gameStatus.textContent = state.phase === "playing"
      ? active ? "CURRENT RESTORED" : "DIVE IN PROGRESS"
      : state.phase === "paused" ? "DIVE PAUSED" : state.phase === "title" ? "AWAITING OPERATOR" : "SYSTEM STANDBY";
  }

  function notify(message) {
    ui.toast.textContent = message;
    ui.toast.classList.add("visible");
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => ui.toast.classList.remove("visible"), 1600);
  }

  function setCurrent(enabled) {
    if (enabled && (!state.batteries[0] || !state.batteries[1])) {
      notify("BOTH BATTERIES MUST BE ONLINE");
      return;
    }
    state.current = enabled;
    updateHud();
  }

  function toggleBattery(index) {
    state.batteries[index] = !state.batteries[index];
    if (!state.batteries[index]) state.current = false;
    updateHud();
    notify(`BATTERY 0${index + 1} ${state.batteries[index] ? "ONLINE" : "OFFLINE"}`);
  }

  function startGame() {
    if (state.phase !== "title") return;
    state.phase = "playing";
    ui.title.classList.add("dismissed");
    updateHud();
  }

  function pauseGame() {
    if (state.phase === "playing") {
      state.phase = "paused";
      ui.pause.hidden = false;
    } else if (state.phase === "paused") {
      state.phase = "playing";
      ui.pause.hidden = true;
    } else {
      return;
    }
    updateHud();
  }

  function restartGame() {
    state.phase = "playing";
    state.batteries = [true, true];
    state.current = false;
    state.rotorAngle = 0;
    ui.title.classList.add("dismissed");
    ui.pause.hidden = true;
    updateHud();
    notify("SYSTEM REINITIALIZED");
  }

  function frame(timestamp) {
    const delta = state.lastFrame ? Math.min((timestamp - state.lastFrame) / 1000, 0.05) : 0;
    state.lastFrame = timestamp;
    if (state.phase === "playing" && state.current && state.batteries[0] && state.batteries[1]) {
      state.rotorAngle = (state.rotorAngle + delta * 1.3) % (Math.PI * 2);
    }
    drawScene(delta);
    window.requestAnimationFrame(frame);
  }

  canvas.addEventListener("click", (event) => {
    if (state.phase !== "playing") return;
    const rect = canvas.getBoundingClientRect();
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;
    const machine = machineBounds();
    const dx = (pointerX - machine.x) / machine.scale;
    const dy = (pointerY - machine.y) / machine.scale;
    if (Math.abs(dx) < 112 && dy > -102 && dy < 102) {
      setCurrent(!state.current);
    } else if (Math.abs(dx) > 176 && Math.abs(dx) < 247 && Math.abs(dy) < 52) {
      toggleBattery(dx < 0 ? 0 : 1);
    }
  });

  ui.start.addEventListener("click", startGame);
  ui.resume.addEventListener("click", pauseGame);
  ui.pauseRestart.addEventListener("click", restartGame);
  ui.pauseButton.addEventListener("click", pauseGame);
  ui.restart.addEventListener("click", restartGame);
  ui.batteryOne.addEventListener("click", () => toggleBattery(0));
  ui.batteryTwo.addEventListener("click", () => toggleBattery(1));
  ui.current.addEventListener("click", () => setCurrent(!state.current));

  window.addEventListener("keydown", (event) => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.code === "Space") {
      event.preventDefault();
      if (state.phase === "title") startGame();
      else if (state.phase === "playing") setCurrent(!state.current);
    } else if (event.key.toLowerCase() === "p" || event.key === "Escape") {
      pauseGame();
    } else if (event.key.toLowerCase() === "r") {
      restartGame();
    } else if (event.key === "1" && state.phase === "playing") {
      toggleBattery(0);
    } else if (event.key === "2" && state.phase === "playing") {
      toggleBattery(1);
    }
  });

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state.phase === "playing") pauseGame();
  });

  resize();
  updateHud();
  window.requestAnimationFrame(frame);
})();
