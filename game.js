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
    playerPositionX: document.getElementById("player-position-x"),
    playerPositionY: document.getElementById("player-position-y"),
    interactionIndicator: document.getElementById("interaction-indicator"),
    interactionStatus: document.getElementById("interaction-status"),
    interactionHint: document.getElementById("interaction-hint"),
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
    toastTimer: 0,
    hudTimer: 0,
    machine: { x: 0, y: 0, scale: 1 },
    bounds: { left: 32, right: 32, top: 100, bottom: 120 },
    player: {
      x: 0, y: 0, vx: 0, vy: 0, facing: 1, walkPhase: 0,
      bubbleTimer: 0, initialized: false, moving: false
    },
    keys: new Set(),
    bubbles: Array.from({ length: 14 }, () => ({
      x: 0, y: 0, vx: 0, vy: 0, life: 0, radius: 1
    })),
    bubbleIndex: 0,
    nearbyTarget: null,
    selectedTarget: null,
    hoveredTarget: null,
    pointer: { x: 0, y: 0 }
  };

  const random = (min, max) => min + Math.random() * (max - min);
  const targetNames = {
    commutator: "COMMUTATOR SWITCH",
    batteryOne: "BATTERY 01",
    batteryTwo: "BATTERY 02"
  };
  const connectorPoints = [[-89, -68], [89, -68], [-132, 1], [132, 1]];

  function updateMachineBounds() {
    state.machine.x = state.width * 0.5;
    state.machine.y = state.height * 0.65;
    state.machine.scale = Math.min(state.width / 1100, state.height / 700, 1.15);
  }

  function clampPlayerToBounds() {
    const player = state.player;
    player.x = Math.max(state.bounds.left, Math.min(state.bounds.right, player.x));
    player.y = Math.max(state.bounds.top, Math.min(state.bounds.bottom, player.y));
  }

  function getPlayerSpawnX() {
    const desiredOffset = Math.max(175, 340 * state.machine.scale);
    const availableOffset = Math.max(0, state.machine.x - state.bounds.left - 24);
    return state.machine.x - Math.min(desiredOffset, availableOffset);
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    state.width = bounds.width;
    state.height = bounds.height;
    state.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(state.width * state.pixelRatio);
    canvas.height = Math.round(state.height * state.pixelRatio);
    context.setTransform(state.pixelRatio, 0, 0, state.pixelRatio, 0, 0);
    updateMachineBounds();
    state.bounds.left = 32;
    state.bounds.right = Math.max(state.bounds.left, state.width - 32);
    state.bounds.top = Math.min(state.height - 100, Math.max(90, state.height * 0.36));
    state.bounds.bottom = Math.max(state.bounds.top + 20, state.height - 78);
    if (!state.player.initialized) {
      state.player.x = getPlayerSpawnX();
      state.player.y = state.machine.y + 42 * state.machine.scale;
      state.player.initialized = true;
    }
    clampPlayerToBounds();
    state.particles = Array.from({ length: Math.max(34, Math.round(state.width / 22)) }, () => ({
      x: random(0, state.width),
      y: random(0, state.height),
      radius: random(0.5, 2),
      speed: random(5, 19),
      drift: random(-5, 5),
      alpha: random(0.12, 0.55)
    }));
    updateInteractionHud();
    updatePositionReadout();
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

  function isTargetHighlighted(target) {
    return state.nearbyTarget === target ||
      state.selectedTarget === target ||
      state.hoveredTarget === target;
  }

  function drawMovementBubbles() {
    context.save();
    for (const bubble of state.bubbles) {
      if (bubble.life <= 0) continue;
      context.globalAlpha = Math.min(0.65, bubble.life);
      context.strokeStyle = "#b8f5ef";
      context.lineWidth = 0.8;
      context.beginPath();
      context.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
      context.stroke();
    }
    context.restore();
  }

  function drawPlayer() {
    if (state.phase === "title") return;
    const player = state.player;
    const time = performance.now() / 1000;
    const bob = player.moving ? Math.sin(player.walkPhase * 2) * 2 : Math.sin(time * 2.2) * 1.4;
    const stride = player.moving ? Math.sin(player.walkPhase) * 4 : 0;
    const nearby = Boolean(state.nearbyTarget);

    context.save();
    context.translate(player.x, player.y + bob);
    if (nearby) {
      context.strokeStyle = "#62e5e252";
      context.lineWidth = 1;
      context.beginPath();
      context.ellipse(0, 3, 24, 8, 0, 0, Math.PI * 2);
      context.stroke();
    }
    context.fillStyle = "#020a10a8";
    context.beginPath();
    context.ellipse(0, 4, 13, 4, 0, 0, Math.PI * 2);
    context.fill();

    context.scale(player.facing, 1);
    context.fillStyle = "#183640";
    context.strokeStyle = "#78a7a7";
    context.lineWidth = 1.2;
    context.beginPath();
    context.roundRect(-10, -5, 6, 15, 2);
    context.fill();
    context.stroke();

    context.strokeStyle = "#8da9a7";
    context.lineWidth = 3;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(-4, 8);
    context.lineTo(-5 - stride, 16);
    context.moveTo(4, 8);
    context.lineTo(5 + stride, 16);
    context.stroke();
    context.strokeStyle = "#4d7378";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(-5 - stride, 16);
    context.lineTo(-10 - stride, 17);
    context.moveTo(5 + stride, 16);
    context.lineTo(10 + stride, 17);
    context.stroke();

    context.fillStyle = "#2b5961";
    context.strokeStyle = "#9bb9b4";
    context.lineWidth = 1;
    context.beginPath();
    context.roundRect(-7, -5, 14, 16, 4);
    context.fill();
    context.stroke();
    context.fillStyle = "#77e3dc";
    context.globalAlpha = 0.8;
    context.fillRect(-2, 0, 4, 5);
    context.globalAlpha = 1;

    context.strokeStyle = "#b5c9c4";
    context.lineWidth = 2.5;
    context.beginPath();
    context.moveTo(-6, -1);
    context.lineTo(-11, 4 + stride * 0.3);
    context.moveTo(6, -1);
    context.lineTo(11, 4 - stride * 0.3);
    context.stroke();
    context.fillStyle = "#d1dcd5";
    context.beginPath();
    context.arc(0, -11, 7, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#17353e";
    context.beginPath();
    context.arc(1.5, -11, 5, -Math.PI * 0.4, Math.PI * 0.9);
    context.fill();
    context.strokeStyle = "#79e5df";
    context.lineWidth = 1;
    context.beginPath();
    context.arc(1, -11, 4.5, -Math.PI * 0.36, Math.PI * 0.72);
    context.stroke();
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

  function drawBattery(x, y, number, online, highlighted) {
    context.save();
    context.translate(x, y);
    context.fillStyle = "#091822";
    context.strokeStyle = highlighted ? "#70e9e2" : online ? "#659596" : "#42555b";
    context.lineWidth = 1;
    context.shadowBlur = highlighted ? 13 : 0;
    context.shadowColor = "#62e5e2";
    context.beginPath();
    context.roundRect(-31, -42, 62, 84, 5);
    context.fill();
    context.stroke();
    context.shadowBlur = 0;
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

  function drawMachine() {
    const { x, y, scale } = state.machine;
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

    drawBattery(-210, 0, 1, state.batteries[0], isTargetHighlighted("batteryOne"));
    drawBattery(210, 0, 2, state.batteries[1], isTargetHighlighted("batteryTwo"));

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

    for (const [px, py] of connectorPoints) {
      context.fillStyle = active ? "#74f0e5" : "#52666c";
      context.beginPath();
      context.arc(px, py, active ? 3 : 2, 0, Math.PI * 2);
      context.fill();
    }
    if (isTargetHighlighted("commutator")) {
      context.save();
      context.strokeStyle = state.nearbyTarget === "commutator" ? "#72eee4" : "#62e5e288";
      context.lineWidth = state.nearbyTarget === "commutator" ? 2 : 1;
      context.shadowBlur = 12;
      context.shadowColor = "#62e5e2";
      context.setLineDash(state.nearbyTarget === "commutator" ? [] : [5, 4]);
      context.beginPath();
      context.roundRect(-120, -108, 240, 218, 11);
      context.stroke();
      context.setLineDash([]);
      if (state.nearbyTarget === "commutator" ||
        (state.selectedTarget === "commutator" && isPlayerNear("commutator"))) {
        context.fillStyle = "#baf8f0";
        context.font = "8px monospace";
        context.fillText("E / CLICK TO INTERACT", 0, 122);
      }
      context.restore();
    }
    context.restore();
  }

  function drawScene(delta) {
    const time = performance.now() / 1000;
    drawBackground(time);
    drawMachine();
    if (state.phase === "playing") drawParticles(delta);
    else drawParticles(Math.min(delta, 0.016));
    drawMovementBubbles();
    drawPlayer();
  }

  function targetX(target) {
    if (target === "batteryOne") return state.machine.x - 210 * state.machine.scale;
    if (target === "batteryTwo") return state.machine.x + 210 * state.machine.scale;
    return state.machine.x;
  }

  function targetY() {
    return state.machine.y;
  }

  function targetRadius(target) {
    return target === "commutator" ? 116 : 64;
  }

  function isPlayerNear(target) {
    if (!target) return false;
    const dx = state.player.x - targetX(target);
    const dy = state.player.y - targetY();
    const radius = targetRadius(target);
    return dx * dx + dy * dy <= radius * radius;
  }

  function getInteractionTarget() {
    if (state.selectedTarget && isPlayerNear(state.selectedTarget)) return state.selectedTarget;
    return state.nearbyTarget || state.selectedTarget;
  }

  function findTargetAt(x, y) {
    const scale = state.machine.scale;
    const localX = (x - state.machine.x) / scale;
    const localY = (y - state.machine.y) / scale;
    if (Math.abs(localX + 210) <= 35 && Math.abs(localY) <= 48) return "batteryOne";
    if (Math.abs(localX - 210) <= 35 && Math.abs(localY) <= 48) return "batteryTwo";
    if (Math.abs(localX) <= 113 && Math.abs(localY) <= 101) return "commutator";
    return null;
  }

  function updateInteractionHud() {
    let nearest = null;
    let nearestDistance = Infinity;
    const player = state.player;
    const commutatorDx = player.x - state.machine.x;
    const commutatorDy = player.y - state.machine.y;
    const commutatorDistance = commutatorDx * commutatorDx + commutatorDy * commutatorDy;
    const commutatorRadius = targetRadius("commutator");
    if (commutatorDistance <= commutatorRadius * commutatorRadius) {
      nearest = "commutator";
      nearestDistance = commutatorDistance;
    }

    const batteryOneDx = player.x - targetX("batteryOne");
    const batteryOneDy = player.y - targetY();
    const batteryOneDistance = batteryOneDx * batteryOneDx + batteryOneDy * batteryOneDy;
    const batteryRadius = targetRadius("batteryOne");
    if (batteryOneDistance <= batteryRadius * batteryRadius && batteryOneDistance < nearestDistance) {
      nearest = "batteryOne";
      nearestDistance = batteryOneDistance;
    }

    const batteryTwoDx = player.x - targetX("batteryTwo");
    const batteryTwoDy = player.y - targetY();
    const batteryTwoDistance = batteryTwoDx * batteryTwoDx + batteryTwoDy * batteryTwoDy;
    if (batteryTwoDistance <= batteryRadius * batteryRadius && batteryTwoDistance < nearestDistance) {
      nearest = "batteryTwo";
    }
    state.nearbyTarget = nearest;

    let status;
    let hint;
    if (state.phase === "paused") {
      status = "DIVE PAUSED";
      hint = "RESUME TO MOVE";
    } else if (state.phase !== "playing") {
      status = "DIVE NOT ACTIVE";
      hint = "INITIALIZE THE DIVE";
    } else if (nearest || (state.selectedTarget && isPlayerNear(state.selectedTarget))) {
      const availableTarget = state.selectedTarget && isPlayerNear(state.selectedTarget)
        ? state.selectedTarget
        : nearest;
      status = `IN RANGE: ${targetNames[availableTarget]}`;
      hint = "E / CLICK TO INTERACT";
    } else if (state.selectedTarget) {
      status = `APPROACH: ${targetNames[state.selectedTarget]}`;
      hint = "WASD / ARROWS TO MOVE";
    } else if (state.hoveredTarget) {
      status = `TARGET: ${targetNames[state.hoveredTarget]}`;
      hint = "CLICK TO SELECT";
    } else {
      status = "NO TARGET IN RANGE";
      hint = "MOVE CLOSER TO MACHINERY";
    }

    if (ui.interactionStatus.textContent !== status) ui.interactionStatus.textContent = status;
    if (ui.interactionHint.textContent !== hint) ui.interactionHint.textContent = hint;
    ui.interactionIndicator.classList.toggle(
      "active",
      Boolean(nearest || (state.selectedTarget && isPlayerNear(state.selectedTarget))) &&
        state.phase === "playing"
    );
  }

  function updatePositionReadout() {
    const x = String(Math.round(state.player.x)).padStart(3, "0");
    const y = String(Math.round(state.player.y)).padStart(3, "0");
    if (ui.playerPositionX.textContent !== x) ui.playerPositionX.textContent = x;
    if (ui.playerPositionY.textContent !== y) ui.playerPositionY.textContent = y;
  }

  function spawnMovementBubble() {
    const player = state.player;
    const bubble = state.bubbles[state.bubbleIndex];
    state.bubbleIndex = (state.bubbleIndex + 1) % state.bubbles.length;
    bubble.x = player.x - player.facing * 12;
    bubble.y = player.y - 2;
    bubble.vx = random(-9, 9) - player.vx * 0.035;
    bubble.vy = -random(24, 42);
    bubble.life = random(0.55, 1.1);
    bubble.radius = random(1.2, 2.7);
  }

  function updateMovementBubbles(delta) {
    for (const bubble of state.bubbles) {
      if (bubble.life <= 0) continue;
      bubble.life -= delta;
      bubble.x += bubble.vx * delta;
      bubble.y += bubble.vy * delta;
    }
  }

  function updatePlayer(delta) {
    if (state.phase !== "playing") return;
    const player = state.player;
    const keys = state.keys;
    let horizontal = Number(keys.has("a") || keys.has("ArrowLeft")) * -1 +
      Number(keys.has("d") || keys.has("ArrowRight"));
    let vertical = Number(keys.has("w") || keys.has("ArrowUp")) * -1 +
      Number(keys.has("s") || keys.has("ArrowDown"));
    const inputLength = Math.hypot(horizontal, vertical);
    if (inputLength > 0) {
      horizontal /= inputLength;
      vertical /= inputLength;
      const desiredX = horizontal * 175;
      const desiredY = vertical * 175;
      const acceleration = 760 * delta;
      player.vx += Math.max(-acceleration, Math.min(acceleration, desiredX - player.vx));
      player.vy += Math.max(-acceleration, Math.min(acceleration, desiredY - player.vy));
    } else {
      const drag = Math.exp(-7 * delta);
      player.vx *= drag;
      player.vy *= drag;
    }

    player.x += player.vx * delta;
    player.y += player.vy * delta;
    if (player.x < state.bounds.left) {
      player.x = state.bounds.left;
      player.vx = Math.max(0, player.vx);
    } else if (player.x > state.bounds.right) {
      player.x = state.bounds.right;
      player.vx = Math.min(0, player.vx);
    }
    if (player.y < state.bounds.top) {
      player.y = state.bounds.top;
      player.vy = Math.max(0, player.vy);
    } else if (player.y > state.bounds.bottom) {
      player.y = state.bounds.bottom;
      player.vy = Math.min(0, player.vy);
    }

    const speed = Math.hypot(player.vx, player.vy);
    player.moving = speed > 8;
    if (Math.abs(player.vx) > 5) player.facing = player.vx > 0 ? 1 : -1;
    if (player.moving) {
      player.walkPhase += delta * (5 + speed * 0.035);
      player.bubbleTimer += delta;
      if (player.bubbleTimer >= 0.22) {
        player.bubbleTimer = 0;
        spawnMovementBubble();
      }
    } else {
      player.bubbleTimer = 0;
    }

    updateMovementBubbles(delta);
    updateInteractionHud();
    state.hudTimer += delta;
    if (state.hudTimer >= 0.1) {
      state.hudTimer = 0;
      updatePositionReadout();
    }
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
    updateInteractionHud();
    updatePositionReadout();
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

  function interactWithTarget(target) {
    if (!target) {
      notify("NO MACHINERY IN RANGE");
      return;
    }
    state.selectedTarget = target;
    if (!isPlayerNear(target)) {
      updateInteractionHud();
      notify(`MOVE CLOSER TO ${targetNames[target]}`);
      return;
    }
    if (target === "commutator") {
      setCurrent(!state.current);
      notify(state.current ? "COMMUTATOR CURRENT ENGAGED" : "COMMUTATOR CURRENT DISENGAGED");
    } else {
      toggleBattery(target === "batteryOne" ? 0 : 1);
    }
    updateInteractionHud();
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
    state.keys.clear();
    updateHud();
  }

  function pauseGame() {
    if (state.phase === "playing") {
      state.phase = "paused";
      state.keys.clear();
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
    state.keys.clear();
    state.player.x = getPlayerSpawnX();
    state.player.y = state.machine.y + 42 * state.machine.scale;
    state.player.vx = 0;
    state.player.vy = 0;
    state.player.walkPhase = 0;
    state.player.bubbleTimer = 0;
    state.nearbyTarget = null;
    state.selectedTarget = null;
    state.hoveredTarget = null;
    for (const bubble of state.bubbles) bubble.life = 0;
    clampPlayerToBounds();
    ui.title.classList.add("dismissed");
    ui.pause.hidden = true;
    updateHud();
    notify("SYSTEM REINITIALIZED");
  }

  function frame(timestamp) {
    const delta = state.lastFrame ? Math.min((timestamp - state.lastFrame) / 1000, 0.05) : 0;
    state.lastFrame = timestamp;
    updatePlayer(delta);
    if (state.phase === "playing" && state.current && state.batteries[0] && state.batteries[1]) {
      state.rotorAngle = (state.rotorAngle + delta * 1.3) % (Math.PI * 2);
    }
    drawScene(delta);
    window.requestAnimationFrame(frame);
  }

  canvas.addEventListener("mousemove", (event) => {
    const rect = canvas.getBoundingClientRect();
    state.pointer.x = event.clientX - rect.left;
    state.pointer.y = event.clientY - rect.top;
    state.hoveredTarget = findTargetAt(state.pointer.x, state.pointer.y);
    canvas.style.cursor = state.hoveredTarget ? "pointer" : "default";
    updateInteractionHud();
  });

  canvas.addEventListener("mouseleave", () => {
    state.hoveredTarget = null;
    canvas.style.cursor = "default";
    updateInteractionHud();
  });

  canvas.addEventListener("click", (event) => {
    if (state.phase !== "playing") return;
    const rect = canvas.getBoundingClientRect();
    const target = findTargetAt(event.clientX - rect.left, event.clientY - rect.top);
    if (target) {
      interactWithTarget(target);
    } else {
      state.selectedTarget = null;
      updateInteractionHud();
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
    const key = event.key.toLowerCase();
    if (event.code === "Space") {
      event.preventDefault();
      if (state.phase === "title") startGame();
      else if (state.phase === "playing") setCurrent(!state.current);
    } else if (key === "escape" || key === "p") {
      pauseGame();
    } else if (key === "r") {
      restartGame();
    } else if ((key === "1" || key === "2") && state.phase === "playing") {
      toggleBattery(Number(key) - 1);
    } else if ((key === "e") && state.phase === "playing") {
      interactWithTarget(getInteractionTarget());
    } else if (state.phase === "playing" &&
      ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
      event.preventDefault();
      const direction = key.slice(5);
      state.keys.add(key.startsWith("arrow")
        ? `Arrow${direction[0].toUpperCase()}${direction.slice(1)}`
        : key);
    }
  });

  window.addEventListener("keyup", (event) => {
    const key = event.key.toLowerCase();
    if (key.startsWith("arrow")) {
      const direction = key.slice(5);
      state.keys.delete(`Arrow${direction[0].toUpperCase()}${direction.slice(1)}`);
    } else {
      state.keys.delete(key);
    }
  });

  window.addEventListener("blur", () => {
    state.keys.clear();
  });

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state.phase === "playing") pauseGame();
  });

  resize();
  updateHud();
  window.requestAnimationFrame(frame);
})();
