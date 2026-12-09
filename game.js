(() => {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D context is unavailable.");

  const ui = {
    title: document.getElementById("title-screen"),
    pause: document.getElementById("pause-screen"),
    result: document.getElementById("level-result-screen"),
    resultEyebrow: document.getElementById("level-result-eyebrow"),
    resultTitle: document.getElementById("level-result-title"),
    resultMessage: document.getElementById("level-result-message"),
    resultStats: document.getElementById("level-result-stats"),
    continue: document.getElementById("continue-button"),
    restartLevel: document.getElementById("restart-level-button"),
    tutorialCard: document.getElementById("tutorial-card"),
    tutorialStep: document.getElementById("tutorial-step"),
    tutorialTitle: document.getElementById("tutorial-title"),
    tutorialCopy: document.getElementById("tutorial-copy"),
    tutorialRequirement: document.getElementById("tutorial-requirement"),
    tutorialNext: document.getElementById("tutorial-next"),
    levelObjective: document.getElementById("level-objective"),
    levelProgress: document.querySelector(".level-progress"),
    levelProgressMeter: document.getElementById("level-progress-meter"),
    levelProgressValue: document.getElementById("level-progress-value"),
    sceneLabel: document.querySelector(".scene-label"),
    bottomBar: document.querySelector(".bottom-bar"),
    start: document.getElementById("start-button"),
    resume: document.getElementById("resume-button"),
    pauseRestart: document.getElementById("pause-restart-button"),
    pauseButton: document.getElementById("pause-button"),
    restart: document.getElementById("restart-button"),
    batteryOne: document.getElementById("battery-one-control"),
    batteryTwo: document.getElementById("battery-two-control"),
    batteryControls: [
      document.getElementById("battery-one-control"),
      document.getElementById("battery-two-control")
    ],
    batteryChargeButtons: [
      document.getElementById("battery-one-charge"),
      document.getElementById("battery-two-charge")
    ],
    batteryValues: [
      document.getElementById("battery-one-value"),
      document.getElementById("battery-two-value")
    ],
    batteryDetails: [
      document.getElementById("battery-one-detail"),
      document.getElementById("battery-two-detail")
    ],
    batteryMeters: [
      document.getElementById("battery-one-meter"),
      document.getElementById("battery-two-meter")
    ],
    batteryStatus: [
      document.getElementById("battery-one-status"),
      document.getElementById("battery-two-status")
    ],
    batteryCards: [
      document.getElementById("battery-one-card"),
      document.getElementById("battery-two-card")
    ],
    batteryIndicators: [
      document.getElementById("battery-one-indicator"),
      document.getElementById("battery-two-indicator")
    ],
    powerSource: document.getElementById("active-power-source"),
    powerSourceControl: document.getElementById("power-source-control"),
    powerAvailability: document.getElementById("total-power-availability"),
    batteryBalance: document.getElementById("battery-balance-status"),
    powerConsumptionRate: document.getElementById("power-consumption-rate"),
    powerConsumptionMode: document.getElementById("power-consumption-mode"),
    energyEfficiency: document.getElementById("energy-efficiency-status"),
    activeBatterySupply: document.getElementById("active-battery-supply"),
    totalRechargeRate: document.getElementById("total-recharge-rate"),
    rechargeSourceStatus: document.getElementById("recharge-source-status"),
    current: document.getElementById("current-control"),
    currentControlLabel: document.getElementById("current-control-label"),
    currentDirection: document.getElementById("current-direction"),
    circuitStatus: document.getElementById("circuit-status"),
    activeNodeCount: document.getElementById("active-node-count"),
    inactiveNodeCount: document.getElementById("inactive-node-count"),
    electricalNodes: [
      document.getElementById("node-battery-one"),
      document.getElementById("node-brush-one"),
      document.getElementById("node-rotor"),
      document.getElementById("node-brush-two"),
      document.getElementById("node-battery-two")
    ],
    brushOnePosition: document.getElementById("brush-one-position"),
    brushTwoPosition: document.getElementById("brush-two-position"),
    connectionIndicator: document.getElementById("connection-indicator"),
    connectionValue: document.getElementById("connection-value"),
    selectedBrushValue: document.getElementById("selected-brush-value"),
    selectedBrushOrientation: document.getElementById("selected-brush-orientation"),
    selectedBrushConnection: document.getElementById("selected-brush-connection"),
    activeContactCount: document.getElementById("active-contact-count"),
    disconnectedContactCount: document.getElementById("disconnected-contact-count"),
    brushCounterclockwise: document.getElementById("brush-counterclockwise"),
    brushClockwise: document.getElementById("brush-clockwise"),
    currentIndicator: document.getElementById("current-indicator"),
    currentValue: document.getElementById("current-value"),
    currentCaption: document.getElementById("current-caption"),
    rotorIndicator: document.getElementById("rotor-indicator"),
    rotorValue: document.getElementById("rotor-value"),
    rotorRpm: document.getElementById("rotor-rpm"),
    rotorTargetRpm: document.getElementById("rotor-target-rpm"),
    rotorDirection: document.getElementById("rotor-direction"),
    rotorSpeedMeter: document.getElementById("rotor-speed-meter"),
    rotorPowerStatus: document.getElementById("rotor-power-status"),
    rotorMechanicalStatus: document.getElementById("rotor-mechanical-status"),
    rotorInspection: document.getElementById("rotor-inspection"),
    rotorSpeedDown: document.getElementById("rotor-speed-down"),
    rotorSpeedUp: document.getElementById("rotor-speed-up"),
    gameStatus: document.getElementById("game-status"),
    gameStatusRing: document.getElementById("game-status-ring"),
    depthValue: document.getElementById("depth-value"),
    depthPressureReadout: document.getElementById("depth-pressure-readout"),
    depthZoneIndicator: document.getElementById("depth-zone-indicator"),
    depthZoneValue: document.getElementById("depth-zone-value"),
    pressureValue: document.getElementById("pressure-value"),
    playerSafetyValue: document.getElementById("player-safety-value"),
    depthHazardValue: document.getElementById("depth-hazard-value"),
    playerPositionX: document.getElementById("player-position-x"),
    playerPositionY: document.getElementById("player-position-y"),
    interactionIndicator: document.getElementById("interaction-indicator"),
    interactionStatus: document.getElementById("interaction-status"),
    interactionHint: document.getElementById("interaction-hint"),
    collisionIndicator: document.getElementById("collision-indicator"),
    collisionStatus: document.getElementById("collision-status"),
    selectedObject: document.getElementById("selected-object"),
    nearbyObject: document.getElementById("nearby-object"),
    interactionAvailability: document.getElementById("interaction-availability"),
    toast: document.getElementById("toast")
  };

  const initialBrushPositions = [1, 2];
  const state = {
    phase: "title",
    batteries: [true, true],
    batteryEnergy: [100, 100],
    batteryCapacity: [100, 100],
    batteryCharging: [false, false],
    batterySourceMode: 0,
    batteryWarningStates: [0, 0],
    batteryHudTimer: 0,
    batteryStats: {
      drainRate: 0,
      rechargeRate: 0,
      energySpent: 0,
      usefulEnergy: 0,
      efficiency: 100,
      mode: "IDLE · NO DRAW"
    },
    highDrainWarning: false,
    rapidDrainWarning: false,
    current: false,
    electrical: {
      flowOffset: 0,
      circuitConnected: false,
      contactsConnected: false,
      incorrectConnection: true,
      supplyAvailable: true,
      flowing: false,
      nodes: [false, false, false, false, false],
      activeNodeCount: 0,
      inactiveNodeCount: 5
    },
    rotorAngle: 0,
    rotorRpm: 0,
    rotorTargetRpm: 120,
    selectedRotorComponent: null,
    brushes: [
      { position: initialBrushPositions[0], angle: 0, targetAngle: 0, connected: false, moving: false, pulse: 0 },
      { position: initialBrushPositions[1], angle: Math.PI / 2, targetAngle: Math.PI / 2, connected: true, moving: false, pulse: 0 }
    ],
    selectedBrush: null,
    particles: [],
    sparks: Array.from({ length: 18 }, () => ({
      x: 0, y: 0, vx: 0, vy: 0, life: 0, radius: 1, warning: false
    })),
    sparkIndex: 0,
    width: 0,
    height: 0,
    pixelRatio: 1,
    lastFrame: 0,
    toastTimer: 0,
    hudTimer: 0,
    machine: { x: 0, y: 0, scale: 1 },
    bounds: { left: 32, right: 32, top: 100, bottom: 120 },
    depth: {
      areaTop: 0,
      areaBottom: 0,
      gradient: null,
      progress: 0,
      pressure: 48.2,
      meters: 4820,
      zone: 0,
      blocked: false,
      initialized: false,
      hudTimer: 0
    },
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
    pointer: { x: 0, y: 0 },
    collision: {
      obstacles: [],
      feedbackTarget: null,
      feedbackTimer: 0,
      debug: false
    },
    level: {
      tutorialIndex: 0,
      elapsed: 0,
      objectiveHold: 0,
      objectiveDuration: 6,
      depletionTimer: 0,
      movementLearned: false,
      reachedCommutator: false,
      selectedBrushOne: false,
      brushOneAligned: false,
      circuitEstablished: false,
      rotorStarted: false,
      tutorialTimer: 0
    }
  };

  const random = (min, max) => min + Math.random() * (max - min);
  const batteryChargeRate = 4.5;
  const baselineDepthMeters = 4820;
  const baselinePressureMpa = 48.2;
  const pressureDepthRangeMeters = 550;
  const pressureRangeMpa = 5.5;
  const safeDepthLimit = 0.45;
  const warningDepthLimit = 0.68;
  const crushingDepthLimit = 0.9;
  const lowBatteryThreshold = 25;
  const criticalBatteryThreshold = 10;
  const targetNames = {
    commutator: "COMMUTATOR SWITCH",
    batteryOne: "BATTERY 01",
    batteryTwo: "BATTERY 02",
    brushOne: "BRUSH CONTACT 01",
    brushTwo: "BRUSH CONTACT 02",
    rotor: "MAIN ROTOR",
    gearOne: "DRIVE GEAR 01",
    gearTwo: "DRIVE GEAR 02",
    depthGate: "CRUSHING DEPTH GATE",
    trenchBoundary: "TRENCH BOUNDARY"
  };
  const levelOneTutorial = [
    {
      title: "WELCOME TO ABYSSAL INITIATION",
      copy: "Restore power to the trench commutator, start the rotor, and hold steady power to complete your first operation.",
      requirement: "Press CONTINUE or Enter to begin.",
      target: null
    },
    {
      title: "LEARN TO MOVE",
      copy: "Use WASD or the arrow keys to swim around the chamber. Movement creates a small trail of bubbles.",
      requirement: "Move once, then acknowledge this instruction.",
      target: null
    },
    {
      title: "APPROACH THE COMMUTATOR",
      copy: "Swim toward the central machine. Get close enough to work on its brush contacts.",
      requirement: "Approach the machine, then acknowledge.",
      target: "commutator"
    },
    {
      title: "SELECT BRUSH CONTACT 01",
      copy: "Click the upper brush marked BR1, or press Tab until Brush 01 is selected.",
      requirement: "Select Brush 01, then acknowledge.",
      target: "brushOne"
    },
    {
      title: "ALIGN THE CONTACTS",
      copy: "With Brush 01 selected, press Q once to rotate it counterclockwise from 3 o'clock to 12 o'clock. Brush 02 is already at 6.",
      requirement: "Align Brush 01 at 12 o'clock, then acknowledge.",
      target: "brushOne"
    },
    {
      title: "CLOSE THE CIRCUIT",
      copy: "When both brushes settle into the correct positions, their contacts reconnect and the commutator circuit is ready.",
      requirement: "Wait for CONNECTION RESTORED, then acknowledge.",
      target: "commutator"
    },
    {
      title: "ACTIVATE THE ROTOR",
      copy: "Press Space to engage direct current. The rotor needs valid current and both batteries online to accelerate.",
      requirement: "Restore current and bring the rotor above 45 RPM.",
      target: "rotor"
    },
    {
      title: "MEET BATTERY 01 AND 02",
      copy: "Both batteries supply the circuit together. Their charge, online state, and active supply are shown in the telemetry above.",
      requirement: "Review both battery readouts, then acknowledge.",
      target: "batteries"
    },
    {
      title: "MANAGE YOUR ENERGY",
      copy: "Higher rotor speeds use more energy. Charging is available during a dive: use C for the lower battery, or its CHARGE control.",
      requirement: "Keep both batteries available; charging is optional.",
      target: "batteries"
    },
    {
      title: "HOLD POWER FOR SIX SECONDS",
      copy: "Keep the circuit connected, current flowing, and rotor above 60 RPM. An interruption resets this hold.",
      requirement: "Maintain the required power until the progress meter completes.",
      target: "rotor"
    }
  ];
  const interactionTargets = [
    "commutator", "batteryOne", "batteryTwo",
    "brushOne", "brushTwo", "rotor", "gearOne", "gearTwo"
  ];
  const playerHalfWidth = 9;
  const playerHalfHeight = 11;
  const playerCollisionBounds = { x: 0, y: 0, width: playerHalfWidth * 2, height: playerHalfHeight * 2 };
  const connectorPoints = [[-89, -68], [89, -68], [-132, 1], [132, 1]];
  const brushPositions = [
    { angle: -Math.PI / 2, label: "12 O'CLOCK" },
    { angle: 0, label: "3 O'CLOCK" },
    { angle: Math.PI / 2, label: "6 O'CLOCK" },
    { angle: Math.PI, label: "9 O'CLOCK" }
  ];
  const electricalNodeLabels = ["BATTERY 01", "BRUSH 01", "ROTOR", "BRUSH 02", "BATTERY 02"];
  const brushPoints = [{ x: 0, y: -54 }, { x: 0, y: 54 }];
  const batteryCablePoints = [
    [[-181, 1], [-132, 1], [-132, -68], [-88, -68]],
    [[181, 1], [132, 1], [132, -68], [88, -68]]
  ];
  const brushCablePoints = [
    [[-88, -68], [-69, -51], [0, 0], [0, 0]],
    [[88, -68], [69, -51], [0, 0], [0, 0]]
  ];

  function updateBrushPoint(index) {
    const brush = state.brushes[index];
    brushPoints[index].x = Math.cos(brush.angle) * 54;
    brushPoints[index].y = Math.sin(brush.angle) * 54;
    brushCablePoints[index][2][0] = brushPoints[index].x * 0.55;
    brushCablePoints[index][2][1] = brushPoints[index].y * 0.55;
    brushCablePoints[index][3][0] = brushPoints[index].x;
    brushCablePoints[index][3][1] = brushPoints[index].y;
  }

  function areBrushContactsAligned() {
    return (state.brushes[0].position + 2) % brushPositions.length === state.brushes[1].position;
  }

  function getActiveContactCount() {
    let activeContacts = 0;
    for (const brush of state.brushes) {
      if (brush.connected) activeContacts += 1;
    }
    return activeContacts;
  }

  function syncElectricalSystem(delta = 0, showTransitionSparks = true) {
    const electrical = state.electrical;
    const previouslyFlowing = electrical.flowing;
    const contactsConnected = state.brushes.every((brush) => brush.connected && !brush.moving);
    const incorrectConnection = !areBrushContactsAligned();
    const circuitConnected = contactsConnected && !incorrectConnection;
    const supplyAvailable = state.batteries[0] && state.batteries[1] &&
      state.batteryEnergy[0] > 0 && state.batteryEnergy[1] > 0;

    electrical.contactsConnected = contactsConnected;
    electrical.incorrectConnection = incorrectConnection;
    electrical.circuitConnected = circuitConnected;
    electrical.supplyAvailable = supplyAvailable;
    const flowing = state.current && isCircuitReady();
    electrical.flowing = flowing;
    if (flowing) electrical.flowOffset = (electrical.flowOffset + delta * 42) % 18;
    if (flowing !== previouslyFlowing) {
      for (let index = 0; index < electrical.nodes.length; index += 1) {
        electrical.nodes[index] = flowing;
      }
      electrical.activeNodeCount = flowing ? electrical.nodes.length : 0;
      electrical.inactiveNodeCount = electrical.nodes.length - electrical.activeNodeCount;
      if (showTransitionSparks) spawnElectricalSparks(!flowing);
    }
  }

  function isAnyBrushMoving() {
    return state.brushes[0].moving || state.brushes[1].moving;
  }

  function resetBrushContacts() {
    for (let index = 0; index < state.brushes.length; index += 1) {
      const brush = state.brushes[index];
      brush.position = initialBrushPositions[index];
      brush.angle = brushPositions[brush.position].angle;
      brush.targetAngle = brush.angle;
      brush.connected = index !== 0;
      brush.moving = false;
      brush.pulse = 0;
      updateBrushPoint(index);
    }
  }

  updateBrushPoint(0);
  updateBrushPoint(1);

  function updateMachineBounds() {
    state.machine.x = state.width * 0.5;
    const sceneBottom = ui.sceneLabel.getBoundingClientRect().bottom;
    const sceneFloor = ui.bottomBar.getBoundingClientRect().top;
    const availableHeight = Math.max(120, sceneFloor - sceneBottom - 12);
    state.machine.y = (sceneBottom + sceneFloor) / 2;
    state.machine.scale = Math.min(state.width / 1100, state.height / 700, availableHeight / 202, 1.15);
  }

  function clampPlayerToBounds() {
    const player = state.player;
    player.x = Math.max(state.bounds.left, Math.min(state.bounds.right, player.x));
    player.y = Math.max(state.bounds.top, Math.min(state.bounds.bottom, player.y));
  }

  function rectanglesOverlap(first, second) {
    return first.x < second.x + second.width &&
      first.x + first.width > second.x &&
      first.y < second.y + second.height &&
      first.y + first.height > second.y;
  }

  function circlesOverlap(firstX, firstY, firstRadius, secondX, secondY, secondRadius) {
    const dx = firstX - secondX;
    const dy = firstY - secondY;
    const combinedRadius = firstRadius + secondRadius;
    return dx * dx + dy * dy <= combinedRadius * combinedRadius;
  }

  function circleContainsPoint(x, y, centerX, centerY, radius) {
    const dx = x - centerX;
    const dy = y - centerY;
    return dx * dx + dy * dy <= radius * radius;
  }

  function pointInRectangle(x, y, rectangle) {
    return x >= rectangle.x && x <= rectangle.x + rectangle.width &&
      y >= rectangle.y && y <= rectangle.y + rectangle.height;
  }

  function rebuildCollisionWorld() {
    const scale = state.machine.scale;
    const obstacles = state.collision.obstacles;
    obstacles.length = 0;
    obstacles.push({
      target: "commutator",
      x: state.machine.x - 113 * scale,
      y: state.machine.y - 101 * scale,
      width: 226 * scale,
      height: 202 * scale
    });
    for (let index = 0; index < 2; index += 1) {
      const target = index === 0 ? "batteryOne" : "batteryTwo";
      const centerX = targetX(target);
      obstacles.push({
        target,
        x: centerX - 31 * scale,
        y: state.machine.y - 48 * scale,
        width: 62 * scale,
        height: 90 * scale
      });
    }
  }

  function findSolidCollisionAt(x, y) {
    const bounds = playerCollisionBounds;
    bounds.x = x - playerHalfWidth;
    bounds.y = y - playerHalfHeight;
    for (const obstacle of state.collision.obstacles) {
      if (rectanglesOverlap(bounds, obstacle)) return obstacle;
    }
    return null;
  }

  function movePlayerAxis(axis, distance) {
    if (distance === 0) return;
    const player = state.player;
    const velocityKey = axis === "x" ? "vx" : "vy";
    const minimum = axis === "x" ? state.bounds.left : state.bounds.top;
    const maximum = axis === "x" ? state.bounds.right : state.bounds.bottom;
    const steps = Math.max(1, Math.ceil(Math.abs(distance) / 4));
    const step = distance / steps;
    for (let index = 0; index < steps; index += 1) {
      const candidate = player[axis] + step;
      if (candidate < minimum || candidate > maximum) {
        player[axis] = Math.max(minimum, Math.min(maximum, candidate));
        player[velocityKey] = 0;
        state.collision.feedbackTarget = "trenchBoundary";
        state.collision.feedbackTimer = 0.22;
        break;
      }
      const collision = findSolidCollisionAt(
        axis === "x" ? candidate : player.x,
        axis === "y" ? candidate : player.y
      );
      if (collision) {
        player[velocityKey] = 0;
        state.collision.feedbackTarget = collision.target;
        state.collision.feedbackTimer = 0.32;
        break;
      }
      player[axis] = candidate;
    }
  }

  function drawCollisionFeedback() {
    const collision = state.collision;
    if (collision.feedbackTimer > 0) {
      let obstacle = null;
      for (const item of collision.obstacles) {
        if (item.target === collision.feedbackTarget) {
          obstacle = item;
          break;
        }
      }
      context.save();
      context.globalAlpha = Math.min(1, collision.feedbackTimer * 4);
      context.strokeStyle = "#eb756f";
      context.lineWidth = 2;
      context.shadowBlur = 10;
      context.shadowColor = "#eb756f";
      if (obstacle) {
        context.strokeRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
      } else if (collision.feedbackTarget === "depthGate") {
        const gateY = state.depth.areaTop +
          (state.depth.areaBottom - state.depth.areaTop) * crushingDepthLimit;
        context.beginPath();
        context.moveTo(0, gateY);
        context.lineTo(state.width, gateY);
        context.stroke();
      } else if (collision.feedbackTarget === "trenchBoundary") {
        context.strokeRect(
          state.bounds.left,
          state.bounds.top,
          state.bounds.right - state.bounds.left,
          state.bounds.bottom - state.bounds.top
        );
      }
      context.restore();
    }
    if (!collision.debug) return;

    context.save();
    context.lineWidth = 1;
    context.setLineDash([4, 3]);
    context.strokeStyle = "#eb756f";
    for (const obstacle of collision.obstacles) {
      context.strokeRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    }
    context.setLineDash([2, 4]);
    context.strokeStyle = "#62e5e2";
    for (const target of interactionTargets) {
      context.beginPath();
      context.arc(targetX(target), targetY(target), targetRadius(target), 0, Math.PI * 2);
      context.stroke();
    }
    context.setLineDash([]);
    context.strokeStyle = "#f4d28e";
    context.strokeRect(
      state.player.x - playerHalfWidth,
      state.player.y - playerHalfHeight,
      playerCollisionBounds.width,
      playerCollisionBounds.height
    );
    context.restore();
  }

  function getPlayerSpawnX() {
    const desiredOffset = Math.max(175, 340 * state.machine.scale);
    const availableOffset = Math.max(0, state.machine.x - state.bounds.left - 24);
    return state.machine.x - Math.min(desiredOffset, availableOffset);
  }

  function getPlayerSpawnY() {
    const depthSpan = Math.max(1, state.depth.areaBottom - state.depth.areaTop);
    return state.depth.areaTop + depthSpan * 0.36;
  }

  function createDepthGradient() {
    const gradient = context.createLinearGradient(
      0, state.depth.areaTop, 0, state.depth.areaBottom
    );
    gradient.addColorStop(0, "#62e5e200");
    gradient.addColorStop(safeDepthLimit, "#62e5e206");
    gradient.addColorStop(safeDepthLimit + 0.01, "#e8c1760b");
    gradient.addColorStop(warningDepthLimit, "#e8c17612");
    gradient.addColorStop(warningDepthLimit + 0.01, "#f1ae7d15");
    gradient.addColorStop(crushingDepthLimit - 0.02, "#eb756f1d");
    gradient.addColorStop(crushingDepthLimit, "#e85e6425");
    gradient.addColorStop(1, "#e3464e30");
    state.depth.gradient = gradient;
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
    state.depth.areaTop = Math.min(
      state.bounds.bottom - 80,
      Math.max(state.bounds.top, ui.sceneLabel.getBoundingClientRect().bottom)
    );
    state.depth.areaBottom = state.bounds.bottom;
    createDepthGradient();
    rebuildCollisionWorld();
    if (!state.player.initialized) {
      state.player.x = getPlayerSpawnX();
      state.player.y = getPlayerSpawnY();
      state.player.initialized = true;
    }
    clampPlayerToBounds();
    if (findSolidCollisionAt(state.player.x, state.player.y)) {
      state.player.x = getPlayerSpawnX();
      state.player.y = getPlayerSpawnY();
      state.player.vx = 0;
      state.player.vy = 0;
      clampPlayerToBounds();
    }
    state.depth.blocked = false;
    state.depth.initialized = false;
    updateDepthSystem(0, false);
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
    drawIntroInfrastructure();
  }

  function drawIntroInfrastructure() {
    const { width, height, machine, bounds } = state;
    const scale = machine.scale;
    const platformY = Math.min(height - 8, bounds.bottom - 18 * scale);
    const platformLeft = Math.max(12, machine.x - 330 * scale);
    const platformRight = Math.min(width - 12, machine.x + 330 * scale);

    context.save();
    context.globalAlpha = 0.62;
    context.fillStyle = "#0a1922";
    context.fillRect(platformLeft, platformY, platformRight - platformLeft, 9 * scale);
    context.strokeStyle = "#54717a";
    context.lineWidth = Math.max(1, 2 * scale);
    context.beginPath();
    context.moveTo(platformLeft, platformY);
    context.lineTo(platformRight, platformY);
    context.stroke();
    context.strokeStyle = "#1e3944";
    context.lineWidth = Math.max(2, 5 * scale);
    context.beginPath();
    context.moveTo(0, machine.y + 76 * scale);
    context.lineTo(machine.x - 144 * scale, machine.y + 76 * scale);
    context.moveTo(machine.x + 144 * scale, machine.y + 76 * scale);
    context.lineTo(width, machine.y + 76 * scale);
    context.stroke();
    context.strokeStyle = "#66838a";
    context.lineWidth = Math.max(1, scale);
    context.beginPath();
    context.moveTo(0, machine.y + 73 * scale);
    context.lineTo(machine.x - 144 * scale, machine.y + 73 * scale);
    context.moveTo(machine.x + 144 * scale, machine.y + 73 * scale);
    context.lineTo(width, machine.y + 73 * scale);
    context.stroke();

    for (let side = 0; side < 2; side += 1) {
      const supportX = side === 0 ? platformLeft + 34 * scale : platformRight - 34 * scale;
      context.strokeStyle = "#38535d";
      context.lineWidth = Math.max(1, 3 * scale);
      context.beginPath();
      context.moveTo(supportX, platformY + 5 * scale);
      context.lineTo(supportX, Math.min(height, platformY + 42 * scale));
      context.stroke();
      context.fillStyle = "#73c7c5";
      context.beginPath();
      context.arc(supportX, platformY + 4 * scale, 2 * scale, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawDepthZones(time) {
    const depth = state.depth;
    const span = depth.areaBottom - depth.areaTop;
    if (!depth.gradient || span <= 0) return;

    context.save();
    context.fillStyle = depth.gradient;
    context.fillRect(0, depth.areaTop, state.width, span);

    const warningY = depth.areaTop + span * safeDepthLimit;
    const criticalY = depth.areaTop + span * warningDepthLimit;
    const crushingY = depth.areaTop + span * crushingDepthLimit;
    context.setLineDash([5, 8]);
    context.lineWidth = 1;
    context.strokeStyle = "#e8c17635";
    context.beginPath();
    context.moveTo(0, warningY);
    context.lineTo(state.width, warningY);
    context.stroke();
    context.strokeStyle = "#eb756f42";
    context.beginPath();
    context.moveTo(0, criticalY);
    context.lineTo(state.width, criticalY);
    context.stroke();

    context.setLineDash(depth.blocked ? [] : [7, 5]);
    context.strokeStyle = depth.blocked ? "#f0766db8" : "#eb756f77";
    context.lineWidth = depth.blocked ? 1.5 : 1;
    context.beginPath();
    context.moveTo(0, crushingY);
    context.lineTo(state.width, crushingY);
    context.stroke();
    context.setLineDash([]);

    const pulse = 0.38 + Math.sin(time * 2.1) * 0.08;
    context.globalAlpha = pulse;
    context.strokeStyle = "#f08c7b";
    context.lineWidth = 1;
    for (const x of [18, state.width - 18]) {
      context.beginPath();
      context.moveTo(x - 5, crushingY - 5);
      context.lineTo(x, crushingY);
      context.lineTo(x - 5, crushingY + 5);
      context.stroke();
    }

    if (depth.zone >= 2) {
      context.globalAlpha = depth.zone === 2 ? 0.11 : 0.18;
      context.strokeStyle = "#f18e85";
      context.lineWidth = 1;
      const distortionTop = criticalY;
      const distortionHeight = Math.max(1, crushingY - criticalY);
      for (let index = 0; index < 3; index += 1) {
        const y = distortionTop + ((time * 9 + index * 17) % distortionHeight);
        context.beginPath();
        context.moveTo(0, y);
        context.quadraticCurveTo(state.width * 0.28, y - 3, state.width * 0.52, y);
        context.quadraticCurveTo(state.width * 0.77, y + 3, state.width, y);
        context.stroke();
      }
    }
    context.restore();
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
    const tutorialStep = levelOneTutorial[state.level.tutorialIndex];
    const tutorialTarget = tutorialStep ? tutorialStep.target : null;
    return tutorialTarget === target ||
      (tutorialTarget === "batteries" && (target === "batteryOne" || target === "batteryTwo")) ||
      state.nearbyTarget === target ||
      state.selectedTarget === target ||
      state.hoveredTarget === target ||
      (target === "brushOne" && state.selectedBrush === 0) ||
      (target === "brushTwo" && state.selectedBrush === 1);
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

  function drawCable(points, energized, warning, direction) {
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
    context.strokeStyle = warning ? "#f1ae7d" : energized ? "#62e5e2" : "#35515a";
    context.lineWidth = energized ? 2 : 1.5;
    if (energized || warning) {
      context.shadowBlur = 12;
      context.shadowColor = warning ? "#f1ae7d" : "#62e5e2";
    }
    context.stroke();
    if (energized) {
      context.beginPath();
      context.moveTo(points[0][0], points[0][1]);
      for (let index = 1; index < points.length; index += 1) {
        context.lineTo(points[index][0], points[index][1]);
      }
      context.setLineDash([3, 8]);
      context.lineDashOffset = -state.electrical.flowOffset * direction;
      context.strokeStyle = "#d5fffa";
      context.lineWidth = 1.2;
      context.shadowBlur = 7;
      context.shadowColor = "#62e5e2";
      context.stroke();
    }
    context.restore();
  }

  function drawBrushContacts(time) {
    for (let index = 0; index < state.brushes.length; index += 1) {
      const brush = state.brushes[index];
      const point = brushPoints[index];
      const target = index === 0 ? "brushOne" : "brushTwo";
      const selected = state.selectedBrush === index;
      const highlighted = selected || state.hoveredTarget === target;
      const vibration = brush.moving ? Math.sin(time * 70) * 1.2 : 0;
      const contactY = point.y - 2 + vibration;
      context.save();
      context.lineCap = "round";
      context.strokeStyle = highlighted ? "#8ff2e8" : brush.connected ? "#769397" : "#b47f63";
      context.lineWidth = selected ? 5 : 4;
      context.beginPath();
      context.moveTo(0, -2);
      context.lineTo(point.x * 0.76, point.y * 0.76 - 2 + vibration);
      context.stroke();

      context.fillStyle = "#182d35";
      context.strokeStyle = highlighted ? "#8ff2e8" : brush.connected ? "#a8bdba" : "#d49a72";
      context.lineWidth = selected ? 2 : 1;
      context.shadowBlur = highlighted ? 10 + Math.sin(time * 8) * 2 : brush.pulse * 8;
      context.shadowColor = "#62e5e2";
      context.beginPath();
      context.arc(point.x, contactY, 8 + brush.pulse * 2, 0, Math.PI * 2);
      context.fill();
      context.stroke();
      context.shadowBlur = 0;
      context.fillStyle = brush.connected ? "#74f0e5" : "#f1ae7d";
      context.beginPath();
      context.arc(point.x, contactY, 2.5 + brush.pulse, 0, Math.PI * 2);
      context.fill();
      if (highlighted) {
        context.strokeStyle = "#62e5e299";
        context.lineWidth = 1;
        context.beginPath();
        context.arc(point.x, contactY, 12, 0, Math.PI * 2);
        context.stroke();
      }

      context.fillStyle = "#d1e5e0";
      context.font = "7px monospace";
      context.textAlign = point.x === 0 ? "left" : point.x > 0 ? "left" : "right";
      const labelX = point.x + (point.x === 0 || point.x > 0 ? 10 : -10);
      const labelY = contactY + (point.y < 0 ? -6 : 8);
      context.fillText(`B${index + 1}`, labelX, labelY);
      context.restore();
    }
  }

  function drawElectricalSparks() {
    context.save();
    for (const spark of state.sparks) {
      if (spark.life <= 0) continue;
      context.globalAlpha = Math.min(1, spark.life * 2);
      context.lineWidth = spark.radius;
      context.strokeStyle = spark.warning ? "#f1ae7d" : "#9ffff1";
      context.beginPath();
      context.moveTo(spark.x, spark.y);
      context.lineTo(spark.x - spark.vx * 0.025, spark.y - spark.vy * 0.025);
      context.stroke();
    }
    context.restore();
  }

  function drawRotorGear(x, y, radius, angle, toothCount, innerRadius, highlighted, active) {
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    context.beginPath();
    const steps = toothCount * 4;
    for (let index = 0; index < steps; index += 1) {
      const toothRadius = index % 4 < 2 ? radius : radius - 2.5;
      const toothAngle = index * Math.PI * 2 / steps;
      const px = Math.cos(toothAngle) * toothRadius;
      const py = Math.sin(toothAngle) * toothRadius;
      if (index === 0) context.moveTo(px, py);
      else context.lineTo(px, py);
    }
    context.closePath();
    context.fillStyle = active ? "#36575d" : "#34464d";
    context.strokeStyle = highlighted ? "#a4fff2" : active ? "#79e8df" : "#91a5a2";
    context.lineWidth = highlighted ? 1.8 : 1.2;
    context.shadowBlur = highlighted ? 11 : active ? 5 : 0;
    context.shadowColor = "#62e5e2";
    context.fill();
    context.stroke();
    context.shadowBlur = 0;

    context.fillStyle = "#10212a";
    context.beginPath();
    context.arc(0, 0, innerRadius, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#809a9a";
    context.lineWidth = 0.8;
    context.stroke();
    for (let pocket = 0; pocket < 4; pocket += 1) {
      const pocketAngle = pocket * Math.PI / 2;
      context.fillStyle = "#07151d";
      context.beginPath();
      context.arc(
        Math.cos(pocketAngle) * innerRadius * 0.67,
        Math.sin(pocketAngle) * innerRadius * 0.67,
        Math.max(1, innerRadius * 0.16),
        0,
        Math.PI * 2
      );
      context.fill();
    }
    context.fillStyle = "#263b44";
    context.beginPath();
    context.arc(0, 0, Math.max(2.5, innerRadius * 0.38), 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = highlighted ? "#baf8f0" : "#a2b7b2";
    context.lineWidth = 0.8;
    context.stroke();
    if (highlighted) {
      context.strokeStyle = "#8ff2e899";
      context.lineWidth = 1;
      context.beginPath();
      context.arc(0, 0, radius + 4, 0, Math.PI * 2);
      context.stroke();
    }
    context.restore();
  }

  function drawRotorMechanism(active) {
    context.save();
    context.translate(0, -2);

    context.strokeStyle = "#4a646b";
    context.lineWidth = 5;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(-62, 20);
    context.moveTo(0, 0);
    context.lineTo(62, 20);
    context.stroke();
    context.strokeStyle = active ? "#75e9e1" : "#819698";
    context.lineWidth = 1.3;
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(-62, 20);
    context.moveTo(0, 0);
    context.lineTo(62, 20);
    context.stroke();

    context.strokeStyle = active ? "#89ede4" : "#71868b";
    context.lineWidth = 2;
    context.beginPath();
    context.arc(0, 0, 54, 0, Math.PI * 2);
    context.stroke();
    context.strokeStyle = "#d1e3dc66";
    context.lineWidth = 0.8;
    context.beginPath();
    context.arc(0, 0, 51, -Math.PI * 0.8, -Math.PI * 0.15);
    context.stroke();

    drawRotorGear(
      0, 0, 48, state.rotorAngle, 16, 31,
      isTargetHighlighted("rotor"), active
    );
    context.save();
    context.rotate(state.rotorAngle);
    context.fillStyle = "#263b44";
    for (let blade = 0; blade < 4; blade += 1) {
      context.save();
      context.rotate(blade * Math.PI / 2);
      context.beginPath();
      context.roundRect(-7, -47, 14, 42, 4);
      context.fill();
      context.strokeStyle = active ? "#95f2e8" : "#71878a";
      context.lineWidth = 1.5;
      context.stroke();
      context.restore();
    }
    context.strokeStyle = active ? "#b8fff3" : "#9eafaa";
    context.lineWidth = 1.2;
    context.beginPath();
    context.arc(0, 0, 43, -Math.PI * 0.8, -Math.PI * 0.15);
    context.stroke();
    context.restore();

    const gearAngle = -state.rotorAngle * (48 / 18);
    drawRotorGear(
      -62, 20, 18, gearAngle, 10, 7,
      isTargetHighlighted("gearOne"), active
    );
    drawRotorGear(
      62, 20, 18, gearAngle, 10, 7,
      isTargetHighlighted("gearTwo"), active
    );

    const highlightedRotor = isTargetHighlighted("rotor");
    context.fillStyle = "#07131c";
    context.strokeStyle = active ? "#75e9e1" : "#769095";
    context.lineWidth = 2;
    context.beginPath();
    context.arc(0, 0, 15, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.fillStyle = active ? "#74f0e5" : "#82979a";
    context.shadowBlur = active ? 13 : 0;
    context.shadowColor = "#62e5e2";
    context.beginPath();
    context.arc(0, 0, 4, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;
    if (highlightedRotor) {
      context.strokeStyle = "#a4fff2";
      context.lineWidth = 1.2;
      context.beginPath();
      context.arc(0, 0, 21, 0, Math.PI * 2);
      context.stroke();
    }
    context.restore();
  }

  function getBatteryPercent(index) {
    return state.batteryCapacity[index] > 0
      ? state.batteryEnergy[index] / state.batteryCapacity[index] * 100
      : 0;
  }

  function isBatteryAvailable(index) {
    return state.batteries[index] && state.batteryEnergy[index] > 0;
  }

  function formatRechargeTime(seconds) {
    const totalSeconds = Math.ceil(seconds);
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  function getNetRechargeRate(index) {
    if (!state.batteryCharging[index]) return 0;
    const batteryLoad = state.batteryStats.drainRate * getBatteryLoadShare(index);
    return Math.max(0, batteryChargeRate - batteryLoad);
  }

  function drawBattery(x, y, number, online, highlighted, percent, charging) {
    const warningColor = percent <= criticalBatteryThreshold
      ? "#eb756f"
      : percent <= lowBatteryThreshold ? "#f1ae7d" : "#62e5e2";
    context.save();
    context.translate(x, y);
    context.fillStyle = "#091822";
    context.strokeStyle = highlighted ? "#70e9e2" : online ? warningColor : "#42555b";
    context.lineWidth = 1;
    context.shadowBlur = highlighted ? 13 : charging ? 6 : online ? 4 : 0;
    context.shadowColor = charging ? "#8ff2e8" : warningColor;
    context.beginPath();
    context.roundRect(-31, -42, 62, 84, 5);
    context.fill();
    context.stroke();
    context.shadowBlur = 0;
    context.fillStyle = "#243841";
    context.fillRect(-10, -48, 20, 6);
    context.fillStyle = "#263b44";
    context.fillRect(-22, 24, 44, 4);
    context.fillStyle = warningColor;
    context.globalAlpha = online || charging ? 0.95 : 0.35;
    context.fillRect(-22, 24, 44 * Math.max(0, Math.min(1, percent / 100)), 4);
    context.globalAlpha = 1;
    context.fillStyle = "#93acb0";
    context.font = "9px monospace";
    context.textAlign = "center";
    context.fillText(`CELL 0${number}`, 0, -18);
    context.fillStyle = online ? "#d7f5ee" : "#829195";
    context.font = "16px monospace";
    context.fillText(online ? "◆" : "◇", 0, 9);
    context.fillStyle = charging ? "#8ff2e8" : online ? warningColor : "#f1ae7d";
    context.font = "7px monospace";
    context.fillText(charging ? "CHARGING" : online ? "ONLINE" : percent <= 0 ? "DEPLETED" : "OFFLINE", 0, 18);
    context.fillStyle = warningColor;
    context.font = "6px monospace";
    context.fillText(`${Math.round(percent)}%`, 0, 34);
    context.restore();
  }

  function drawMachine() {
    const { x, y, scale } = state.machine;
    const electrical = state.electrical;
    const active = isCurrentFlowing();
    const warning = electrical.incorrectConnection || !electrical.contactsConnected;
    const vibration = state.rotorRpm > 2
      ? Math.sin(performance.now() * 0.048) * Math.min(0.45, state.rotorRpm / 260)
      : 0;
    context.save();
    context.translate(x, y + vibration);
    context.scale(scale, scale);

    const machineGlow = context.createRadialGradient(0, 0, 15, 0, 0, 260);
    machineGlow.addColorStop(0, active ? "#35e7df20" : "#43898e13");
    machineGlow.addColorStop(1, "#08172000");
    context.fillStyle = machineGlow;
    context.fillRect(-280, -250, 560, 500);

    drawCable(batteryCablePoints[0], state.batteries[0] && active, warning, 1);
    drawCable(batteryCablePoints[1], state.batteries[1] && active, warning, -1);

    drawBattery(
      -210, 0, 1, state.batteries[0], isTargetHighlighted("batteryOne"),
      getBatteryPercent(0), state.batteryCharging[0]
    );
    drawBattery(
      210, 0, 2, state.batteries[1], isTargetHighlighted("batteryTwo"),
      getBatteryPercent(1), state.batteryCharging[1]
    );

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

    drawCable(brushCablePoints[0], active && state.brushes[0].connected, warning, 1);
    drawCable(brushCablePoints[1], active && state.brushes[1].connected, warning, -1);

    context.fillStyle = "#a9c1c0";
    context.textAlign = "center";
    context.font = "9px monospace";
    context.fillText("NAUTILUS / ROTOR ASSEMBLY", 0, -71);

    drawRotorMechanism(active);
    drawBrushContacts(performance.now() / 1000);

    context.fillStyle = "#0b1a22";
    context.strokeStyle = active ? "#62e5e2" : "#71878a";
    context.lineWidth = 1.5;
    context.beginPath();
    context.roundRect(-32, 63, 64, 30, 4);
    context.fill();
    context.stroke();
    context.fillStyle = active ? "#62e5e2" : "#819396";
    context.font = "8px monospace";
    context.fillText(active
      ? "DC CURRENT  B1 → B2"
      : electrical.incorrectConnection
        ? "INCORRECT CONTACT"
        : !electrical.contactsConnected
          ? "CIRCUIT OPEN"
          : state.current && !electrical.supplyAvailable
            ? "SUPPLY INTERRUPTED"
            : "CIRCUIT STANDBY", 0, 82);

    for (const [px, py] of connectorPoints) {
      context.fillStyle = active ? "#74f0e5" : warning ? "#f1ae7d" : "#52666c";
      context.beginPath();
      context.arc(px, py, active ? 3 : 2, 0, Math.PI * 2);
      context.fill();
    }
    if (isTargetHighlighted("commutator")) {
      context.save();
      context.strokeStyle = "#62e5e266";
      context.lineWidth = 1;
      context.setLineDash([4, 4]);
      context.beginPath();
      context.arc(0, -2, 62, 0, Math.PI * 2);
      context.stroke();
      context.setLineDash([]);
      context.restore();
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
        context.fillText(state.selectedBrush === null ? "CLICK CONTACT / TAB SELECT" : "Q / E TURN SELECTED CONTACT", 0, 122);
      }
      context.restore();
    }
    context.restore();
  }

  function drawScene(delta) {
    const time = performance.now() / 1000;
    drawBackground(time);
    drawDepthZones(time);
    drawMachine();
    drawElectricalSparks();
    if (state.phase === "playing") drawParticles(delta);
    else drawParticles(Math.min(delta, 0.016));
    drawMovementBubbles();
    drawPlayer();
    drawCollisionFeedback();
  }

  function targetX(target) {
    if (target === "batteryOne") return state.machine.x - 210 * state.machine.scale;
    if (target === "batteryTwo") return state.machine.x + 210 * state.machine.scale;
    if (target === "brushOne") return state.machine.x + brushPoints[0].x * state.machine.scale;
    if (target === "brushTwo") return state.machine.x + brushPoints[1].x * state.machine.scale;
    if (target === "gearOne") return state.machine.x - 62 * state.machine.scale;
    if (target === "gearTwo") return state.machine.x + 62 * state.machine.scale;
    return state.machine.x;
  }

  function targetY(target) {
    if (target === "brushOne") return state.machine.y + (brushPoints[0].y - 2) * state.machine.scale;
    if (target === "brushTwo") return state.machine.y + (brushPoints[1].y - 2) * state.machine.scale;
    if (target === "rotor") return state.machine.y - 2 * state.machine.scale;
    if (target === "gearOne" || target === "gearTwo") return state.machine.y + 18 * state.machine.scale;
    return state.machine.y;
  }

  function targetRadius(target) {
    return target === "batteryOne" || target === "batteryTwo"
      ? 64
      : Math.max(116, 113 * state.machine.scale + playerHalfWidth + 4);
  }

  function isPlayerNear(target) {
    if (!target) return false;
    return circlesOverlap(
      state.player.x, state.player.y, 0,
      targetX(target), targetY(target), targetRadius(target)
    );
  }

  function isCircuitReady() {
    return state.electrical.circuitConnected && state.electrical.supplyAvailable;
  }

  function isCurrentFlowing() {
    return state.electrical.flowing;
  }

  function getInteractionTarget() {
    return state.nearbyTarget || state.selectedTarget;
  }

  function findTargetAt(x, y) {
    const scale = state.machine.scale;
    const localX = (x - state.machine.x) / scale;
    const localY = (y - state.machine.y) / scale;
    for (let index = 0; index < brushPoints.length; index += 1) {
      if (circleContainsPoint(localX, localY, brushPoints[index].x, brushPoints[index].y - 2, 13)) {
        return index === 0 ? "brushOne" : "brushTwo";
      }
    }
    if (circleContainsPoint(localX, localY, -62, 18, 18)) return "gearOne";
    if (circleContainsPoint(localX, localY, 62, 18, 18)) return "gearTwo";
    if (circleContainsPoint(localX, localY, 0, -2, 48)) return "rotor";
    for (const obstacle of state.collision.obstacles) {
      if (pointInRectangle(x, y, obstacle)) return obstacle.target;
    }
    return null;
  }

  function updateCollisionHud() {
    let status = "CLEAR";
    let severity = "";
    if (state.depth.blocked) {
      status = "DEPTH GATE BLOCKED";
      severity = "blocked";
    } else if (state.collision.feedbackTimer > 0) {
      status = `BLOCKED · ${targetNames[state.collision.feedbackTarget] || "MACHINERY"}`;
      severity = "blocked";
    } else if (state.depth.zone >= 2) {
      status = "CRITICAL PRESSURE";
      severity = "blocked";
    } else if (state.depth.zone === 1) {
      status = "DEPTH WARNING";
      severity = "warning";
    }

    const selected = state.selectedTarget ? targetNames[state.selectedTarget] : "NONE";
    const nearby = state.nearbyTarget ? targetNames[state.nearbyTarget] : "NONE";
    let availability = "OUT OF RANGE";
    if (state.phase === "paused") availability = "PAUSED";
    else if (state.phase !== "playing") availability = "INACTIVE";
    else if (state.selectedBrush !== null && isPlayerNear("commutator")) {
      availability = isAnyBrushMoving() ? "CONTACT MOVING" : "AVAILABLE";
    } else if (state.nearbyTarget) availability = "AVAILABLE";
    else if (state.selectedTarget) availability = "APPROACH";

    if (state.collision.debug) status = `DEBUG · ${status}`;
    if (ui.collisionStatus.textContent !== status) ui.collisionStatus.textContent = status;
    if (ui.selectedObject.textContent !== selected) ui.selectedObject.textContent = selected;
    if (ui.nearbyObject.textContent !== nearby) ui.nearbyObject.textContent = nearby;
    if (ui.interactionAvailability.textContent !== availability) {
      ui.interactionAvailability.textContent = availability;
    }
    ui.collisionIndicator.classList.toggle("warning", severity === "warning");
    ui.collisionIndicator.classList.toggle("blocked", severity === "blocked");
  }

  function updateInteractionHud() {
    let nearest = null;
    let nearestDistance = Infinity;
    for (const target of interactionTargets) {
      const dx = state.player.x - targetX(target);
      const dy = state.player.y - targetY(target);
      const distance = dx * dx + dy * dy;
      const radius = targetRadius(target);
      if (distance <= radius * radius && distance < nearestDistance) {
        nearest = target;
        nearestDistance = distance;
      }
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
    } else if (state.selectedBrush !== null) {
      const brushNumber = String(state.selectedBrush + 1).padStart(2, "0");
      const label = brushPositions[state.brushes[state.selectedBrush].position].label;
      status = isPlayerNear("commutator")
        ? `BRUSH ${brushNumber} SELECTED · ${label}`
        : `APPROACH: BRUSH CONTACT ${brushNumber}`;
      hint = isAnyBrushMoving()
        ? "CONTACT MOVING · PLEASE WAIT"
        : isPlayerNear("commutator") ? "Q / E TURN · TAB SELECT" : "MOVE CLOSER TO THE COMMUTATOR";
    } else if (nearest || (state.selectedTarget && isPlayerNear(state.selectedTarget))) {
      const availableTarget = nearest ||
        (state.selectedTarget && isPlayerNear(state.selectedTarget) ? state.selectedTarget : null);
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
      Boolean(nearest || (state.selectedTarget && isPlayerNear(state.selectedTarget)) ||
        (state.selectedBrush !== null && isPlayerNear("commutator"))) &&
        state.phase === "playing"
    );
    updateCollisionHud();
  }

  function updateBrushControls() {
    const selected = state.selectedBrush;
    const selectedBrush = selected === null ? null : state.brushes[selected];
    const brushIsReachable = selectedBrush !== null && !isAnyBrushMoving() &&
      isPlayerNear("commutator") && state.phase === "playing";
    const brushOnePosition = brushPositions[state.brushes[0].position].label;
    const brushTwoPosition = brushPositions[state.brushes[1].position].label;
    const activeContacts = getActiveContactCount();
    const disconnectedContacts = state.brushes.length - activeContacts;
    const connectionStatus = !areBrushContactsAligned()
      ? "CONTACTS MISALIGNED"
      : disconnectedContacts ? "CONTACT DISCONNECTED" : "CONTACTS ALIGNED";
    const selectedStatus = selected === null ? "SELECT CONTACT" : `BRUSH 0${selected + 1} SELECTED`;
    const selectedOrientation = selectedBrush === null
      ? "NO CONTACT SELECTED"
      : `BRUSH 0${selected + 1} · ${brushPositions[selectedBrush.position].label}`;
    const selectedConnection = selectedBrush === null
      ? "—"
      : selectedBrush.moving ? "MOVING" : selectedBrush.connected ? "CONNECTED" : "DISCONNECTED";
    if (ui.brushOnePosition.textContent !== brushOnePosition) ui.brushOnePosition.textContent = brushOnePosition;
    if (ui.brushTwoPosition.textContent !== brushTwoPosition) ui.brushTwoPosition.textContent = brushTwoPosition;
    if (ui.connectionValue.textContent !== connectionStatus) ui.connectionValue.textContent = connectionStatus;
    if (ui.selectedBrushValue.textContent !== selectedStatus) ui.selectedBrushValue.textContent = selectedStatus;
    if (ui.selectedBrushOrientation.textContent !== selectedOrientation) {
      ui.selectedBrushOrientation.textContent = selectedOrientation;
    }
    if (ui.selectedBrushConnection.textContent !== selectedConnection) {
      ui.selectedBrushConnection.textContent = selectedConnection;
    }
    if (ui.activeContactCount.textContent !== String(activeContacts).padStart(2, "0")) {
      ui.activeContactCount.textContent = String(activeContacts).padStart(2, "0");
    }
    if (ui.disconnectedContactCount.textContent !== String(disconnectedContacts).padStart(2, "0")) {
      ui.disconnectedContactCount.textContent = String(disconnectedContacts).padStart(2, "0");
    }
    ui.connectionIndicator.classList.toggle("active", state.electrical.circuitConnected);
    ui.connectionIndicator.classList.toggle("warning", !state.electrical.circuitConnected);
    ui.brushCounterclockwise.disabled = !brushIsReachable;
    ui.brushClockwise.disabled = !brushIsReachable;
    updateRotorReadout();
  }

  function updateElectricalHud() {
    const electrical = state.electrical;
    const active = electrical.flowing;
    const currentInterrupted = state.current && !active;
    const circuitLabel = electrical.incorrectConnection
      ? "INCORRECT CONNECTION"
      : electrical.contactsConnected ? "CIRCUIT CONNECTED" : "CIRCUIT OPEN";
    let caption;
    if (active) {
      caption = "Direct current flowing · B1 → B2";
    } else if (currentInterrupted) {
      caption = electrical.incorrectConnection
        ? "Brush arrangement incorrect · current interrupted"
        : !electrical.contactsConnected
          ? "Brush contact open · current interrupted"
          : "Battery supply interrupted";
    } else if (electrical.incorrectConnection) {
      caption = "Align brush contacts to close the circuit";
    } else if (!electrical.contactsConnected) {
      caption = "Brush contact open · circuit disconnected";
    } else if (!electrical.supplyAvailable) {
      caption = "Restore both battery supplies";
    } else {
      caption = "Circuit connected · engage direct current";
    }

    ui.currentIndicator.classList.toggle("active", active);
    ui.currentIndicator.classList.toggle("warning", currentInterrupted);
    ui.currentValue.textContent = active ? "FLOWING" : currentInterrupted ? "INTERRUPTED" : "STANDBY";
    ui.currentCaption.textContent = caption;
    ui.currentControlLabel.textContent = state.current ? "DISENGAGE CURRENT" : "ENGAGE CIRCUIT";
    ui.current.setAttribute("aria-pressed", String(state.current));
    ui.current.setAttribute("aria-label", state.current ? "Disengage direct current" : "Engage direct current");
    ui.currentDirection.textContent = "BATTERY 01 → ROTOR → BATTERY 02";
    ui.circuitStatus.textContent = circuitLabel;
    ui.circuitStatus.classList.toggle("connected", electrical.circuitConnected);
    ui.circuitStatus.classList.toggle("warning", !electrical.circuitConnected);
    ui.activeNodeCount.textContent = String(electrical.activeNodeCount).padStart(2, "0");
    ui.inactiveNodeCount.textContent = String(electrical.inactiveNodeCount).padStart(2, "0");
    for (let index = 0; index < ui.electricalNodes.length; index += 1) {
      const node = ui.electricalNodes[index];
      const nodeActive = electrical.nodes[index];
      const brushIndex = index === 1 ? 0 : index === 3 ? 1 : -1;
      node.classList.toggle("active", nodeActive);
      node.classList.toggle("warning", brushIndex !== -1 && !state.brushes[brushIndex].connected);
      node.setAttribute("aria-label", `${electricalNodeLabels[index]} node ${nodeActive ? "active" : "inactive"}`);
    }
  }

  function updateRotorReadout() {
    const rpm = Math.round(state.rotorRpm);
    const rotating = rpm > 2;
    ui.rotorRpm.textContent = String(rpm).padStart(3, "0");
    ui.rotorTargetRpm.textContent = String(state.rotorTargetRpm).padStart(3, "0");
    ui.rotorDirection.textContent = "↻ CLOCKWISE";
    ui.rotorSpeedMeter.style.width = `${Math.min(100, state.rotorRpm / 180 * 100)}%`;
    ui.rotorSpeedMeter.parentElement.setAttribute("aria-valuenow", String(rpm));
    ui.rotorSpeedMeter.parentElement.setAttribute("aria-valuetext", `${rpm} RPM`);
    ui.rotorValue.textContent = isCurrentFlowing()
      ? "RUNNING"
      : rotating ? "COASTING" : "STOPPED";
    ui.rotorIndicator.classList.toggle("active", isCurrentFlowing());
    ui.rotorIndicator.classList.toggle("warning", rotating && !isCurrentFlowing());
    const powerStatus = isCurrentFlowing()
      ? "POWER · DC ACTIVE"
      : state.current ? "POWER · INTERRUPTED" : "POWER · STANDBY";
    ui.rotorPowerStatus.textContent = state.depth.zone >= 2
      ? `${powerStatus} · HIGH PRESSURE`
      : powerStatus;
    ui.rotorPowerStatus.classList.toggle("active", isCurrentFlowing());
    ui.rotorPowerStatus.classList.toggle(
      "warning",
      (state.current && !isCurrentFlowing()) || state.depth.zone >= 2
    );
    ui.rotorMechanicalStatus.textContent = isCurrentFlowing()
      ? "DRIVE · ENGAGED"
      : rotating ? "DRIVE · COASTING" : "DRIVE · LINKED";
    ui.rotorMechanicalStatus.classList.toggle("active", isCurrentFlowing());
    ui.rotorMechanicalStatus.classList.toggle("warning", rotating && !isCurrentFlowing());

    const inspection = state.selectedRotorComponent === "rotor"
      ? "MAIN ROTOR · 4 VANES · SHAFT DRIVE · CW"
      : state.selectedRotorComponent === "gearOne"
        ? "GEAR 01 · 2.67:1 · COUNTERCLOCKWISE"
        : state.selectedRotorComponent === "gearTwo"
          ? "GEAR 02 · 2.67:1 · COUNTERCLOCKWISE"
          : "CLICK A ROTATING PART · T CYCLE";
    ui.rotorInspection.textContent = inspection;
    ui.rotorInspection.classList.toggle("selected", state.selectedRotorComponent !== null);
    ui.rotorSpeedDown.disabled = state.rotorTargetRpm <= 30;
    ui.rotorSpeedUp.disabled = state.rotorTargetRpm >= 180;
  }

  function adjustRotorTarget(direction) {
    if (state.phase !== "playing") return;
    const nextTarget = Math.max(30, Math.min(180, state.rotorTargetRpm + direction * 15));
    if (nextTarget === state.rotorTargetRpm) {
      notify(nextTarget === 180 ? "ROTOR SPEED LIMIT · 180 RPM" : "ROTOR SPEED LIMIT · 030 RPM");
      return;
    }
    state.rotorTargetRpm = nextTarget;
    updateRotorReadout();
    notify(`ROTOR SPEED SET · ${String(nextTarget).padStart(3, "0")} RPM`);
  }

  function selectRotorComponent(target) {
    if (state.phase !== "playing") return;
    state.selectedRotorComponent = target;
    state.selectedBrush = null;
    state.selectedTarget = target;
    updateInteractionHud();
    updateBrushControls();
    notify(`${targetNames[target]} SELECTED`);
  }

  function cycleRotorComponent() {
    const components = ["rotor", "gearOne", "gearTwo"];
    const currentIndex = components.indexOf(state.selectedRotorComponent);
    selectRotorComponent(components[(currentIndex + 1) % components.length]);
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

  function spawnContactSparks(index, warning) {
    const point = brushPoints[index];
    for (let count = 0; count < 6; count += 1) {
      const spark = state.sparks[state.sparkIndex];
      state.sparkIndex = (state.sparkIndex + 1) % state.sparks.length;
      spark.x = state.machine.x + point.x * state.machine.scale;
      spark.y = state.machine.y + (point.y - 2) * state.machine.scale;
      spark.vx = random(-42, 42);
      spark.vy = random(-42, 42);
      spark.life = random(0.18, 0.42);
      spark.radius = random(1, 2.5);
      spark.warning = warning;
    }
  }

  function spawnElectricalSparks(warning) {
    const scale = state.machine.scale;
    const points = [
      { x: state.machine.x - 181 * scale, y: state.machine.y },
      { x: state.machine.x + brushPoints[0].x * scale, y: state.machine.y + (brushPoints[0].y - 2) * scale },
      { x: state.machine.x, y: state.machine.y - 2 * scale },
      { x: state.machine.x + brushPoints[1].x * scale, y: state.machine.y + (brushPoints[1].y - 2) * scale },
      { x: state.machine.x + 181 * scale, y: state.machine.y }
    ];
    for (const point of points) {
      for (let count = 0; count < 2; count += 1) {
        const spark = state.sparks[state.sparkIndex];
        state.sparkIndex = (state.sparkIndex + 1) % state.sparks.length;
        spark.x = point.x;
        spark.y = point.y;
        spark.vx = random(-48, 48);
        spark.vy = random(-48, 48);
        spark.life = random(0.2, 0.46);
        spark.radius = random(1, 2.4);
        spark.warning = warning;
      }
    }
  }

  function updateContactSparks(delta) {
    for (const spark of state.sparks) {
      if (spark.life <= 0) continue;
      spark.life -= delta;
      spark.x += spark.vx * delta;
      spark.y += spark.vy * delta;
    }
  }

  function updateBrushMotion(delta) {
    let completedRotation = false;
    for (let index = 0; index < state.brushes.length; index += 1) {
      const brush = state.brushes[index];
      brush.pulse = Math.max(0, brush.pulse - delta * 2.5);
      if (!brush.moving) continue;
      const remaining = brush.targetAngle - brush.angle;
      brush.angle += remaining * (1 - Math.exp(-14 * delta));
      if (Math.abs(remaining) < 0.012) {
        brush.angle = brush.targetAngle;
        brush.moving = false;
        brush.pulse = 1;
        completedRotation = true;
      }
      updateBrushPoint(index);
    }

    if (!completedRotation) return;
    if (areBrushContactsAligned()) {
      for (const brush of state.brushes) {
        brush.connected = true;
        brush.pulse = 1;
      }
    }
    syncElectricalSystem();
    updateHud();
    if (areBrushContactsAligned()) {
      notify(state.electrical.flowing
        ? "DIRECT CURRENT RESTORED · ROTOR ENGAGED"
        : "BRUSH CONTACTS ALIGNED · CONNECTIONS RESTORED");
    }
  }

  function selectBrush(index) {
    if (state.phase !== "playing") return;
    state.selectedRotorComponent = null;
    state.selectedBrush = index;
    state.selectedTarget = index === 0 ? "brushOne" : "brushTwo";
    updateInteractionHud();
    updateBrushControls();
    if (!isPlayerNear("commutator")) {
      notify("MOVE CLOSER TO THE COMMUTATOR");
    } else {
      notify(`BRUSH CONTACT 0${index + 1} SELECTED`);
    }
  }

  function rotateSelectedBrush(direction) {
    const index = state.selectedBrush;
    if (state.phase !== "playing" || index === null) {
      notify("SELECT A BRUSH CONTACT FIRST");
      return;
    }
    if (!isPlayerNear("commutator")) {
      notify("MOVE CLOSER TO THE COMMUTATOR");
      return;
    }

    const brush = state.brushes[index];
    if (isAnyBrushMoving()) {
      notify("BRUSH CONTACT STILL MOVING");
      return;
    }

    const currentWasFlowing = state.electrical.flowing;
    brush.position = (brush.position + direction + brushPositions.length) % brushPositions.length;
    brush.targetAngle += direction * Math.PI / 2;
    brush.moving = true;
    brush.connected = false;
    brush.pulse = 1;
    const aligned = areBrushContactsAligned();
    spawnContactSparks(index, !aligned);
    syncElectricalSystem();
    updateHud();

    notify(currentWasFlowing
      ? `CURRENT INTERRUPTED · BRUSH 0${index + 1} SWITCHING`
      : aligned
        ? `BRUSH 0${index + 1} SWITCHING · CIRCUIT WILL CLOSE`
        : `INCORRECT CONNECTION · BRUSH 0${index + 1} OPEN`);
  }

  function updatePlayer(delta) {
    if (state.phase !== "playing") return;
    const player = state.player;
    const keys = state.keys;
    state.collision.feedbackTimer = Math.max(0, state.collision.feedbackTimer - delta);
    if (state.collision.feedbackTimer === 0) state.collision.feedbackTarget = null;
    let horizontal = Number(keys.has("a") || keys.has("ArrowLeft")) * -1 +
      Number(keys.has("d") || keys.has("ArrowRight"));
    let vertical = Number(keys.has("w") || keys.has("ArrowUp")) * -1 +
      Number(keys.has("s") || keys.has("ArrowDown"));
    const inputLength = Math.hypot(horizontal, vertical);
    if (inputLength > 0) {
      horizontal /= inputLength;
      vertical /= inputLength;
      const desiredX = horizontal * 175;
      const pressureFactor = state.depth.zone >= 2 ? 0.65 : state.depth.zone === 1 ? 0.85 : 1;
      const desiredY = vertical * 175 * pressureFactor;
      const acceleration = 760 * delta;
      player.vx += Math.max(-acceleration, Math.min(acceleration, desiredX - player.vx));
      player.vy += Math.max(-acceleration, Math.min(acceleration, desiredY - player.vy));
    } else {
      const drag = Math.exp(-7 * delta);
      player.vx *= drag;
      player.vy *= drag;
    }

    movePlayerAxis("x", player.vx * delta);
    movePlayerAxis("y", player.vy * delta);
    const crushingBoundary = state.depth.areaTop +
      (state.depth.areaBottom - state.depth.areaTop) * crushingDepthLimit;
    if (player.y >= crushingBoundary) {
      player.y = crushingBoundary - 2;
      player.vy = 0;
      state.collision.feedbackTarget = "depthGate";
      state.collision.feedbackTimer = 0.32;
      if (!state.depth.blocked) notify("CRUSHING ZONE · DEPTH GATE LOCKED");
      state.depth.blocked = true;
    } else if (player.y < crushingBoundary - 10) {
      state.depth.blocked = false;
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
      updateBrushControls();
    }
  }

  function updateDepthHud() {
    const depth = state.depth;
    const zoneLabels = ["SAFE DEPTH", "DEPTH WARNING", "CRITICAL PRESSURE", "CRUSHING ZONE"];
    const pressure = depth.pressure;
    const distanceToCrushingZone = Math.max(
      0,
      (depth.areaTop + (depth.areaBottom - depth.areaTop) * crushingDepthLimit - state.player.y) /
        Math.max(1, depth.areaBottom - depth.areaTop) * pressureDepthRangeMeters
    );

    ui.depthValue.textContent = `${Math.round(depth.meters).toLocaleString("en-US")} M`;
    ui.depthZoneValue.textContent = zoneLabels[depth.zone];
    ui.pressureValue.textContent = `${pressure.toFixed(1)} MPa`;
    ui.playerSafetyValue.textContent = depth.blocked
      ? "EDGE LOCKED"
      : depth.zone >= 2 ? "RETREAT" : depth.zone === 1 ? "CAUTION" : "SAFE";
    ui.depthHazardValue.textContent = depth.blocked
      ? "CRUSHING ZONE · RETURN TO SAFE AREA"
      : `PRESSURE RIDGE · ${Math.round(distanceToCrushingZone)} M BELOW`;
    ui.depthPressureReadout.classList.toggle("zone-safe", depth.zone === 0 && !depth.blocked);
    ui.depthPressureReadout.classList.toggle("zone-warning", depth.zone === 1);
    ui.depthPressureReadout.classList.toggle("zone-critical", depth.zone >= 2 && !depth.blocked);
    ui.depthPressureReadout.classList.toggle("zone-blocked", depth.blocked);
    ui.depthPressureReadout.setAttribute(
      "aria-label",
      `${zoneLabels[depth.zone]}, ${pressure.toFixed(1)} megapascals, ${
        depth.blocked ? "crushing zone blocked, return to safe area" : ui.depthHazardValue.textContent
      }`
    );
  }

  function updateDepthSystem(delta, showWarnings = true) {
    const depth = state.depth;
    const span = Math.max(1, depth.areaBottom - depth.areaTop);
    const targetProgress = Math.max(0, Math.min(1, (state.player.y - depth.areaTop) / span));
    const previousZone = depth.zone;
    if (!depth.initialized) {
      depth.progress = targetProgress;
      depth.initialized = true;
    } else if (delta > 0) {
      depth.progress += (targetProgress - depth.progress) * (1 - Math.exp(-3.2 * delta));
    }

    depth.pressure = baselinePressureMpa + depth.progress * pressureRangeMpa;
    depth.meters = baselineDepthMeters + depth.progress * pressureDepthRangeMeters;
    depth.zone = depth.progress >= crushingDepthLimit
      ? 3
      : depth.progress >= warningDepthLimit
        ? 2
        : depth.progress >= safeDepthLimit ? 1 : 0;

    if (showWarnings) {
      if (depth.zone > previousZone) {
        if (depth.zone === 1) notify("DEPTH WARNING · PRESSURE RISING");
        else if (depth.zone === 2) notify("CRITICAL PRESSURE · RETURN TO SAFE DEPTH");
        else notify("CRUSHING ZONE · DEPTH GATE LOCKED");
      } else if (depth.zone === 0 && previousZone > 0) {
        notify("SAFE DEPTH · PRESSURE NORMALIZED");
      }
    }

    depth.hudTimer += delta;
    if (depth.hudTimer >= 0.1 || delta === 0) {
      depth.hudTimer %= 0.1;
      updateDepthHud();
    }
  }

  function getBatterySeverity(percent) {
    if (percent <= 0) return 3;
    if (percent <= criticalBatteryThreshold) return 2;
    if (percent <= lowBatteryThreshold) return 1;
    return 0;
  }

  function updateBatteryWarnings() {
    let warningMessage = "";
    for (let index = 0; index < state.batteryEnergy.length; index += 1) {
      const severity = getBatterySeverity(getBatteryPercent(index));
      if (severity > state.batteryWarningStates[index]) {
        const label = severity === 3 ? "DEPLETED" : severity === 2 ? "CRITICAL" : "LOW";
        warningMessage += `${warningMessage ? " · " : ""}BATTERY 0${index + 1} ${label}`;
      }
      state.batteryWarningStates[index] = severity;
    }
    if (warningMessage) notify(warningMessage);
  }

  function updateBatteryHud() {
    for (let index = 0; index < state.batteryEnergy.length; index += 1) {
      const percent = getBatteryPercent(index);
      const displayedPercent = percent <= 0
        ? 0
        : percent >= 100 ? 100 : Math.max(1, Math.min(99, Math.round(percent)));
      const online = state.batteries[index];
      const charging = state.batteryCharging[index];
      const chargerAvailable = state.phase === "playing";
      const severity = getBatterySeverity(percent);
      const status = charging
        ? chargerAvailable ? `CHARGING · ${displayedPercent}%` : `CHARGE PAUSED · ${displayedPercent}%`
        : severity === 3
          ? "DEPLETED"
          : severity === 2
            ? `CRITICAL · ${displayedPercent}%`
            : severity === 1
              ? `LOW · ${displayedPercent}%`
              : percent >= 100
                ? `FULL · ${online ? "ONLINE" : "OFFLINE"}`
                : online ? "ONLINE · NORMAL" : "OFFLINE · NORMAL";

      ui.batteryValues[index].textContent = String(displayedPercent).padStart(2, "0");
      ui.batteryMeters[index].style.width = `${Math.max(0, Math.min(100, percent))}%`;
      ui.batteryMeters[index].style.background = severity >= 2
        ? "#eb756f"
        : severity === 1 ? "#f1ae7d" : "";
      ui.batteryMeters[index].parentElement.setAttribute("aria-valuenow", String(displayedPercent));
      ui.batteryMeters[index].parentElement.setAttribute("aria-valuetext", `${displayedPercent}% charge`);
      ui.batteryStatus[index].textContent = status;
      ui.batteryCards[index].classList.toggle("battery-low", severity === 1);
      ui.batteryCards[index].classList.toggle("battery-critical", severity === 2);
      ui.batteryCards[index].classList.toggle("battery-empty", severity === 3);
      ui.batteryCards[index].classList.toggle("charging", charging && chargerAvailable);
      ui.batteryCards[index].classList.toggle("charge-paused", charging && !chargerAvailable);
      ui.batteryCards[index].classList.toggle(
        "powering",
        state.phase === "playing" && isBatteryAvailable(index) && state.batteryStats.drainRate > 0
      );
      ui.batteryIndicators[index].classList.toggle("low", severity === 1);
      ui.batteryIndicators[index].classList.toggle("critical", severity >= 2);
      ui.batteryIndicators[index].classList.toggle("charging", charging && chargerAvailable);
      ui.batteryIndicators[index].classList.toggle("online", online && severity === 0);

      const netRechargeRate = charging ? getNetRechargeRate(index) : batteryChargeRate;
      const remainingCharge = Math.max(0, state.batteryCapacity[index] - state.batteryEnergy[index]);
      const rechargeDetails = charging
        ? chargerAvailable
          ? netRechargeRate > 0
            ? `+${netRechargeRate.toFixed(1)}%/S · ETA ${formatRechargeTime(remainingCharge / netRechargeRate)}`
            : "LOAD TOO HIGH · REDUCE POWER"
          : `PAUSED · ETA ${formatRechargeTime(remainingCharge / batteryChargeRate)}`
        : percent >= 100
          ? "FULL · CHARGER READY"
          : chargerAvailable ? `CHARGER READY · +${batteryChargeRate.toFixed(1)}%/S` : "CHARGER OFFLINE";
      ui.batteryDetails[index].textContent = rechargeDetails;
      ui.batteryDetails[index].setAttribute("aria-live", charging ? "polite" : "off");

      const batteryControl = ui.batteryControls[index];
      batteryControl.textContent = online ? "ONLINE ↗" : severity === 3 ? "DEPLETED" : "OFFLINE ↗";
      batteryControl.setAttribute("aria-pressed", String(online));
      batteryControl.setAttribute(
        "aria-label",
        `Turn battery 0${index + 1} ${online ? "off" : "on"}; charge ${displayedPercent}%`
      );
      batteryControl.disabled = !online && severity === 3;

      const chargeButton = ui.batteryChargeButtons[index];
      chargeButton.textContent = charging ? "STOP CHARGE" : "CHARGE ↗";
      chargeButton.setAttribute("aria-pressed", String(charging));
      chargeButton.setAttribute(
        "aria-label",
        `${charging ? "Stop charging" : "Charge"} battery 0${index + 1}`
      );
      chargeButton.disabled = !chargerAvailable || (!charging && percent >= 100);
    }
  }

  function updateBatterySystemHud() {
    const levelOne = getBatteryPercent(0);
    const levelTwo = getBatteryPercent(1);
    const sourceLabels = ["DUAL · AUTO BALANCE", "BATTERY 01 PRIORITY", "BATTERY 02 PRIORITY"];
    const totalAvailability = state.electrical.supplyAvailable ? Math.min(levelOne, levelTwo) : 0;
    const imbalance = Math.round(Math.abs(levelOne - levelTwo));

    ui.powerSource.textContent = sourceLabels[state.batterySourceMode];
    ui.powerAvailability.textContent = `${Math.floor(totalAvailability)}%`;
    ui.batteryBalance.textContent = imbalance < 5
      ? "BALANCED"
      : `UNBALANCED · ${imbalance}%`;
    ui.batteryBalance.classList.toggle("warning", imbalance >= 15);
    const systemRunning = state.phase === "playing";
    const drainRate = systemRunning ? state.batteryStats.drainRate : 0;
    const rechargeRate = systemRunning ? state.batteryStats.rechargeRate : 0;
    ui.powerConsumptionRate.textContent = `${drainRate.toFixed(2)}%/S`;
    ui.powerConsumptionMode.textContent = systemRunning
      ? state.batteryStats.mode
      : state.phase === "paused" ? "PAUSED · NO DRAIN" : "IDLE · NO DRAW";
    const efficiency = Math.round(state.batteryStats.efficiency);
    ui.energyEfficiency.textContent = `${efficiency}% · ${
      efficiency >= 95 ? "OPTIMAL" : efficiency >= 80 ? "EFFICIENT" : "IDLE DRAW"
    }`;
    ui.energyEfficiency.classList.toggle("efficient", efficiency >= 95);
    ui.energyEfficiency.classList.toggle("warning", efficiency < 80);
    ui.activeBatterySupply.textContent = state.electrical.flowing
      && systemRunning ? "BATTERY 01 + 02"
      : systemRunning && drainRate > 0 ? "STANDBY LOAD" : "NONE";
    ui.totalRechargeRate.textContent = `${rechargeRate.toFixed(1)}%/S`;
    ui.rechargeSourceStatus.textContent = state.phase === "playing"
      ? "CHARGER ONLINE"
      : state.phase === "paused" ? "CHARGER PAUSED" : "CHARGER OFFLINE";
    ui.powerConsumptionMode.classList.toggle("warning", systemRunning && state.batteryStats.mode === "STANDBY DRAW");
    ui.powerSourceControl.setAttribute(
      "aria-label",
      `Power priority: ${sourceLabels[state.batterySourceMode]}. Switch source mode`
    );
  }

  function getBatteryLoadShare(index) {
    const availableOne = isBatteryAvailable(0);
    const availableTwo = isBatteryAvailable(1);
    if (!isBatteryAvailable(index)) return 0;
    if (availableOne && !availableTwo) return index === 0 ? 1 : 0;
    if (!availableOne && availableTwo) return index === 1 ? 1 : 0;
    if (state.batterySourceMode === 1) return index === 0 ? 0.8 : 0.2;
    if (state.batterySourceMode === 2) return index === 1 ? 0.8 : 0.2;

    const levelOne = getBatteryPercent(0);
    const levelTwo = getBatteryPercent(1);
    if (Math.abs(levelOne - levelTwo) < 5) return 0.5;
    const fullerBattery = levelOne > levelTwo ? 0 : 1;
    return index === fullerBattery ? 0.7 : 0.3;
  }

  function updateBatterySystem(delta) {
    const currentFlowing = isCurrentFlowing();
    const rpm = state.rotorRpm;
    const hasAvailableBattery = isBatteryAvailable(0) || isBatteryAvailable(1);
    const brushActivity = isAnyBrushMoving();
    const drainRate = !hasAvailableBattery
      ? 0
      : currentFlowing
        ? 0.12 + rpm * 0.002 + Math.max(0, rpm - 120) * 0.004 + (brushActivity ? 0.12 : 0)
        : state.current ? 0.025 + (brushActivity ? 0.12 : 0) : brushActivity ? 0.12 : 0;
    const powerMode = currentFlowing
      ? rpm > 120 ? "HIGH POWER" : "NORMAL OPERATION"
      : !hasAvailableBattery ? "NO POWER SOURCE"
        : state.current ? "STANDBY DRAW" : brushActivity ? "CONTACT SWITCH" : "IDLE · NO DRAW";
    let completedChargeMessage = "";
    const loadShareOne = getBatteryLoadShare(0);
    const loadShareTwo = getBatteryLoadShare(1);
    let totalDrain = 0;
    let rechargeRate = 0;

    for (let index = 0; index < state.batteryEnergy.length; index += 1) {
      const capacity = state.batteryCapacity[index];
      const loadShare = index === 0 ? loadShareOne : loadShareTwo;
      const load = isBatteryAvailable(index) ? drainRate * loadShare : 0;
      const charging = state.batteryCharging[index] && state.phase === "playing";
      let energy = state.batteryEnergy[index] + (charging ? batteryChargeRate * delta : 0);
      energy -= load * delta;
      energy = Math.max(0, Math.min(capacity, energy));
      totalDrain += load;
      if (charging) rechargeRate += batteryChargeRate;

      if (state.batteryCharging[index] && energy >= capacity) {
        state.batteryCharging[index] = false;
        completedChargeMessage += `${completedChargeMessage ? " · " : ""}BATTERY 0${index + 1} CHARGE COMPLETE`;
      }
      if (energy <= 0 && state.batteries[index]) {
        state.batteries[index] = false;
      }
      state.batteryEnergy[index] = energy;
    }

    state.batteryStats.drainRate = drainRate;
    state.batteryStats.rechargeRate = rechargeRate;
    state.batteryStats.mode = powerMode;
    state.batteryStats.energySpent += totalDrain * delta;
    if (currentFlowing || brushActivity) state.batteryStats.usefulEnergy += totalDrain * delta;
    state.batteryStats.efficiency = state.batteryStats.energySpent > 0
      ? state.batteryStats.usefulEnergy / state.batteryStats.energySpent * 100
      : 100;

    const highDrain = drainRate >= 0.58;
    if (highDrain && !state.highDrainWarning) {
      notify("HIGH POWER DRAW · REDUCE ROTOR SPEED");
    } else if (drainRate < 0.5) {
      state.highDrainWarning = false;
    }
    if (highDrain) state.highDrainWarning = true;

    let shortestBatteryRunTime = Infinity;
    if (currentFlowing && drainRate > 0) {
      for (let index = 0; index < state.batteryEnergy.length; index += 1) {
        const batteryRate = drainRate * (index === 0 ? loadShareOne : loadShareTwo);
        if (batteryRate > 0 && isBatteryAvailable(index)) {
          shortestBatteryRunTime = Math.min(
            shortestBatteryRunTime,
            state.batteryEnergy[index] / batteryRate
          );
        }
      }
    }
    if (shortestBatteryRunTime <= 90 && !state.rapidDrainWarning) {
      notify("RAPID BATTERY DRAIN · REDUCE ROTOR LOAD");
      state.rapidDrainWarning = true;
    } else if (shortestBatteryRunTime >= 120 || !currentFlowing) {
      state.rapidDrainWarning = false;
    }

    updateBatteryWarnings();
    if (completedChargeMessage) notify(completedChargeMessage);

    state.batteryHudTimer += delta;
    if (state.batteryHudTimer >= 0.1) {
      state.batteryHudTimer %= 0.1;
      updateBatteryHud();
      updateBatterySystemHud();
    }
  }

  function updateHud() {
    updateBatteryHud();
    updateBatterySystemHud();
    updateElectricalHud();
    const active = isCurrentFlowing();
    ui.gameStatusRing.classList.toggle("active", state.phase === "playing");
    ui.gameStatus.textContent = state.phase === "playing"
      ? active ? "CURRENT RESTORED" : state.current ? "CURRENT INTERRUPTED" : "DIVE IN PROGRESS"
      : state.phase === "paused" ? "DIVE PAUSED" : state.phase === "title" ? "AWAITING OPERATOR" : "SYSTEM STANDBY";
    updateInteractionHud();
    updatePositionReadout();
    updateBrushControls();
    updateLevelHud();
  }

  function canAdvanceTutorial() {
    switch (state.level.tutorialIndex) {
      case 0: return true;
      case 1: return state.level.movementLearned;
      case 2: return state.level.reachedCommutator;
      case 3: return state.level.selectedBrushOne;
      case 4: return state.level.brushOneAligned;
      case 5: return state.level.circuitEstablished;
      case 6: return state.level.rotorStarted;
      case 7:
      case 8: return true;
      default: return false;
    }
  }

  function positionTutorialCard() {
    if (state.width > 760) {
      ui.tutorialCard.style.top = "";
      ui.tutorialCard.style.bottom = "";
      ui.tutorialCard.style.right = "";
      ui.tutorialCard.style.width = "";
      return;
    }
    if (ui.tutorialCard.hidden) return;

    const shellTop = ui.tutorialCard.parentElement.getBoundingClientRect().top;
    const sceneBottom = ui.sceneLabel.getBoundingClientRect().bottom - shellTop;
    const footerTop = ui.bottomBar.getBoundingClientRect().top - shellTop;
    const cardHeight = ui.tutorialCard.getBoundingClientRect().height;
    const firstAvailableTop = sceneBottom + 8;
    const lastAvailableTop = footerTop - cardHeight - 8;
    const top = lastAvailableTop >= firstAvailableTop
      ? firstAvailableTop
      : Math.max(8, lastAvailableTop);

    ui.tutorialCard.style.top = `${top}px`;
    ui.tutorialCard.style.bottom = "auto";
    ui.tutorialCard.style.right = "14px";
    ui.tutorialCard.style.width = `${Math.min(290, state.width - 28)}px`;
  }

  function updateLevelHud() {
    const stepIndex = state.level.tutorialIndex;
    const step = levelOneTutorial[stepIndex];
    if (!step) return;

    ui.tutorialCard.hidden = state.phase !== "playing" && state.phase !== "paused";
    positionTutorialCard();
    ui.tutorialStep.textContent = `GUIDANCE ${String(stepIndex + 1).padStart(2, "0")} / 10`;
    ui.tutorialTitle.textContent = step.title;
    ui.tutorialCopy.textContent = step.copy;
    ui.tutorialRequirement.textContent = stepIndex === levelOneTutorial.length - 1
      ? `HOLD ${state.level.objectiveHold.toFixed(1)} / ${state.level.objectiveDuration.toFixed(1)} S`
      : step.requirement;
    ui.tutorialNext.textContent = stepIndex === 0 ? "CONTINUE" : "ACKNOWLEDGE";
    ui.tutorialNext.disabled = !canAdvanceTutorial();
    ui.levelObjective.textContent = `OBJECTIVE · ${step.title}`;

    const progress = stepIndex === levelOneTutorial.length - 1
      ? 90 + state.level.objectiveHold / state.level.objectiveDuration * 10
      : stepIndex / (levelOneTutorial.length - 1) * 90;
    const boundedProgress = Math.max(0, Math.min(100, progress));
    ui.levelProgressMeter.style.width = `${boundedProgress}%`;
    ui.levelProgress.setAttribute("aria-valuenow", String(Math.round(boundedProgress)));
    ui.levelProgressValue.textContent = `${String(Math.round(boundedProgress)).padStart(2, "0")}%`;
  }

  function advanceTutorial() {
    if (state.phase !== "playing") return;
    if (!canAdvanceTutorial()) {
      notify("COMPLETE THE CURRENT GUIDANCE STEP FIRST");
      return;
    }
    state.level.tutorialIndex = Math.min(
      state.level.tutorialIndex + 1,
      levelOneTutorial.length - 1
    );
    updateLevelHud();
    notify(`GUIDANCE ${String(state.level.tutorialIndex + 1).padStart(2, "0")} / 10`);
  }

  function formatElapsedTime(seconds) {
    const totalSeconds = Math.floor(seconds);
    return `${String(Math.floor(totalSeconds / 60)).padStart(2, "0")}:${String(totalSeconds % 60).padStart(2, "0")}`;
  }

  function finishLevel(success) {
    if (state.phase !== "playing") return;
    state.phase = success ? "complete" : "failed";
    state.keys.clear();
    if (!success) {
      state.current = false;
      syncElectricalSystem(0, false);
    }
    ui.pause.hidden = true;
    ui.result.classList.toggle("failure", !success);
    ui.resultEyebrow.textContent = success
      ? "OPERATION COMPLETE · LEVEL 01"
      : "POWER FAILURE · LEVEL 01";
    ui.resultTitle.textContent = success
      ? "ABYSSAL INITIATION COMPLETE"
      : "POWER RESERVE LOST";
    ui.resultMessage.textContent = success
      ? "The commutator is online. The trench is alive again."
      : "Both batteries depleted before the rotor could be restored. Restart the level and manage the reserve carefully.";

    const stats = [
      ["DIVE TIME", formatElapsedTime(state.level.elapsed)],
      ["BATTERY 01 / 02", `${Math.round(getBatteryPercent(0))}% / ${Math.round(getBatteryPercent(1))}%`],
      ["POWER HOLD", `${state.level.objectiveDuration.toFixed(0)} SEC`]
    ];
    ui.resultStats.replaceChildren();
    for (const [label, value] of stats) {
      const item = document.createElement("span");
      item.append(document.createTextNode(label));
      const detail = document.createElement("b");
      detail.textContent = value;
      item.append(detail);
      ui.resultStats.append(item);
    }
    ui.tutorialCard.hidden = true;
    ui.result.hidden = false;
    updateHud();
  }

  function updateLevelOne(delta) {
    if (state.phase !== "playing") return;
    const level = state.level;
    level.elapsed += delta;
    if (state.player.moving) level.movementLearned = true;
    if (isPlayerNear("commutator")) level.reachedCommutator = true;
    if (state.selectedBrush === 0) level.selectedBrushOne = true;
    if (state.brushes[0].position === 0) level.brushOneAligned = true;
    if (state.electrical.circuitConnected) level.circuitEstablished = true;
    if (state.electrical.flowing && state.rotorRpm >= 45) level.rotorStarted = true;

    const allBatteriesDepleted = state.batteryEnergy[0] <= 0 &&
      state.batteryEnergy[1] <= 0;
    const recoveryInProgress = state.batteryCharging[0] || state.batteryCharging[1];
    level.depletionTimer = allBatteriesDepleted && !recoveryInProgress
      ? level.depletionTimer + delta
      : 0;
    if (level.depletionTimer >= 4) {
      finishLevel(false);
      return;
    }

    if (level.tutorialIndex === levelOneTutorial.length - 1) {
      const objectivePowerAvailable = state.electrical.flowing && state.rotorRpm >= 60;
      level.objectiveHold = objectivePowerAvailable ? level.objectiveHold + delta : 0;
      if (level.objectiveHold >= level.objectiveDuration) {
        level.objectiveHold = level.objectiveDuration;
        finishLevel(true);
        return;
      }
    }

    level.tutorialTimer += delta;
    if (level.tutorialTimer >= 0.1) {
      level.tutorialTimer %= 0.1;
      updateLevelHud();
    }
  }

  function notify(message) {
    ui.toast.textContent = message;
    ui.toast.classList.add("visible");
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => ui.toast.classList.remove("visible"), 1600);
  }

  function setCurrent(enabled) {
    state.current = enabled;
    syncElectricalSystem();
    updateHud();
    if (!enabled) {
      notify("DIRECT CURRENT DISENGAGED");
    } else if (state.electrical.flowing) {
      notify("DIRECT CURRENT ACTIVATED · B1 → B2");
    } else if (state.electrical.incorrectConnection) {
      notify("CURRENT ARMED · INCORRECT BRUSH CONNECTION");
    } else if (!state.electrical.contactsConnected) {
      notify("CURRENT ARMED · CIRCUIT OPEN");
    } else {
      notify("CURRENT ARMED · BATTERY SUPPLY REQUIRED");
    }
  }

  function toggleBatteryCharging(index) {
    if (state.phase !== "playing") {
      notify("RECHARGE SOURCE UNAVAILABLE · RESUME DIVE");
      return;
    }
    if (state.batteryCharging[index]) {
      state.batteryCharging[index] = false;
      updateBatteryHud();
      updateBatterySystemHud();
      notify(`BATTERY 0${index + 1} CHARGING STOPPED`);
      return;
    }
    if (state.batteryEnergy[index] >= state.batteryCapacity[index]) {
      notify(`BATTERY 0${index + 1} ALREADY FULL`);
      return;
    }
    state.batteryCharging[index] = true;
    updateBatteryHud();
    updateBatterySystemHud();
    notify(`BATTERY 0${index + 1} CHARGING · ${batteryChargeRate}%/S`);
  }

  function cycleBatterySource() {
    if (state.phase !== "playing") return;
    const availableModes = [0];
    if (isBatteryAvailable(0)) availableModes.push(1);
    if (isBatteryAvailable(1)) availableModes.push(2);
    const currentModeIndex = availableModes.indexOf(state.batterySourceMode);
    state.batterySourceMode = availableModes[(currentModeIndex + 1) % availableModes.length];
    updateBatterySystemHud();
    const sourceLabels = ["AUTO BALANCE", "BATTERY 01 PRIORITY", "BATTERY 02 PRIORITY"];
    notify(`POWER SOURCE · ${sourceLabels[state.batterySourceMode]}`);
  }

  function chargeLowestBattery() {
    const index = getBatteryPercent(0) <= getBatteryPercent(1) ? 0 : 1;
    toggleBatteryCharging(index);
  }

  function interactWithTarget(target) {
    if (!target) {
      notify("NO MACHINERY IN RANGE");
      return;
    }
    if (target === "brushOne" || target === "brushTwo") {
      selectBrush(target === "brushOne" ? 0 : 1);
      return;
    }
    if (target === "rotor" || target === "gearOne" || target === "gearTwo") {
      selectRotorComponent(target);
      return;
    }
    state.selectedBrush = null;
    state.selectedRotorComponent = null;
    state.selectedTarget = target;
    if (!isPlayerNear(target)) {
      updateInteractionHud();
      notify(`MOVE CLOSER TO ${targetNames[target]}`);
      return;
    }
    if (target === "commutator") {
      setCurrent(!state.current);
    } else {
      toggleBattery(target === "batteryOne" ? 0 : 1);
    }
    updateInteractionHud();
  }

  function toggleBattery(index) {
    if (!state.batteries[index] && state.batteryEnergy[index] <= 0) {
      notify(`BATTERY 0${index + 1} DEPLETED · CHARGE FIRST`);
      return;
    }
    const wasFlowing = state.electrical.flowing;
    state.batteries[index] = !state.batteries[index];
    syncElectricalSystem();
    updateHud();
    notify(state.batteries[index] && !wasFlowing && state.electrical.flowing
      ? `BATTERY 0${index + 1} ONLINE · CURRENT RESTORED`
      : !state.batteries[index] && wasFlowing
        ? `BATTERY 0${index + 1} OFFLINE · CURRENT INTERRUPTED`
        : `BATTERY 0${index + 1} ${state.batteries[index] ? "ONLINE" : "OFFLINE"}`);
  }

  function startGame() {
    if (state.phase !== "title") return;
    resetLevelProgress();
    state.phase = "playing";
    ui.title.classList.add("dismissed");
    ui.result.hidden = true;
    ui.result.classList.remove("failure");
    state.keys.clear();
    updateDepthSystem(0, false);
    updateHud();
    updateInteractionHud();
    notify("ALIGN BRUSH 01 WITH BRUSH 02 TO RESTORE CURRENT");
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
    updateInteractionHud();
  }

  function restartGame() {
    resetLevelProgress();
    state.phase = "playing";
    state.batteries = [true, true];
    state.batteryEnergy = state.batteryCapacity.slice();
    state.batteryCharging = [false, false];
    state.batterySourceMode = 0;
    state.batteryWarningStates = [0, 0];
    state.batteryHudTimer = 0;
    state.batteryStats.drainRate = 0;
    state.batteryStats.rechargeRate = 0;
    state.batteryStats.energySpent = 0;
    state.batteryStats.usefulEnergy = 0;
    state.batteryStats.efficiency = 100;
    state.batteryStats.mode = "IDLE · NO DRAW";
    state.highDrainWarning = false;
    state.rapidDrainWarning = false;
    state.current = false;
    state.electrical.flowOffset = 0;
    state.rotorAngle = 0;
    state.rotorRpm = 0;
    state.rotorTargetRpm = 120;
    state.selectedRotorComponent = null;
    resetBrushContacts();
    state.selectedBrush = null;
    state.keys.clear();
    state.player.x = getPlayerSpawnX();
    state.player.y = getPlayerSpawnY();
    state.player.vx = 0;
    state.player.vy = 0;
    state.player.walkPhase = 0;
    state.player.bubbleTimer = 0;
    state.depth.progress = 0;
    state.depth.pressure = baselinePressureMpa;
    state.depth.meters = baselineDepthMeters;
    state.depth.zone = 0;
    state.depth.blocked = false;
    state.depth.initialized = false;
    state.depth.hudTimer = 0;
    state.nearbyTarget = null;
    state.selectedTarget = null;
    state.hoveredTarget = null;
    state.collision.feedbackTarget = null;
    state.collision.feedbackTimer = 0;
    state.collision.debug = false;
    for (const bubble of state.bubbles) bubble.life = 0;
    for (const spark of state.sparks) spark.life = 0;
    syncElectricalSystem(0, false);
    updateDepthSystem(0, false);
    clampPlayerToBounds();
    ui.title.classList.add("dismissed");
    ui.pause.hidden = true;
    ui.result.hidden = true;
    ui.result.classList.remove("failure");
    updateHud();
    updateInteractionHud();
    notify("SYSTEM REINITIALIZED · ALIGN BRUSH CONTACTS");
  }

  function resetLevelProgress() {
    state.level.tutorialIndex = 0;
    state.level.elapsed = 0;
    state.level.objectiveHold = 0;
    state.level.depletionTimer = 0;
    state.level.movementLearned = false;
    state.level.reachedCommutator = false;
    state.level.selectedBrushOne = false;
    state.level.brushOneAligned = false;
    state.level.circuitEstablished = false;
    state.level.rotorStarted = false;
    state.level.tutorialTimer = 0;
  }

  function frame(timestamp) {
    const delta = state.lastFrame ? Math.min((timestamp - state.lastFrame) / 1000, 0.05) : 0;
    state.lastFrame = timestamp;
    updatePlayer(delta);
    if (state.phase === "playing") {
      updateDepthSystem(delta);
      updateBrushMotion(delta);
      const previousSupply = state.electrical.supplyAvailable;
      const previousCurrent = state.electrical.flowing;
      updateBatterySystem(delta);
      syncElectricalSystem(delta);
      if (previousSupply !== state.electrical.supplyAvailable ||
        previousCurrent !== state.electrical.flowing) {
        updateHud();
      }
      const targetRpm = isCurrentFlowing() ? state.rotorTargetRpm : 0;
      const response = targetRpm > state.rotorRpm ? 2.4 : 5.2;
      state.rotorRpm += (targetRpm - state.rotorRpm) * (1 - Math.exp(-response * delta));
      state.rotorAngle = (state.rotorAngle + state.rotorRpm * (Math.PI * 2 / 60) * delta) % (Math.PI * 2);
      updateContactSparks(delta);
      updateLevelOne(delta);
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
      if (target === "brushOne" || target === "brushTwo") {
        const index = target === "brushOne" ? 0 : 1;
        selectBrush(index);
      } else {
        interactWithTarget(target);
      }
    } else {
      state.selectedTarget = null;
      state.selectedBrush = null;
      state.selectedRotorComponent = null;
      updateInteractionHud();
      updateBrushControls();
    }
  });

  ui.start.addEventListener("click", startGame);
  ui.resume.addEventListener("click", pauseGame);
  ui.pauseRestart.addEventListener("click", restartGame);
  ui.pauseButton.addEventListener("click", pauseGame);
  ui.restart.addEventListener("click", restartGame);
  ui.tutorialNext.addEventListener("click", advanceTutorial);
  ui.continue.addEventListener("click", () => {
    if (state.phase === "complete") notify("LEVEL 2 NOT AVAILABLE · LEVEL 1 COMPLETE");
  });
  ui.restartLevel.addEventListener("click", restartGame);
  ui.batteryOne.addEventListener("click", () => toggleBattery(0));
  ui.batteryTwo.addEventListener("click", () => toggleBattery(1));
  ui.batteryChargeButtons.forEach((button, index) => {
    button.addEventListener("click", () => toggleBatteryCharging(index));
  });
  ui.powerSourceControl.addEventListener("click", cycleBatterySource);
  ui.current.addEventListener("click", () => setCurrent(!state.current));
  ui.brushCounterclockwise.addEventListener("click", () => rotateSelectedBrush(-1));
  ui.brushClockwise.addEventListener("click", () => rotateSelectedBrush(1));
  ui.rotorSpeedDown.addEventListener("click", () => adjustRotorTarget(-1));
  ui.rotorSpeedUp.addEventListener("click", () => adjustRotorTarget(1));

  window.addEventListener("keydown", (event) => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key.toLowerCase();
    if (event.code === "Space") {
      event.preventDefault();
      if (state.phase === "title") startGame();
      else if (state.phase === "playing") setCurrent(!state.current);
    } else if (key === "escape" || key === "p") {
      pauseGame();
    } else if (key === "enter" && state.phase === "playing") {
      advanceTutorial();
    } else if (key === "r") {
      restartGame();
    } else if (key === "c" && state.phase === "playing") {
      chargeLowestBattery();
    } else if (key === "x" && state.phase === "playing") {
      cycleBatterySource();
    } else if (key === "t" && state.phase === "playing") {
      cycleRotorComponent();
    } else if (key === "v") {
      state.collision.debug = !state.collision.debug;
      updateInteractionHud();
      notify(`COLLISION DEBUG ${state.collision.debug ? "ON" : "OFF"}`);
    } else if ((key === "+" || key === "=") && state.phase === "playing") {
      adjustRotorTarget(1);
    } else if (key === "-" && state.phase === "playing") {
      adjustRotorTarget(-1);
    } else if (key === "tab" && state.phase === "playing") {
      event.preventDefault();
      selectBrush(state.selectedBrush === null ? 0 : (state.selectedBrush + 1) % state.brushes.length);
    } else if ((key === "1" || key === "2") && state.phase === "playing") {
      toggleBattery(Number(key) - 1);
    } else if (key === "q" && state.phase === "playing" && state.selectedBrush !== null) {
      rotateSelectedBrush(-1);
    } else if (key === "e" && state.phase === "playing" && state.selectedBrush !== null) {
      rotateSelectedBrush(1);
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

  syncElectricalSystem();
  resize();
  updateHud();
  window.requestAnimationFrame(frame);
})();
