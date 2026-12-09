(() => {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D context is unavailable.");

  const ui = {
    title: document.getElementById("title-screen"),
    menuViews: [...document.querySelectorAll("[data-menu-view]")],
    levelSelectGrid: document.getElementById("level-select-grid"),
    continueGame: document.getElementById("continue-game-button"),
    menuSaveStatus: document.getElementById("menu-save-status"),
    reducedMotion: document.getElementById("reduced-motion-control"),
    masterVolume: document.getElementById("master-volume-control"),
    masterVolumeValue: document.getElementById("master-volume-value"),
    musicVolume: document.getElementById("music-volume-control"),
    musicVolumeValue: document.getElementById("music-volume-value"),
    sfxVolume: document.getElementById("sfx-volume-control"),
    sfxVolumeValue: document.getElementById("sfx-volume-value"),
    muteAudio: document.getElementById("mute-audio-control"),
    visualEffects: document.getElementById("visual-effects-control"),
    reducedVisualEffects: document.getElementById("reduced-visual-effects-control"),
    audioStatus: document.getElementById("audio-status"),
    levelSelectButton: document.getElementById("level-select-button"),
    settingsButton: document.getElementById("settings-button"),
    helpButton: document.getElementById("help-button"),
    menuBackButtons: [...document.querySelectorAll("[data-menu-back]")],
    pause: document.getElementById("pause-screen"),
    result: document.getElementById("level-result-screen"),
    resultEyebrow: document.getElementById("level-result-eyebrow"),
    resultTitle: document.getElementById("level-result-title"),
    resultMessage: document.getElementById("level-result-message"),
    resultStats: document.getElementById("level-result-stats"),
    continue: document.getElementById("continue-button"),
    restartLevel: document.getElementById("restart-level-button"),
    resultLevels: document.getElementById("result-levels-button"),
    resultMenu: document.getElementById("result-menu-button"),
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
    levelTitle: document.getElementById("level-title"),
    missionLocation: document.getElementById("mission-location"),
    operationNumber: document.getElementById("operation-number"),
    levelValue: document.getElementById("level-value"),
    nodeStatus: document.getElementById("level-two-node-status"),
    stationOneStatus: document.getElementById("station-one-status"),
    stationTwoStatus: document.getElementById("station-two-status"),
    stationThreeRow: document.getElementById("station-three-row"),
    dashReadout: document.getElementById("dash-readout"),
    dashStatus: document.getElementById("dash-status"),
    dashControl: document.getElementById("dash-control"),
    dashHint: document.getElementById("dash-hint"),
    sceneLabel: document.querySelector(".scene-label"),
    bottomBar: document.querySelector(".bottom-bar"),
    start: document.getElementById("start-button"),
    resume: document.getElementById("resume-button"),
    pauseRestart: document.getElementById("pause-restart-button"),
    pauseLevels: document.getElementById("pause-levels-button"),
    pauseMenu: document.getElementById("pause-menu-button"),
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
    powerAllocation: document.getElementById("power-allocation-value"),
    powerAllocationControl: document.getElementById("power-allocation-control"),
    strategyCapacity: document.getElementById("strategy-capacity"),
    strategyCircuit: document.getElementById("strategy-circuit"),
    strategySecondary: document.getElementById("strategy-secondary"),
    strategyHazardsAverted: document.getElementById("strategy-hazards-averted"),
    strategyScore: document.getElementById("strategy-score"),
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
    levelTimeReadout: document.getElementById("level-time-readout"),
    levelTimeLabel: document.getElementById("level-time-label"),
    levelTimeValue: document.getElementById("level-time-value"),
    levelFourReadout: document.getElementById("level-four-readout"),
    levelFiveReadout: document.getElementById("level-five-readout"),
    levelFiveStage: document.getElementById("level-five-stage"),
    stationThreeStatus: document.getElementById("station-three-status"),
    levelFourRotorOne: document.getElementById("level-four-rotor-one"),
    levelFourRotorTwo: document.getElementById("level-four-rotor-two"),
    levelFourSync: document.getElementById("level-four-sync"),
    levelFourOverdrive: document.getElementById("level-four-overdrive"),
    levelFourCooldown: document.getElementById("level-four-cooldown"),
    overdriveControl: document.getElementById("overdrive-control"),
    levelFiveRotorOne: document.getElementById("level-five-rotor-one"),
    levelFiveRotorTwo: document.getElementById("level-five-rotor-two"),
    levelFiveRotorThree: document.getElementById("level-five-rotor-three"),
    levelFiveMaster: document.getElementById("level-five-master"),
    levelFiveSync: document.getElementById("level-five-sync"),
    levelFiveOverdrive: document.getElementById("level-five-overdrive"),
    levelFiveCooldown: document.getElementById("level-five-cooldown"),
    levelFiveOverdriveControl: document.getElementById("level-five-overdrive-control"),
    victoryLevelList: document.getElementById("victory-level-list"),
    overdriveHint: document.getElementById("overdrive-hint"),
    playerPositionX: document.getElementById("player-position-x"),
    playerPositionY: document.getElementById("player-position-y"),
    interactionIndicator: document.getElementById("interaction-indicator"),
    interactionStatus: document.getElementById("interaction-status"),
    interactionHint: document.getElementById("interaction-hint"),
    collisionIndicator: document.getElementById("collision-indicator"),
    collisionStatus: document.getElementById("collision-status"),
    threatIndicator: document.getElementById("threat-indicator"),
    enemyStatus: document.getElementById("enemy-status"),
    enemyDetails: document.getElementById("enemy-details"),
    hazardStatus: document.getElementById("hazard-status"),
    protectionStatus: document.getElementById("protection-status"),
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
      mode: "IDLE · NO DRAW",
      powerDemand: 0,
      allocatedPower: 60,
      powerShortage: false
    },
    strategy: {
      allocationIndex: 0,
      score: 0,
      finalScore: 0,
      finalized: false,
      objectivesCompleted: 0,
      hazardAvoidances: 0,
      pressureAvoidances: 0,
      powerManaged: false,
      secondaryCompleted: false,
      connectedStations: [false, false, false],
      firstCircuitRestored: false,
      circuitStableSeconds: 0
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
      bubbleTimer: 0, initialized: false, moving: false,
      dashTimer: 0, dashCooldown: 0, dashX: 0, dashY: 0, dashCostPending: 0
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
    threats: null,
    level: {
      number: 1,
      unlockedLevel: 1,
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
    },
    levelTwo: {
      stage: 0,
      activeStation: 0,
      stations: [],
      elapsed: 0,
      objectiveHold: 0,
      objectiveDuration: 8,
      depletionTimer: 0,
      powerManaged: false,
      reachedWarningDepth: false,
      returnedToSafeDepth: false,
      visitedStationTwo: false,
      tutorialTimer: 0
    },
    levelThree: {
      stage: 0,
      elapsed: 0,
      timeRemaining: 360,
      objectiveHold: 0,
      objectiveDuration: 6,
      depletionTimer: 0,
      hazardTimer: 11,
      hazardWarning: false,
      hazardPulse: 0,
      reachedWarningDepth: false,
      returnedToSafeDepth: false,
      reachedCriticalDepth: false,
      returnedFromCriticalDepth: false,
      powerManaged: false,
      tutorialTimer: 0
    },
    levelFour: null,
    levelFive: null
  };

  function createThreatState() {
    return {
      enemies: Array.from({ length: 3 }, (_, index) => ({
        enabled: false,
        kind: "ray",
        label: "PASSIVE RAY",
        hostile: false,
        x: 0,
        y: 0,
        homeX: 0,
        homeY: 0,
        vx: 0,
        vy: 0,
        speed: 28,
        detectionRange: 0,
        patrolX: 70,
        patrolY: 12,
        radius: 14,
        phase: index * 2.4,
        alerted: false,
        returning: false
      })),
      hazards: Array.from({ length: 3 }, (_, index) => ({
        enabled: false,
        kind: "barrier",
        label: "MOVING BARRIER",
        target: "hazardBarrier",
        x: 0,
        y: 0,
        baseX: 0,
        baseY: 0,
        width: 66,
        height: 18,
        radius: 36,
        travelX: 28,
        period: 9,
        warningLead: 2.4,
        activeDuration: 1.6,
        cycleTimer: 6.6,
        activeRemaining: 0,
        hitDuringActivation: false,
        phase: index * 1.7,
        warning: false
      })),
      elapsed: 0,
      protectionTimer: 0,
      impactFlash: 0,
      notificationCooldown: 0,
      hudTimer: 0
    };
  }

  state.threats = createThreatState();

  function createLevelFourState() {
    return {
      stage: 0,
      elapsed: 0,
      objectiveHold: 0,
      objectiveDuration: 6,
      depletionTimer: 0,
      powerManaged: false,
      reachedWarningDepth: false,
      returnedToSafeDepth: false,
      overdriveActive: false,
      overdriveRemaining: 0,
      overdriveCooldown: 0,
      overdriveUsed: false,
      overdriveRunTime: 0,
      hazardTimer: 22,
      hazardWarning: false,
      hazardPulse: 0,
      tutorialTimer: 0,
      rotorTwo: { x: 0, y: 0, angle: 0, rpm: 0, targetRpm: 150, direction: -1 }
    };
  }

  function createLevelFiveState() {
    return {
      stage: 0,
      elapsed: 0,
      objectiveHold: 0,
      objectiveDuration: 10,
      depletionTimer: 0,
      powerManaged: false,
      reachedWarningDepth: false,
      returnedToSafeDepth: false,
      reachedWarningBand: false,
      hazardTimer: 20,
      hazardWarning: false,
      hazardPulse: 0,
      hazardCount: 0,
      overdriveActive: false,
      overdriveRemaining: 0,
      overdriveCooldown: 0,
      overdriveUsed: false,
      masterActivated: false,
      visitedStations: [false, false, false],
      rotorThree: { x: 0, y: 0, angle: 0, rpm: 0, targetRpm: 150, direction: 1 },
      tutorialTimer: 0
    };
  }

  state.levelFour = createLevelFourState();
  state.levelFive = createLevelFiveState();
  const random = (min, max) => min + Math.random() * (max - min);
  const isRelayLevel = () => state.level.number === 2 ||
    state.level.number === 3 || state.level.number === 4 || state.level.number === 5;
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
    stationOneBrushOne: "STATION 01 · BRUSH CONTACT 01",
    stationOneBrushTwo: "STATION 01 · BRUSH CONTACT 02",
    stationTwoBrushOne: "STATION 02 · BRUSH CONTACT 01",
    stationTwoBrushTwo: "STATION 02 · BRUSH CONTACT 02",
    rotor: "MAIN ROTOR",
    gearOne: "DRIVE GEAR 01",
    gearTwo: "DRIVE GEAR 02",
    rotorTwo: "ROTOR 02",
    rotorThree: "ROTOR 03",
    stationTwo: "COMMUTATOR STATION 02",
    stationThree: "COMMUTATOR STATION 03",
    depthGate: "CRUSHING DEPTH GATE",
    trenchBoundary: "TRENCH BOUNDARY",
    hazardBarrier: "MOVING BARRIER",
    electricalHazard: "ELECTRICAL HAZARD",
    pressureVent: "PRESSURE VENT",
    enemy: "UNDERWATER CREATURE"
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
      copy: "Use G to shift power between rotor drive and reserve. Higher rotor speeds use more energy; recharge with C or a battery control.",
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
  const levelTwoObjectives = [
    {
      title: "REACH COMMUTATOR STATION 01",
      copy: "Swim to the central assembly. The station is clear of the crushing-depth ridge; approach its brush contacts to begin.",
      requirement: "Move within range of the central commutator.",
      target: "commutator"
    },
    {
      title: "ALIGN STATION 01 CONTACTS",
      copy: "Station 01 needs Brush 01 at 12 o'clock and Brush 02 at 6. Select a contact and turn it with Q or E.",
      requirement: "Position Station 01 contacts at 12 and 6.",
      target: "brushOne"
    },
    {
      title: "ESTABLISH THE FIRST CONNECTION",
      copy: "Wait for the contacts to settle, then engage current with Space. One live connection records the first relay.",
      requirement: "Restore current at Station 01.",
      target: "commutator"
    },
    {
      title: "REACH COMMUTATOR STATION 02",
      copy: "Swim to the illuminated relay to the right of the main machine. Press E at its panel to switch your brush controls to Station 02.",
      requirement: "Reach and activate the second station panel.",
      target: "stationTwo"
    },
    {
      title: "MANAGE BOTH POWER CELLS",
      copy: "Use G to allocate drive versus reserve, X to prioritize a battery, or recharge at either relay. Charging pauses when you leave.",
      requirement: "Change power priority or start a local recharge.",
      target: "stationTwo"
    },
    {
      title: "CROSS THE PRESSURE RIDGE SAFELY",
      copy: "Descend into the amber warning band, then return to safe depth before working. A red pressure gate blocks the crushing zone.",
      requirement: "Visit warning depth and return to SAFE DEPTH.",
      target: null
    },
    {
      title: "ALIGN STATION 02 CONTACTS",
      copy: "Station 02 uses a different arrangement: Brush 01 at 3 o'clock and Brush 02 at 9. Select and turn both contacts.",
      requirement: "Position Station 02 contacts at 3 and 9.",
      target: "stationTwo"
    },
    {
      title: "ENERGIZE THE SECOND RELAY",
      copy: "With both contacts aligned, engage current at Station 02. The first relay stays connected while its brushes are left in place.",
      requirement: "Restore current at Station 02.",
      target: "stationTwo"
    },
    {
      title: "START THE MAIN ROTOR",
      copy: "With both relay nodes connected, keep current flowing and raise the main rotor above 90 RPM. Shift performs a short, collision-safe dash.",
      requirement: "Run the rotor above 90 RPM.",
      target: "rotor"
    },
    {
      title: "HOLD THE DUAL-NODE CIRCUIT",
      copy: "Maintain current, both connected relays, a rotor above 90 RPM, and safe pressure. A brief interruption resets the final hold.",
      requirement: "Maintain dual-node power for 8 seconds.",
      target: "rotor"
    }
  ];
  const levelThreeObjectives = [
    { title: "ENTER THE CRUSHING DEPTH TRENCH", copy: "The abyssal trench is below. Pressure warnings and timed pulses are active; keep the safe upper route in sight.", requirement: "Dive initialization confirmed.", target: null },
    { title: "LOCATE COMMUTATOR STATION 01", copy: "Approach the main commutator and inspect its brush contacts before the first pressure ridge.", requirement: "Reach the central commutator.", target: "commutator" },
    { title: "NAVIGATE THE FIRST PRESSURE HAZARD", copy: "Descend into the amber warning band, then return to safe depth. Pressure rises gradually; the marked crushing boundary remains blocked.", requirement: "Visit warning depth and return to SAFE DEPTH.", target: null },
    { title: "ALIGN STATION 01 CONTACTS", copy: "Align Brush 01 at 12 o'clock and Brush 02 at 6. Select a contact and turn it with Q or E.", requirement: "Align Station 01 brushes at 12 and 6.", target: "brushOne" },
    { title: "ESTABLISH THE FIRST CONNECTION", copy: "When both contacts settle, engage current with Space. A live relay remains connected when you move to the next station.", requirement: "Restore current at Station 01.", target: "commutator" },
    { title: "REACH COMMUTATOR STATION 02", copy: "Move to the illuminated relay to the right of the main machine. Press E at its panel to transfer brush control.", requirement: "Activate the second station panel.", target: "stationTwo" },
    { title: "MANAGE BOTH POWER CELLS", copy: "Use G to shift drive/reserve allocation and X to balance supply. Recharge at either station before reserves become critical.", requirement: "Change power priority or start a local recharge.", target: "stationTwo" },
    { title: "CROSS THE CRITICAL PRESSURE REGION", copy: "Enter the red critical band, then retreat to safe depth. Watch for the pressure-pulse countdown and move clear when it warns.", requirement: "Visit critical pressure and return to SAFE DEPTH.", target: null },
    { title: "RESTORE THE SECOND CONNECTION", copy: "Station 02 requires Brush 01 at 3 o'clock and Brush 02 at 9. Align both contacts and engage current.", requirement: "Align and energize Station 02.", target: "stationTwo" },
    { title: "ACTIVATE THE MAIN ROTOR", copy: "Keep both relays connected and both batteries available. Raise the rotor above 105 RPM while current flows.", requirement: "Run the rotor above 105 RPM.", target: "rotor" },
    { title: "MAINTAIN THE POWER CONDITION", copy: "Hold dual-battery power, both connected relays, a rotor above 105 RPM, and safe pressure for six seconds.", requirement: "Maintain the required power for six seconds.", target: "rotor" },
    { title: "REACH THE SAFE COMPLETION BAY", copy: "With the machinery stable and both relays live, return to the marked upper-left safe bay before the pressure deadline.", requirement: "Reach the marked safe bay with power maintained.", target: null }
  ];
  const levelFourObjectives = [
    { title: "ENTER THE POWER FACILITY", copy: "The deep-trench power facility is online at reduced load. Locate its first rotor chamber and monitor both battery reserves.", requirement: "Facility systems initialized.", target: null },
    { title: "LOCATE ROTOR STATION 01", copy: "Approach the main assembly to reach the first rotor station.", requirement: "Move within range of the central station.", target: "commutator" },
    { title: "ALIGN STATION 01 CONTACTS", copy: "Align Brush 01 at 12 o'clock and Brush 02 at 6. The first rotor cannot start on a misaligned circuit.", requirement: "Set Station 01 contacts to 12 and 6.", target: "brushOne" },
    { title: "ESTABLISH CONNECTION 01", copy: "Restore current at Station 01. Its rotor will accelerate smoothly and coast down if the connection is lost.", requirement: "Energize Station 01.", target: "commutator" },
    { title: "START ROTOR 01", copy: "Raise the first rotor above 80 RPM while keeping its commutator connection stable.", requirement: "Run Rotor 01 above 80 RPM.", target: "rotor" },
    { title: "REACH AND ENERGIZE ROTOR 02", copy: "Travel to the right-hand rotor chamber, align Brush 01 at 3 o'clock and Brush 02 at 9, then restore current at Station 02.", requirement: "Align and energize Station 02.", target: "stationTwo" },
    { title: "MANAGE BOTH BATTERIES", copy: "Use G to allocate drive power, X to shift battery priority, or recharge at a relay. Overdrive draws heavily from both cells.", requirement: "Make a battery-management choice.", target: "stationTwo" },
    { title: "SYNCHRONIZE THE ROTORS", copy: "Restore Station 02 current and match both powered rotors above 110 RPM. Their directions are opposite; their speeds must stay within 12 RPM.", requirement: "Keep both rotors within 12 RPM.", target: "rotor" },
    { title: "ENGAGE ROTOR OVERDRIVE", copy: "With both stations powered and the rotors synchronized, engage the timed overdrive from the facility control.", requirement: "Activate overdrive with both cells online.", target: "rotor" },
    { title: "MONITOR SPEED AND STABILITY", copy: "Hold both rotors in the high-speed band for four seconds. The amber warning begins near the safe operating limit; overdrive shuts down if power or pressure becomes unsafe.", requirement: "Maintain stable overdrive for four seconds.", target: "rotor" },
    { title: "CLEAR THE PRESSURE RIDGE", copy: "A pulsed pressure wave is approaching. Visit the warning band, then return to safe depth; do not enter the critical zone.", requirement: "Return to SAFE DEPTH after the warning band.", target: null },
    { title: "MAINTAIN FACILITY OUTPUT", copy: "Hold both connected rotors synchronized above 150 RPM with safe pressure and usable reserves.", requirement: "Maintain dual-rotor output for six seconds.", target: "rotor" },
    { title: "REACH THE COMPLETION GANTRY", copy: "Keep the facility powered and move to the marked upper-right completion gantry.", requirement: "Reach the gantry with output stable.", target: null }
  ];
  const levelFiveObjectives = [
    { title: "ENTER THE ABYSSAL FACILITY", copy: "The deepest trench facility is under extreme pressure. Locate the master control and note all three station markers.", requirement: "Facility systems initialized.", target: null },
    { title: "LOCATE THE MASTER CONTROL", copy: "Approach the central assembly. Its master commutator will remain locked until the supporting network is restored.", requirement: "Reach the central control area.", target: "commutator" },
    { title: "ALIGN STATION 01", copy: "Station 01 needs Brush 01 at 12 o'clock and Brush 02 at 6. Align both contacts before restoring current.", requirement: "Set Station 01 contacts to 12 and 6.", target: "brushOne" },
    { title: "RESTORE INITIAL POWER", copy: "Engage current at Station 01 to power the master shaft and unlock the first relay.", requirement: "Energize Station 01.", target: "commutator" },
    { title: "MANAGE THE POWER RESERVES", copy: "Use G to allocate rotor drive versus reserve, X to switch source priority, or recharge locally. Preserve enough for the final overdrive.", requirement: "Make a battery-management choice.", target: "batteryOne" },
    { title: "CROSS THE PRESSURE RIDGE", copy: "Visit the amber pressure band and return to safe depth. Station 02 opens after this pressure check.", requirement: "Visit warning depth and return safely.", target: null },
    { title: "ALIGN STATION 02", copy: "Transfer controls to the east relay. Its contacts must face 3 and 9 o'clock.", requirement: "Set Station 02 contacts to 3 and 9.", target: "stationTwo" },
    { title: "RESTORE THE EAST RELAY", copy: "Reconnect current at Station 02. The first station remains latched while you travel.", requirement: "Energize Station 02.", target: "stationTwo" },
    { title: "REACH THE DEEP RELAY", copy: "Follow the marked upper passage to Station 03. Avoid the timed pressure pulse while crossing the machinery.", requirement: "Activate Station 03.", target: "stationThree" },
    { title: "ALIGN STATION 03", copy: "Station 03 uses the opposite brush arrangement: Brush 01 at 9 and Brush 02 at 3 o'clock.", requirement: "Set Station 03 contacts to 9 and 3.", target: "stationThree" },
    { title: "RESTORE THE DEEP RELAY", copy: "Establish current at Station 03. All three station indicators must be connected and energized.", requirement: "Energize Station 03.", target: "stationThree" },
    { title: "SYNCHRONIZE SUPPORT ROTORS", copy: "Power all three shafts and match their speeds within 10 RPM. Use T to select each rotor, then adjust its set speed.", requirement: "Synchronize all powered rotors.", target: "rotor" },
    { title: "ARM THE MASTER COMMUTATOR", copy: "Return to Station 01 after both support rotors are synchronized. Re-engage the master current to arm the final shaft.", requirement: "Activate the master commutator.", target: "commutator" },
    { title: "ENGAGE ABYSSAL OVERDRIVE", copy: "The master rotor is armed. Start the timed overdrive and hold stable output while the pressure system surges.", requirement: "Maintain the overdrive power condition.", target: "rotor" }
  ];
  const levelFiveStageLabels = [
    "ENTER THE ABYSS",
    "RESTORE ELECTRICAL NETWORK",
    "MANAGE THE BATTERIES",
    "SURVIVE CRUSHING DEPTH",
    "SYNCHRONIZE THE ROTORS",
    "FINAL POWER ACTIVATION"
  ];
  const levelCatalog = [
    { number: 1, title: "ABYSSAL INITIATION", description: "Learn the commutator, restore the first circuit, and bring the trench rotor online." },
    { number: 2, title: "DUAL BATTERY CHALLENGE", description: "Balance two power cells, connect relay stations, and manage the pressure ridge." },
    { number: 3, title: "CRUSHING DEPTH", description: "Navigate timed pressure pulses and restore the machinery before the deadline." },
    { number: 4, title: "ROTOR OVERDRIVE", description: "Synchronize two rotor chambers and control a high-load overdrive sequence." },
    { number: 5, title: "ABYSSAL MASTERMIND", description: "Restore the deep-facility network and stabilize its master rotor under extreme pressure." }
  ];
  const saveKey = "nautilus-commutator-save";
  const saveVersion = 2;
  const saveData = {
    version: saveVersion,
    unlockedLevels: [1],
    completedLevels: [],
    currentLevel: 1,
    resumeAvailable: false,
    highScores: {},
    settings: {
      reducedMotion: false,
      masterVolume: 70,
      musicVolume: 45,
      sfxVolume: 65,
      muted: false,
      visualEffects: true,
      reducedVisualEffects: false
    }
  };
  let saveNotice = "";
  const interactionTargets = [
    "commutator", "stationTwo", "stationThree", "rotorTwo", "rotorThree",
    "batteryOne", "batteryTwo",
    "brushOne", "brushTwo", "rotor", "gearOne", "gearTwo"
  ];
  const powerAllocationProfiles = [
    { label: "BALANCED", drive: 60, reserve: 40, drainMultiplier: 1 },
    { label: "ROTOR PRIORITY", drive: 80, reserve: 20, drainMultiplier: 1.08 },
    { label: "CONSERVE", drive: 40, reserve: 60, drainMultiplier: 0.78 }
  ];
  function setMenuView(viewName) {
    for (const view of ui.menuViews) {
      view.hidden = view.dataset.menuView !== viewName;
    }
    if (viewName === "levels") renderLevelSelection();
    if (viewName === "home") updateMenuState();
  }

  function updateMenuState() {
    const level = Math.max(1, Math.min(5, saveData.currentLevel));
    ui.continueGame.disabled = !saveData.resumeAvailable;
    ui.continueGame.querySelector("span").textContent = saveData.resumeAvailable
      ? `CONTINUE GAME · LEVEL 0${level}` : "CONTINUE GAME";
    ui.menuSaveStatus.textContent = saveNotice || (saveData.resumeAvailable
      ? `CAMPAIGN DATA · LEVEL 0${level} READY`
      : "CAMPAIGN DATA · NEW DIVE");
  }

  function renderLevelSelection() {
    ui.levelSelectGrid.replaceChildren();
    for (const level of levelCatalog) {
      const unlocked = level.number <= state.level.unlockedLevel;
      const completed = saveData.completedLevels.includes(level.number);
      const highScore = saveData.highScores[String(level.number)];
      const card = document.createElement("button");
      card.type = "button";
      card.className = `level-card${completed ? " completed" : ""}`;
      card.disabled = !unlocked;
      card.setAttribute("aria-label", `Level ${level.number}: ${level.title}, ${completed ? "completed" : unlocked ? "unlocked" : "locked"}`);

      const number = document.createElement("span");
      number.className = "level-card-number";
      number.textContent = `LEVEL 0${level.number}`;
      card.append(number);

      const status = document.createElement("span");
      status.className = "level-card-status";
      status.textContent = completed ? "✓ COMPLETED"
        : unlocked ? "● UNLOCKED" : `▣ LOCKED · COMPLETE LEVEL 0${level.number - 1}`;
      card.append(status);

      const title = document.createElement("strong");
      title.className = "level-card-title";
      title.textContent = level.title;
      card.append(title);

      const description = document.createElement("p");
      description.textContent = level.description;
      card.append(description);

      if (Number.isFinite(highScore)) {
        const score = document.createElement("span");
        score.className = "level-card-score";
        score.textContent = `BEST STRATEGY SCORE · ${String(highScore).padStart(4, "0")}`;
        card.append(score);
      }

      if (unlocked) {
        card.addEventListener("click", () => startSelectedLevel(level.number));
      }
      ui.levelSelectGrid.append(card);
    }
  }

  function applyReducedMotionSetting(enabled) {
    saveData.settings.reducedMotion = enabled;
    ui.reducedMotion.checked = enabled;
    document.documentElement.classList.toggle("reduce-motion", enabled);
  }

  function normalizeVolume(value, fallback) {
    return Number.isFinite(value) ? Math.max(0, Math.min(100, Math.round(value))) : fallback;
  }

  function applySettingsToControls() {
    ui.masterVolume.value = String(saveData.settings.masterVolume);
    ui.masterVolumeValue.value = `${saveData.settings.masterVolume}%`;
    ui.musicVolume.value = String(saveData.settings.musicVolume);
    ui.musicVolumeValue.value = `${saveData.settings.musicVolume}%`;
    ui.sfxVolume.value = String(saveData.settings.sfxVolume);
    ui.sfxVolumeValue.value = `${saveData.settings.sfxVolume}%`;
    ui.muteAudio.checked = saveData.settings.muted;
    ui.visualEffects.checked = saveData.settings.visualEffects;
    ui.reducedVisualEffects.checked = saveData.settings.reducedVisualEffects;
  }

  function loadGameData() {
    let serialized;
    try {
      serialized = window.localStorage.getItem(saveKey);
    } catch (error) {
      console.warn("Campaign save could not be read from local storage.", error);
      saveNotice = "SAVE UNAVAILABLE · LOCAL STORAGE BLOCKED";
      updateMenuState();
      return;
    }
    if (serialized === null) {
      updateMenuState();
      return;
    }

    let loaded;
    try {
      loaded = JSON.parse(serialized);
    } catch (error) {
      console.warn("Campaign save data is corrupted and will be ignored.", error);
      saveNotice = "SAVE INVALID · STARTING NEW CAMPAIGN";
      updateMenuState();
      return;
    }
    const validShape = loaded && typeof loaded === "object" &&
      (loaded.version === 1 || loaded.version === saveVersion) &&
      Array.isArray(loaded.unlockedLevels) &&
      Array.isArray(loaded.completedLevels) &&
      Number.isInteger(loaded.currentLevel) &&
      typeof loaded.resumeAvailable === "boolean" &&
      loaded.highScores && typeof loaded.highScores === "object" &&
      !Array.isArray(loaded.highScores) &&
      loaded.settings && typeof loaded.settings.reducedMotion === "boolean" &&
      !Array.isArray(loaded.settings);
    if (!validShape) {
      console.warn("Campaign save data has an unsupported version or invalid structure.");
      saveNotice = "SAVE INVALID · STARTING NEW CAMPAIGN";
      updateMenuState();
      return;
    }

    const completedCandidates = new Set(
      loaded.completedLevels.filter((level) =>
        Number.isInteger(level) && level >= 1 && level <= 5
      )
    );
    const completedLevels = [];
    let unlockedLevel = 1;
    for (let level = 1; level <= 5; level += 1) {
      if (level !== unlockedLevel || !completedCandidates.has(level)) break;
      completedLevels.push(level);
      unlockedLevel = Math.min(5, level + 1);
    }

    const currentLevel = Number.isInteger(loaded.currentLevel) &&
      loaded.currentLevel >= 1 && loaded.currentLevel <= unlockedLevel
      ? loaded.currentLevel : unlockedLevel;
    const highScores = {};
    for (let level = 1; level <= 5; level += 1) {
      const score = loaded.highScores[String(level)];
      if (Number.isFinite(score) && score >= 0) {
        highScores[String(level)] = Math.min(9999, Math.floor(score));
      }
    }

    saveData.unlockedLevels = Array.from({ length: unlockedLevel }, (_, index) => index + 1);
    saveData.completedLevels = completedLevels;
    saveData.currentLevel = currentLevel;
    saveData.resumeAvailable = loaded.resumeAvailable && currentLevel <= unlockedLevel;
    saveData.highScores = highScores;
    saveData.settings.reducedMotion = loaded.settings.reducedMotion;
    if (loaded.version >= 2) {
      saveData.settings.masterVolume = normalizeVolume(loaded.settings.masterVolume, 70);
      saveData.settings.musicVolume = normalizeVolume(loaded.settings.musicVolume, 45);
      saveData.settings.sfxVolume = normalizeVolume(loaded.settings.sfxVolume, 65);
      saveData.settings.muted = typeof loaded.settings.muted === "boolean"
        ? loaded.settings.muted : false;
      saveData.settings.visualEffects = typeof loaded.settings.visualEffects === "boolean"
        ? loaded.settings.visualEffects : true;
      saveData.settings.reducedVisualEffects = typeof loaded.settings.reducedVisualEffects === "boolean"
        ? loaded.settings.reducedVisualEffects : false;
    }
    state.level.unlockedLevel = unlockedLevel;
    applyReducedMotionSetting(saveData.settings.reducedMotion);
    applySettingsToControls();
    audio.applySettings();
    saveNotice = saveData.resumeAvailable ? `SAVE LOADED · LEVEL 0${currentLevel} READY` : "";
    updateMenuState();
  }

  function saveGameData() {
    saveData.version = saveVersion;
    saveData.unlockedLevels = Array.from(
      { length: state.level.unlockedLevel },
      (_, index) => index + 1
    );
    const data = {
      version: saveVersion,
      unlockedLevels: saveData.unlockedLevels,
      completedLevels: saveData.completedLevels.slice(),
      currentLevel: saveData.currentLevel,
      resumeAvailable: saveData.resumeAvailable,
      highScores: { ...saveData.highScores },
      settings: { ...saveData.settings }
    };
    try {
      window.localStorage.setItem(saveKey, JSON.stringify(data));
    } catch (error) {
      console.warn("Campaign progress could not be saved to local storage.", error);
      saveNotice = "SAVE FAILED · LOCAL STORAGE UNAVAILABLE";
      updateMenuState();
      notify("CAMPAIGN SAVE FAILED · LOCAL STORAGE UNAVAILABLE");
      return false;
    }
    saveNotice = "";
    updateMenuState();
    return true;
  }

  const audio = (() => {
    let audioContext = null;
    let masterGain = null;
    let musicGain = null;
    let sfxGain = null;
    let musicOscillators = [];
    let musicNoiseGain = null;
    let musicFilter = null;
    let initialized = false;
    let musicMode = "";
    let musicModeLevel = 0.2;
    let effectsElapsed = 0;
    const activeVoices = new Set();
    const lastPlayed = new Map();
    const previous = {
      phase: null,
      flowing: false,
      rotorActive: false,
      rotorHigh: false,
      batteryDraining: false,
      batteryLow: [false, false],
      pressureWarning: false,
      hazardWarning: false,
      hazardActive: false,
      enemyAlerted: false,
      overdrive: false,
      movementElapsed: 0
    };
    const effects = {
      ui: { frequency: 620, duration: 0.055, volume: 0.12, cooldown: 0.045 },
      movement: { frequency: 185, endFrequency: 120, duration: 0.11, volume: 0.055, cooldown: 1.2 },
      brush: { frequency: 440, endFrequency: 310, duration: 0.12, volume: 0.15, cooldown: 0.08 },
      aligned: { frequency: 760, endFrequency: 980, duration: 0.2, volume: 0.22, cooldown: 0.2 },
      connect: { frequency: 310, endFrequency: 620, duration: 0.32, volume: 0.22, cooldown: 0.2 },
      disconnect: { frequency: 360, endFrequency: 170, duration: 0.22, volume: 0.16, cooldown: 0.2 },
      incorrect: { frequency: 175, endFrequency: 105, duration: 0.2, volume: 0.17, cooldown: 0.2 },
      charge: { frequency: 420, endFrequency: 720, duration: 0.24, volume: 0.16, cooldown: 0.25 },
      drain: { frequency: 128, endFrequency: 92, duration: 0.24, volume: 0.075, cooldown: 2.5 },
      lowBattery: { frequency: 250, endFrequency: 190, duration: 0.3, volume: 0.22, cooldown: 1.2 },
      rotorStart: { frequency: 90, endFrequency: 190, duration: 0.55, volume: 0.22, cooldown: 0.5 },
      rotorHigh: { frequency: 165, endFrequency: 280, duration: 0.34, volume: 0.14, cooldown: 1.2 },
      rotorStop: { frequency: 190, endFrequency: 82, duration: 0.34, volume: 0.19, cooldown: 0.5 },
      overdrive: { frequency: 120, endFrequency: 330, duration: 0.6, volume: 0.25, cooldown: 0.8 },
      pressure: { frequency: 115, endFrequency: 78, duration: 0.48, volume: 0.2, cooldown: 1.5 },
      hazard: { frequency: 260, endFrequency: 140, duration: 0.38, volume: 0.2, cooldown: 1.5 },
      enemy: { frequency: 330, endFrequency: 250, duration: 0.36, volume: 0.16, cooldown: 1.5 },
      success: { frequency: 520, endFrequency: 880, duration: 0.65, volume: 0.24, cooldown: 1 },
      failure: { frequency: 230, endFrequency: 72, duration: 0.72, volume: 0.24, cooldown: 1 }
    };

    function reportAudioError(error) {
      console.warn("Procedural audio is unavailable in this browser session.", error);
      ui.audioStatus.textContent = "AUDIO UNAVAILABLE · GAMEPLAY CONTINUES WITHOUT SOUND";
    }

    function smoothValue(param, value, seconds = 0.22) {
      if (!audioContext || !param) return;
      const now = audioContext.currentTime;
      param.cancelScheduledValues(now);
      param.setTargetAtTime(value, now, seconds);
    }

    function initialize() {
      if (initialized) return Boolean(audioContext);
      initialized = true;
      const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextConstructor) {
        ui.audioStatus.textContent = "WEB AUDIO UNAVAILABLE · GAMEPLAY CONTINUES WITHOUT SOUND";
        return false;
      }

      try {
        audioContext = new AudioContextConstructor();
        masterGain = audioContext.createGain();
        musicGain = audioContext.createGain();
        sfxGain = audioContext.createGain();
        musicFilter = audioContext.createBiquadFilter();
        musicFilter.type = "lowpass";
        musicFilter.frequency.value = 620;
        musicGain.connect(masterGain);
        sfxGain.connect(masterGain);
        masterGain.connect(audioContext.destination);

        const notes = [1, 1.5, 2.01];
        const levels = [0.27, 0.1, 0.045];
        musicOscillators = [];
        for (let index = 0; index < notes.length; index += 1) {
          const oscillator = audioContext.createOscillator();
          const voiceGain = audioContext.createGain();
          oscillator.type = index === 1 ? "triangle" : "sine";
          oscillator.frequency.value = 46.25 * notes[index];
          voiceGain.gain.value = levels[index];
          oscillator.connect(voiceGain);
          voiceGain.connect(musicFilter);
          musicOscillators.push(oscillator);
          oscillator.start();
        }
        musicNoiseGain = audioContext.createGain();
        musicNoiseGain.gain.value = 0.11;
        musicFilter.connect(musicGain);

        const noiseBuffer = audioContext.createBuffer(
          1, audioContext.sampleRate * 2, audioContext.sampleRate
        );
        const noiseData = noiseBuffer.getChannelData(0);
        for (let index = 0; index < noiseData.length; index += 1) {
          noiseData[index] = (Math.random() * 2 - 1) * 0.3;
        }
        const noiseSource = audioContext.createBufferSource();
        const noiseFilter = audioContext.createBiquadFilter();
        noiseFilter.type = "lowpass";
        noiseFilter.frequency.value = 180;
        noiseSource.buffer = noiseBuffer;
        noiseSource.loop = true;
        noiseSource.connect(noiseFilter);
        noiseFilter.connect(musicNoiseGain);
        noiseSource.start();
        applySettings();
        ui.audioStatus.textContent = "PROCEDURAL AUDIO READY · NO EXTERNAL ASSETS";
        syncMusicMode();
        return true;
      } catch (error) {
        reportAudioError(error);
        return false;
      }
    }

    function syncMusicMode() {
      if (!audioContext || !musicGain) return;
      const phase = state.phase;
      const level = Math.max(1, Math.min(5, state.level.number));
      const mode = `${phase}-${level}`;
      if (mode === musicMode) return;
      musicMode = mode;
      const root = phase === "playing" ? 41.2 + level * 2.1
        : phase === "complete" ? 55
          : phase === "failed" ? 38.9 : 46.25;
      musicModeLevel = phase === "playing" ? 0.38
        : phase === "paused" ? 0.035
          : phase === "complete" || phase === "failed" ? 0.24 : 0.2;
      const intervals = phase === "failed" ? [1, 1.19, 1.42] : [1, 1.5, 2.01];
      for (let index = 0; index < musicOscillators.length; index += 1) {
        smoothValue(musicOscillators[index].frequency, root * intervals[index], 0.7);
      }
      smoothValue(musicGain.gain, saveData.settings.muted ? 0
        : saveData.settings.musicVolume / 100 * musicModeLevel, 0.8);
      smoothValue(musicFilter.frequency, phase === "playing" ? 720 : 540, 0.8);
    }

    function applySettings() {
      if (!audioContext) return;
      const muted = saveData.settings.muted;
      smoothValue(masterGain.gain, muted ? 0 : saveData.settings.masterVolume / 100, 0.12);
      smoothValue(musicGain.gain, muted ? 0
        : saveData.settings.musicVolume / 100 * musicModeLevel, 0.15);
      smoothValue(sfxGain.gain, muted ? 0 : saveData.settings.sfxVolume / 100, 0.12);
      syncMusicMode();
    }

    function unlock() {
      if (!initialize() || !audioContext) return;
      if (audioContext.state === "suspended") {
        audioContext.resume().then(() => {
          ui.audioStatus.textContent = "PROCEDURAL AUDIO READY · NO EXTERNAL ASSETS";
          syncMusicMode();
        }).catch(reportAudioError);
      } else {
        syncMusicMode();
      }
    }

    function play(name) {
      if (!audioContext || audioContext.state !== "running" ||
        saveData.settings.muted || saveData.settings.sfxVolume === 0 ||
        activeVoices.size >= 8) return;
      const effect = effects[name];
      if (!effect) return;
      const nowMs = performance.now();
      const previousTime = lastPlayed.get(name) || 0;
      if (nowMs - previousTime < effect.cooldown * 1000) return;
      lastPlayed.set(name, nowMs);
      try {
        const oscillator = audioContext.createOscillator();
        const envelope = audioContext.createGain();
        const now = audioContext.currentTime;
        const end = now + effect.duration;
        oscillator.type = name === "incorrect" || name === "pressure" ? "triangle" : "sine";
        oscillator.frequency.setValueAtTime(effect.frequency, now);
        oscillator.frequency.exponentialRampToValueAtTime(
          Math.max(20, effect.endFrequency || effect.frequency * 0.82), end
        );
        envelope.gain.setValueAtTime(0.0001, now);
        envelope.gain.linearRampToValueAtTime(effect.volume, now + 0.025);
        envelope.gain.exponentialRampToValueAtTime(0.0001, end);
        oscillator.connect(envelope);
        envelope.connect(sfxGain);
        activeVoices.add(oscillator);
        oscillator.onended = () => {
          activeVoices.delete(oscillator);
          oscillator.disconnect();
          envelope.disconnect();
        };
        oscillator.start(now);
        oscillator.stop(end + 0.02);
      } catch (error) {
        reportAudioError(error);
      }
    }

    function update(delta) {
      syncMusicMode();
      if (!audioContext || audioContext.state !== "running") return;
      const flowing = state.electrical.flowing;
      const rotorActive = state.rotorRpm > 8;
      const rotorHigh = state.rotorRpm >= 120 ||
        state.levelFour.rotorTwo.rpm >= 120 || state.levelFive.rotorThree.rpm >= 120;
      const batteryDraining = state.phase === "playing" && state.batteryStats.drainRate > 0.2;
      const batteryLow = [getBatteryPercent(0) <= lowBatteryThreshold, getBatteryPercent(1) <= lowBatteryThreshold];
      const hazards = state.threats ? state.threats.hazards : [];
      const hazardWarning = hazards.some((hazard) => hazard.enabled && hazard.warning);
      const hazardActive = hazards.some((hazard) => hazard.enabled && hazard.activeRemaining > 0);
      const enemyAlerted = state.threats &&
        state.threats.enemies.some((enemy) => enemy.enabled && enemy.hostile && enemy.alerted);
      const pressureWarning = state.depth.zone > 0;
      const overdrive = state.levelFour.overdriveActive || state.levelFive.overdriveActive;

      if (state.phase !== previous.phase) {
        if (state.phase === "complete") play("success");
        else if (state.phase === "failed") play("failure");
        previous.phase = state.phase;
      }
      if (flowing !== previous.flowing) {
        if (flowing) play("connect");
        else if (previous.flowing) play("disconnect");
        previous.flowing = flowing;
      }
      if (rotorActive !== previous.rotorActive) {
        play(rotorActive ? "rotorStart" : "rotorStop");
        previous.rotorActive = rotorActive;
      }
      if (rotorHigh && !previous.rotorHigh) play("rotorHigh");
      if (batteryDraining && !previous.batteryDraining) play("drain");
      previous.rotorHigh = rotorHigh;
      previous.batteryDraining = batteryDraining;
      for (let index = 0; index < batteryLow.length; index += 1) {
        if (batteryLow[index] && !previous.batteryLow[index]) play("lowBattery");
        previous.batteryLow[index] = batteryLow[index];
      }
      if (pressureWarning && !previous.pressureWarning) play("pressure");
      if (hazardWarning && !previous.hazardWarning) play("hazard");
      if (hazardActive && !previous.hazardActive) play("hazard");
      if (enemyAlerted && !previous.enemyAlerted) play("enemy");
      if (overdrive && !previous.overdrive) play("overdrive");
      previous.pressureWarning = pressureWarning;
      previous.hazardWarning = hazardWarning;
      previous.hazardActive = hazardActive;
      previous.enemyAlerted = enemyAlerted;
      previous.overdrive = overdrive;

      effectsElapsed += delta;
      if (state.phase === "playing" && state.player.moving) {
        previous.movementElapsed += delta;
        if (previous.movementElapsed >= 1.25) {
          play("movement");
          previous.movementElapsed = 0;
        }
      } else {
        previous.movementElapsed = 0;
      }
      if (effectsElapsed >= 0.75) {
        effectsElapsed = 0;
        if (!saveData.settings.muted) {
          const intensity = Math.min(0.28, state.rotorRpm / 900) +
            (pressureWarning ? 0.04 : 0);
          const modeLevel = state.phase === "playing" ? 0.38 + intensity : musicModeLevel;
          smoothValue(musicGain.gain, saveData.settings.musicVolume / 100 * modeLevel, 0.5);
        }
      }
    }

    return { applySettings, unlock, play, update };
  })();

  const playerHalfWidth = 9;
  const playerHalfHeight = 11;
  const playerCollisionBounds = { x: 0, y: 0, width: playerHalfWidth * 2, height: playerHalfHeight * 2 };
  const threatCollisionBounds = { x: 0, y: 0, width: 0, height: 0 };
  const threatLayouts = {
    1: {
      enemies: [
        { kind: "ray", label: "PASSIVE RAY", x: 0.76, y: 0.26, speed: 20, detection: 0, patrolX: 0.09, patrolY: 0.035, radius: 17, hostile: false }
      ],
      hazards: []
    },
    2: {
      enemies: [
        { kind: "eel", label: "SCOUT EEL", x: 0.8, y: 0.32, speed: 32, detection: 128, patrolX: 0.12, patrolY: 0.04, radius: 13, hostile: true }
      ],
      hazards: [
        { kind: "barrier", label: "GATE BARRIER", x: 0.72, y: 0.61, period: 10, warning: 2.6, duration: 1.5, travel: 0.035 }
      ]
    },
    3: {
      enemies: [
        { kind: "eel", label: "ABYSSAL EEL", x: 0.18, y: 0.43, speed: 38, detection: 148, patrolX: 0.11, patrolY: 0.035, radius: 14, hostile: true }
      ],
      hazards: [
        { kind: "electrical", label: "LIVE CABLE ARC", x: 0.22, y: 0.69, period: 11, warning: 2.8, duration: 1.6 }
      ]
    },
    4: {
      enemies: [
        { kind: "drone", label: "SENTRY DRONE", x: 0.18, y: 0.3, speed: 34, detection: 138, patrolX: 0.1, patrolY: 0.045, radius: 15, hostile: true },
        { kind: "eel", label: "VENT EEL", x: 0.82, y: 0.47, speed: 39, detection: 150, patrolX: 0.1, patrolY: 0.035, radius: 13, hostile: true }
      ],
      hazards: [
        { kind: "barrier", label: "ROTOR GATE", x: 0.74, y: 0.59, period: 9, warning: 2.4, duration: 1.6, travel: 0.03 },
        { kind: "electrical", label: "BUS ARC", x: 0.26, y: 0.69, period: 12, warning: 2.8, duration: 1.7 }
      ]
    },
    5: {
      enemies: [
        { kind: "eel", label: "ABYSSAL HUNTER", x: 0.16, y: 0.34, speed: 42, detection: 176, patrolX: 0.1, patrolY: 0.04, radius: 14, hostile: true },
        { kind: "drone", label: "WARDEN DRONE", x: 0.82, y: 0.3, speed: 37, detection: 164, patrolX: 0.09, patrolY: 0.045, radius: 16, hostile: true },
        { kind: "ray", label: "DEEP RAY", x: 0.53, y: 0.7, speed: 27, detection: 136, patrolX: 0.14, patrolY: 0.035, radius: 17, hostile: true }
      ],
      hazards: [
        { kind: "barrier", label: "MASTER GATE", x: 0.72, y: 0.52, period: 9, warning: 2.6, duration: 1.7, travel: 0.035 },
        { kind: "electrical", label: "MASTER BUS ARC", x: 0.23, y: 0.68, period: 12, warning: 3, duration: 1.8 },
        { kind: "vent", label: "PRESSURE VENT", x: 0.82, y: 0.42, period: 10, warning: 2.8, duration: 1.5 }
      ]
    }
  };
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

  function areActiveStationContactsAligned() {
    if (!isRelayLevel()) return areBrushContactsAligned();
    const levelFiveGoals = [[0, 2], [1, 3], [3, 1]];
    const goal = state.level.number === 5
      ? levelFiveGoals[state.levelTwo.activeStation]
      : state.levelTwo.activeStation === 0 ? [0, 2] : [1, 3];
    return state.brushes[0].position === goal[0] &&
      state.brushes[1].position === goal[1];
  }

  function createBrushContacts(positions) {
    return positions.map((position, index) => ({
      position,
      angle: brushPositions[position].angle,
      targetAngle: brushPositions[position].angle,
      connected: index !== 0,
      moving: false,
      pulse: 0
    }));
  }

  function copyElectricalState(electrical) {
    return { ...electrical, nodes: electrical.nodes.slice() };
  }

  function initializeLevelTwoState() {
    const firstElectrical = copyElectricalState(state.electrical);
    firstElectrical.flowing = false;
    firstElectrical.circuitConnected = false;
    firstElectrical.contactsConnected = false;
    firstElectrical.incorrectConnection = true;
    firstElectrical.activeNodeCount = 0;
    firstElectrical.inactiveNodeCount = firstElectrical.nodes.length;
    firstElectrical.nodes.fill(false);
    const stations = [
      {
        brushes: createBrushContacts([1, 2]),
        connected: false,
        energized: false,
        electrical: firstElectrical,
        x: 0,
        y: 0
      },
      {
        brushes: createBrushContacts([2, 0]),
        connected: false,
        energized: false,
        electrical: copyElectricalState(firstElectrical),
        x: 0,
        y: 0
      }
    ];
    if (state.level.number === 5) {
      stations.push({
        brushes: createBrushContacts([1, 2]),
        connected: false,
        energized: false,
        electrical: copyElectricalState(firstElectrical),
        x: 0,
        y: 0
      });
    }
    state.levelTwo = {
      stage: 0,
      activeStation: 0,
      stations,
      elapsed: 0,
      objectiveHold: 0,
      objectiveDuration: 8,
      depletionTimer: 0,
      powerManaged: false,
      reachedWarningDepth: false,
      returnedToSafeDepth: false,
      visitedStationTwo: false,
      tutorialTimer: 0
    };
    state.brushes = state.levelTwo.stations[0].brushes;
    updateBrushPoint(0);
    updateBrushPoint(1);
    layoutLevelTwoStations();
  }

  function layoutLevelTwoStations() {
    const eastStation = state.levelTwo.stations[1];
    if (eastStation) {
      const offset = Math.min(340 * state.machine.scale, state.width * 0.34);
      eastStation.x = state.machine.x + offset;
      eastStation.y = state.machine.y - 18 * state.machine.scale;
      state.levelFour.rotorTwo.x = eastStation.x + 82 * state.machine.scale;
      state.levelFour.rotorTwo.y = eastStation.y - 108 * state.machine.scale;
    }
    const deepStation = state.levelTwo.stations[2];
    if (deepStation) {
      const offset = Math.min(340 * state.machine.scale, state.width * 0.34);
      deepStation.x = state.machine.x - offset;
      deepStation.y = state.machine.y + 92 * state.machine.scale;
      state.levelFive.rotorThree.x = deepStation.x - 82 * state.machine.scale;
      state.levelFive.rotorThree.y = deepStation.y - 108 * state.machine.scale;
    }
  }

  function getStationTarget(index) {
    return index === 0 ? "commutator" : index === 1 ? "stationTwo" : "stationThree";
  }

  function activateStation(index) {
    if (!isRelayLevel() || index < 0 || index >= state.levelTwo.stations.length) return;
    if (state.level.number === 3 && index === 1 && state.levelThree.stage < 5) {
      notify("STATION 02 LOCKED · RESTORE STATION 01 FIRST");
      return;
    }
    if (state.level.number === 4 && index === 1 && state.levelFour.stage < 4) {
      notify("STATION 02 LOCKED · START ROTOR 01 FIRST");
      return;
    }
    if (state.level.number === 5 && index === 1 && state.levelFive.stage < 5) {
      notify("STATION 02 LOCKED · CLEAR THE PRESSURE RIDGE FIRST");
      return;
    }
    if (state.level.number === 5 && index === 2 && state.levelFive.stage < 8) {
      notify("STATION 03 LOCKED · RESTORE THE EAST RELAY FIRST");
      return;
    }
    if (state.levelTwo.activeStation === index) return;
    if (!isPlayerNear(getStationTarget(index))) {
      notify(`MOVE CLOSER TO STATION 0${index + 1}`);
      return;
    }
    if (isAnyBrushMoving()) {
      notify("WAIT FOR BRUSH CONTACTS TO SETTLE");
      return;
    }
    if (state.level.number >= 4) {
      const previousStation = state.levelTwo.stations[state.levelTwo.activeStation];
      previousStation.electrical = copyElectricalState(state.electrical);
      previousStation.connected = state.electrical.circuitConnected;
      previousStation.energized = state.electrical.flowing;
    } else {
      state.current = false;
      syncElectricalSystem(0, false);
      state.levelTwo.stations[state.levelTwo.activeStation].electrical =
        copyElectricalState(state.electrical);
    }
    state.levelTwo.activeStation = index;
    state.levelTwo.visitedStationTwo = state.levelTwo.visitedStationTwo || index === 1;
    if (state.level.number === 5) {
      state.levelFive.visitedStations[index] = true;
    }
    state.brushes = state.levelTwo.stations[index].brushes;
    if (state.level.number >= 4) {
      state.electrical = copyElectricalState(state.levelTwo.stations[index].electrical);
      state.current = state.electrical.flowing;
    }
    state.selectedBrush = null;
    state.selectedRotorComponent = null;
    state.selectedTarget = getStationTarget(index);
    updateBrushPoint(0);
    updateBrushPoint(1);
    syncElectricalSystem(0, false);
    updateHud();
    notify(`BRUSH CONTROL TRANSFERRED · STATION 0${index + 1}`);
  }

  function isNearActiveStation() {
    return isRelayLevel()
      ? isPlayerNear(getStationTarget(state.levelTwo.activeStation))
      : isPlayerNear("commutator");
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
    const incorrectConnection = !areActiveStationContactsAligned();
    const circuitConnected = contactsConnected && !incorrectConnection;
    const batteryOneAvailable = isBatteryAvailable(0);
    const batteryTwoAvailable = isBatteryAvailable(1);
    const supplyAvailable = isRelayLevel()
      ? batteryOneAvailable || batteryTwoAvailable
      : batteryOneAvailable && batteryTwoAvailable;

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
    if (isRelayLevel()) {
      const station = state.levelTwo.stations[state.levelTwo.activeStation];
      station.connected = circuitConnected;
      station.energized = flowing;
      station.electrical = copyElectricalState(electrical);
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
    const station = state.levelTwo.stations[1];
    if (isRelayLevel() && station) {
      obstacles.push({
        target: "stationTwo",
        x: station.x - 26 * scale,
        y: station.y - 27 * scale,
        width: 52 * scale,
        height: 54 * scale
      });
    }
    const deepStation = state.levelTwo.stations[2];
    if (state.level.number === 5 && deepStation) {
      obstacles.push({
        target: "stationThree",
        x: deepStation.x - 26 * scale,
        y: deepStation.y - 27 * scale,
        width: 52 * scale,
        height: 54 * scale
      });
      const rotor = state.levelFive.rotorThree;
      obstacles.push({
        target: "rotorThree",
        x: rotor.x - 50 * scale,
        y: rotor.y - 50 * scale,
        width: 100 * scale,
        height: 100 * scale
      });
    }
    if (state.level.number === 4 || state.level.number === 5) {
      const rotor = state.levelFour.rotorTwo;
      obstacles.push({
        target: "rotorTwo",
        x: rotor.x - 50 * scale,
        y: rotor.y - 50 * scale,
        width: 100 * scale,
        height: 100 * scale
      });
    }
  }

  function configureThreatSystem(resetTimers = false) {
    if (resetTimers) {
      state.threats.elapsed = 0;
      state.threats.protectionTimer = 0;
      state.threats.impactFlash = 0;
      state.threats.notificationCooldown = 0;
      state.threats.hudTimer = 0;
    }
    const layout = threatLayouts[state.level.number] || threatLayouts[1];
    const areaSpan = Math.max(1, state.depth.areaBottom - state.depth.areaTop);
    const crushingBoundary = state.depth.areaTop + areaSpan * crushingDepthLimit;
    const enemies = state.threats.enemies;
    const hazards = state.threats.hazards;

    for (let index = 0; index < enemies.length; index += 1) {
      const enemy = enemies[index];
      const definition = layout.enemies[index];
      const wasEnabled = enemy.enabled;
      const previousKind = enemy.kind;
      enemy.enabled = Boolean(definition);
      if (!definition) {
        enemy.alerted = false;
        enemy.returning = false;
        continue;
      }

      enemy.kind = definition.kind;
      enemy.label = definition.label;
      enemy.hostile = definition.hostile;
      enemy.speed = definition.speed;
      enemy.detectionRange = definition.detection;
      enemy.radius = definition.radius;
      enemy.homeX = Math.max(
        state.bounds.left + enemy.radius,
        Math.min(state.bounds.right - enemy.radius, state.width * definition.x)
      );
      enemy.homeY = Math.max(
        state.depth.areaTop + enemy.radius,
        Math.min(crushingBoundary - enemy.radius - 6, state.depth.areaTop + areaSpan * definition.y)
      );
      enemy.patrolX = Math.min(state.width * definition.patrolX, 190);
      enemy.patrolY = Math.min(areaSpan * definition.patrolY, 38);
      if (resetTimers || !wasEnabled || previousKind !== enemy.kind) {
        enemy.x = enemy.homeX;
        enemy.y = enemy.homeY;
        enemy.vx = 0;
        enemy.vy = 0;
        enemy.phase = index * 2.4;
        enemy.alerted = false;
        enemy.returning = false;
      } else {
        enemy.x = Math.max(state.bounds.left + enemy.radius,
          Math.min(state.bounds.right - enemy.radius, enemy.x));
        enemy.y = Math.max(state.depth.areaTop + enemy.radius,
          Math.min(crushingBoundary - enemy.radius - 6, enemy.y));
      }
    }

    for (let index = 0; index < hazards.length; index += 1) {
      const hazard = hazards[index];
      const definition = layout.hazards[index];
      const wasEnabled = hazard.enabled;
      const previousKind = hazard.kind;
      hazard.enabled = Boolean(definition);
      if (!definition) {
        hazard.warning = false;
        hazard.activeRemaining = 0;
        continue;
      }

      hazard.kind = definition.kind;
      hazard.label = definition.label;
      hazard.target = definition.kind === "barrier" ? "hazardBarrier"
        : definition.kind === "vent" ? "pressureVent" : "electricalHazard";
      hazard.baseX = Math.max(state.bounds.left + 40,
        Math.min(state.bounds.right - 40, state.width * definition.x));
      hazard.baseY = Math.max(state.depth.areaTop + 28,
        Math.min(crushingBoundary - 18, state.depth.areaTop + areaSpan * definition.y));
      hazard.width = 76 * state.machine.scale;
      hazard.height = 14 * state.machine.scale;
      hazard.radius = 38 * state.machine.scale;
      hazard.travelX = Math.min(
        (definition.travel || 0) * state.width,
        Math.max(0, hazard.baseX - state.bounds.left - hazard.width / 2),
        Math.max(0, state.bounds.right - hazard.baseX - hazard.width / 2)
      );
      hazard.period = definition.period;
      hazard.warningLead = definition.warning;
      hazard.activeDuration = definition.duration;
      if (resetTimers || !wasEnabled || previousKind !== hazard.kind) {
        hazard.cycleTimer = Math.max(1, hazard.period - hazard.warningLead);
        hazard.activeRemaining = 0;
        hazard.hitDuringActivation = false;
        hazard.warning = false;
        hazard.phase = index * 1.7;
      }
      hazard.x = hazard.baseX;
      hazard.y = hazard.baseY;
    }
  }

  function findSolidCollisionAt(x, y) {
    const bounds = playerCollisionBounds;
    bounds.x = x - playerHalfWidth;
    bounds.y = y - playerHalfHeight;
    for (const obstacle of state.collision.obstacles) {
      if (rectanglesOverlap(bounds, obstacle)) return obstacle;
    }
    for (const hazard of state.threats.hazards) {
      if (hazard.enabled && hazard.kind === "barrier" && hazard.activeRemaining > 0) {
        const hazardBounds = threatCollisionBounds;
        hazardBounds.x = hazard.x - hazard.width / 2;
        hazardBounds.y = hazard.y - hazard.height / 2;
        hazardBounds.width = hazard.width;
        hazardBounds.height = hazard.height;
        if (rectanglesOverlap(bounds, hazardBounds)) return hazard;
      }
    }
    return null;
  }

  function updateThreatHud() {
    let nearestEnemy = null;
    let nearestDistance = Infinity;
    let detectedEnemy = null;
    let detectedDistance = Infinity;
    let coveredEnemy = null;
    let coveredDistance = Infinity;
    for (const enemy of state.threats.enemies) {
      if (!enemy.enabled) continue;
      const dx = state.player.x - enemy.x;
      const dy = state.player.y - enemy.y;
      const distance = dx * dx + dy * dy;
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestEnemy = enemy;
      }
      if (enemy.alerted && distance < detectedDistance) {
        detectedEnemy = enemy;
        detectedDistance = distance;
      } else if (enemy.hostile && distance <= enemy.detectionRange * enemy.detectionRange &&
        distance < coveredDistance &&
        !hasThreatLineOfSight(enemy.x, enemy.y, state.player.x, state.player.y)) {
        coveredEnemy = enemy;
        coveredDistance = distance;
      }
    }

    const enemyLabel = detectedEnemy ? "ENEMY DETECTED"
      : coveredEnemy ? "COVER BREAKS PURSUIT"
      : nearestEnemy && nearestDistance < 220 * 220 ? "WILDLIFE IN RANGE"
        : "NO ENEMY SIGNAL";
    const enemyDetails = detectedEnemy
      ? `${detectedEnemy.label} · ALERT`
      : coveredEnemy ? `${coveredEnemy.label} · LINE BLOCKED`
      : nearestEnemy && nearestDistance < 220 * 220
        ? `${nearestEnemy.label} · ${nearestEnemy.hostile ? "PATROL" : "PASSIVE"}`
        : "PATROL AREA CLEAR";
    ui.enemyStatus.textContent = enemyLabel;
    ui.enemyDetails.textContent = enemyDetails;
    ui.enemyStatus.className = detectedEnemy ? "danger" : coveredEnemy ? "safe" : nearestEnemy &&
      nearestDistance < 220 * 220 ? "warning" : "safe";

    let hazardText = "SAFE AREA";
    let hazardSeverity = "safe";
    for (const hazard of state.threats.hazards) {
      if (!hazard.enabled) continue;
      if (hazard.activeRemaining > 0) {
        hazardText = hazard.kind === "electrical" ? "ELECTRICAL DANGER"
          : hazard.kind === "vent" ? "PRESSURE BURST ACTIVE"
            : "MOVING BARRIER ACTIVE";
        hazardSeverity = "danger";
        break;
      }
      if (hazard.warning) {
        hazardText = hazard.kind === "electrical" ? "ELECTRICAL DANGER · APPROACHING"
          : hazard.kind === "vent" ? "PRESSURE WARNING"
            : "HAZARD APPROACHING";
        hazardSeverity = "warning";
      }
    }
    if (hazardSeverity === "safe") {
      if ((state.level.number === 3 && state.levelThree.hazardWarning) ||
        (state.level.number === 4 && state.levelFour.hazardWarning) ||
        (state.level.number === 5 && state.levelFive.hazardWarning)) {
        hazardText = "PRESSURE WARNING";
        hazardSeverity = "warning";
      } else if ((state.level.number === 3 && state.levelThree.hazardPulse > 0) ||
        (state.level.number === 4 && state.levelFour.hazardPulse > 0) ||
        (state.level.number === 5 && state.levelFive.hazardPulse > 0)) {
        hazardText = "PRESSURE BURST ACTIVE";
        hazardSeverity = "danger";
      }
    }
    ui.hazardStatus.textContent = hazardText;
    ui.hazardStatus.className = hazardSeverity;
    ui.threatIndicator.classList.toggle("danger", hazardSeverity === "danger" || Boolean(detectedEnemy));
    ui.threatIndicator.classList.toggle("warning", hazardSeverity === "warning" ||
      (!detectedEnemy && Boolean(nearestEnemy && nearestDistance < 220 * 220)));
    ui.protectionStatus.textContent = state.threats.protectionTimer > 0
      ? `PROTECTED · ${state.threats.protectionTimer.toFixed(1)} S` : "SAFE";
    ui.protectionStatus.className = state.threats.protectionTimer > 0 ? "warning" : "safe";
  }

  function registerThreatImpact(sourceTarget, sourceLabel, electrical) {
    const threats = state.threats;
    if (state.phase !== "playing") return;
    for (const hazard of threats.hazards) {
      if (hazard.enabled && hazard.target === sourceTarget) {
        hazard.hitDuringActivation = true;
        break;
      }
    }
    if (threats.protectionTimer > 0) return;
    let batteryLost = false;
    let batteryIndex = getBatteryPercent(0) >= getBatteryPercent(1) ? 0 : 1;
    if (!isBatteryAvailable(batteryIndex) && isBatteryAvailable(1 - batteryIndex)) {
      batteryIndex = 1 - batteryIndex;
    }
    if (state.batteryEnergy[batteryIndex] > 0) {
      const energyLoss = Math.min(
        state.batteryEnergy[batteryIndex],
        state.batteryCapacity[batteryIndex] * 0.035
      );
      state.batteryEnergy[batteryIndex] = Math.max(0, state.batteryEnergy[batteryIndex] - energyLoss);
      state.batteryStats.energySpent += energyLoss;
      batteryLost = energyLoss > 0;
      if (state.batteryEnergy[batteryIndex] <= 0) state.batteries[batteryIndex] = false;
    }
    threats.protectionTimer = 2.2;
    threats.impactFlash = 0.35;
    state.collision.feedbackTarget = sourceTarget;
    state.collision.feedbackTimer = 0.55;

    if (electrical && state.current) {
      state.current = false;
      syncElectricalSystem(0);
      notify(`ELECTRICAL DANGER · CURRENT TRIPPED · RE-ENGAGE AT ${isRelayLevel() ? "ACTIVE RELAY" : "COMMUTATOR"}`);
    } else {
      notify(`${sourceLabel} IMPACT · ${batteryLost ? "BATTERY −3.5%" : "RESERVE EMPTY"} · SAFETY SHIELD 2.2 S`);
    }
    updateBatteryWarnings();
    updateHud();
  }

  function threatEnemyBlocked(enemy, x, y) {
    const bounds = threatCollisionBounds;
    bounds.x = x - enemy.radius;
    bounds.y = y - enemy.radius;
    bounds.width = enemy.radius * 2;
    bounds.height = enemy.radius * 2;
    for (const obstacle of state.collision.obstacles) {
      if (rectanglesOverlap(bounds, obstacle)) return true;
    }
    for (const hazard of state.threats.hazards) {
      if (hazard.enabled && hazard.kind === "barrier" && hazard.activeRemaining > 0) {
        const hazardBounds = threatCollisionBounds;
        hazardBounds.x = hazard.x - hazard.width / 2;
        hazardBounds.y = hazard.y - hazard.height / 2;
        hazardBounds.width = hazard.width;
        hazardBounds.height = hazard.height;
        if (rectanglesOverlap(bounds, hazardBounds)) return true;
      }
    }
    return false;
  }

  function hasThreatLineOfSight(startX, startY, endX, endY) {
    const deltaX = endX - startX;
    const deltaY = endY - startY;
    for (const obstacle of state.collision.obstacles) {
      let nearX = -Infinity;
      let farX = Infinity;
      let nearY = -Infinity;
      let farY = Infinity;
      if (Math.abs(deltaX) < 0.0001) {
        if (startX < obstacle.x || startX > obstacle.x + obstacle.width) continue;
      } else {
        nearX = (obstacle.x - startX) / deltaX;
        farX = (obstacle.x + obstacle.width - startX) / deltaX;
        if (nearX > farX) {
          const swap = nearX;
          nearX = farX;
          farX = swap;
        }
      }
      if (Math.abs(deltaY) < 0.0001) {
        if (startY < obstacle.y || startY > obstacle.y + obstacle.height) continue;
      } else {
        nearY = (obstacle.y - startY) / deltaY;
        farY = (obstacle.y + obstacle.height - startY) / deltaY;
        if (nearY > farY) {
          const swap = nearY;
          nearY = farY;
          farY = swap;
        }
      }
      const entry = Math.max(nearX, nearY);
      const exit = Math.min(farX, farY);
      if (entry > 0 && entry < 1 && exit > entry && exit > 0 && entry < 1) return false;
    }
    return true;
  }

  function updateThreatSystem(delta) {
    if (state.phase !== "playing") return;
    const threats = state.threats;
    threats.elapsed += delta;
    threats.protectionTimer = Math.max(0, threats.protectionTimer - delta);
    threats.impactFlash = Math.max(0, threats.impactFlash - delta);
    threats.notificationCooldown = Math.max(0, threats.notificationCooldown - delta);
    const areaSpan = Math.max(1, state.depth.areaBottom - state.depth.areaTop);

    for (const hazard of threats.hazards) {
      if (!hazard.enabled) continue;
      if (hazard.kind === "barrier") {
        hazard.x = hazard.baseX + Math.sin(threats.elapsed * 0.8 + hazard.phase) * hazard.travelX;
      }
      hazard.y = hazard.baseY;
      if (hazard.activeRemaining > 0) {
        hazard.activeRemaining = Math.max(0, hazard.activeRemaining - delta);
        if (hazard.activeRemaining === 0 && !hazard.hitDuringActivation) {
          recordHazardAvoidance();
        }
      } else {
        hazard.cycleTimer -= delta;
        if (hazard.cycleTimer <= hazard.warningLead && !hazard.warning) {
          hazard.warning = true;
          if (threats.notificationCooldown <= 0) {
            notify(hazard.kind === "electrical" ? "ELECTRICAL DANGER · MOVE CLEAR OF THE ARC"
              : hazard.kind === "vent" ? "PRESSURE WARNING · VENT BURST APPROACHING"
                : "HAZARD APPROACHING · MOVING BARRIER");
            threats.notificationCooldown = 2.2;
          }
        }
        if (hazard.cycleTimer <= 0) {
          hazard.activeRemaining = hazard.activeDuration;
          hazard.hitDuringActivation = false;
          hazard.cycleTimer = hazard.period;
          hazard.warning = false;
        }
      }

      if (hazard.activeRemaining > 0 && hazard.kind !== "barrier" &&
        threats.protectionTimer <= 0 &&
        circlesOverlap(state.player.x, state.player.y, 9, hazard.x, hazard.y, hazard.radius)) {
        registerThreatImpact(hazard.target, hazard.label, hazard.kind === "electrical");
      }
    }

    for (const enemy of threats.enemies) {
      if (!enemy.enabled) continue;
      const dx = state.player.x - enemy.x;
      const dy = state.player.y - enemy.y;
      const distanceSquared = dx * dx + dy * dy;
      const detectionRange = enemy.detectionRange * (enemy.alerted ? 1.18 : 1);
      const wasAlerted = enemy.alerted;
      enemy.alerted = enemy.hostile && distanceSquared <= detectionRange * detectionRange &&
        hasThreatLineOfSight(enemy.x, enemy.y, state.player.x, state.player.y);
      const homeDx = enemy.homeX - enemy.x;
      const homeDy = enemy.homeY - enemy.y;
      enemy.returning = !enemy.alerted &&
        homeDx * homeDx + homeDy * homeDy > Math.max(42, enemy.patrolX * 0.45) ** 2;
      if (!wasAlerted && enemy.alerted && threats.notificationCooldown <= 0) {
        notify("ENEMY DETECTED · PATROL CREATURE TRACKING");
        threats.notificationCooldown = 2.2;
      }

      let targetX;
      let targetY;
      if (enemy.alerted) {
        targetX = state.player.x;
        targetY = state.player.y;
      } else if (enemy.returning) {
        targetX = enemy.homeX;
        targetY = enemy.homeY;
      } else {
        targetX = enemy.homeX + Math.sin(threats.elapsed * 0.55 + enemy.phase) * enemy.patrolX;
        targetY = enemy.homeY + Math.sin(threats.elapsed * 0.9 + enemy.phase) * enemy.patrolY;
      }
      const goalX = targetX - enemy.x;
      const goalY = targetY - enemy.y;
      const goalLength = Math.hypot(goalX, goalY);
      const desiredVx = goalLength > 1 ? goalX / goalLength * enemy.speed : 0;
      const desiredVy = goalLength > 1 ? goalY / goalLength * enemy.speed : 0;
      const response = Math.min(1, delta * 2.8);
      enemy.vx += (desiredVx - enemy.vx) * response;
      enemy.vy += (desiredVy - enemy.vy) * response;

      const minX = state.bounds.left + enemy.radius;
      const maxX = state.bounds.right - enemy.radius;
      const maxY = Math.min(state.bounds.bottom - enemy.radius,
        state.depth.areaTop + areaSpan * crushingDepthLimit - enemy.radius - 6);
      const nextX = Math.max(minX, Math.min(maxX, enemy.x + enemy.vx * delta));
      const nextY = Math.max(state.depth.areaTop + enemy.radius,
        Math.min(maxY, enemy.y + enemy.vy * delta));
      if (threatEnemyBlocked(enemy, nextX, nextY)) {
        enemy.vx = -enemy.vx * 0.65;
        enemy.vy = Math.sign(enemy.homeY - enemy.y) * enemy.speed * 0.45;
        const detourX = Math.max(minX, Math.min(maxX, enemy.x + enemy.vx * delta));
        const detourY = Math.max(state.depth.areaTop + enemy.radius,
          Math.min(maxY, enemy.y + enemy.vy * delta));
        if (!threatEnemyBlocked(enemy, detourX, detourY)) {
          enemy.x = detourX;
          enemy.y = detourY;
        } else {
          enemy.vx = 0;
          enemy.vy = 0;
          enemy.returning = true;
        }
      } else {
        enemy.x = nextX;
        enemy.y = nextY;
      }

      if (enemy.hostile && threats.protectionTimer <= 0 &&
        circlesOverlap(state.player.x, state.player.y, 10, enemy.x, enemy.y, enemy.radius)) {
        registerThreatImpact("enemy", enemy.label, false);
      }
    }

    threats.hudTimer += delta;
    if (threats.hudTimer >= 0.1) {
      threats.hudTimer %= 0.1;
      updateThreatHud();
    }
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
        state.player.dashTimer = 0;
        break;
      }
      const collision = findSolidCollisionAt(
        axis === "x" ? candidate : player.x,
        axis === "y" ? candidate : player.y
      );
      if (collision) {
        player[velocityKey] = 0;
        player.dashTimer = 0;
        state.collision.feedbackTarget = collision.target;
        state.collision.feedbackTimer = 0.32;
        if (collision.kind === "barrier") {
          registerThreatImpact(collision.target, collision.label, false);
        }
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
      if (!obstacle) {
        for (const hazard of state.threats.hazards) {
          if (hazard.target === collision.feedbackTarget) {
            obstacle = hazard;
            break;
          }
        }
      }
      context.save();
      context.globalAlpha = Math.min(1, collision.feedbackTimer * 4);
      context.strokeStyle = "#eb756f";
      context.lineWidth = 2;
      context.shadowBlur = 10;
      context.shadowColor = "#eb756f";
      if (obstacle) {
          const isThreatBarrier = obstacle.kind === "barrier";
          context.strokeRect(
            isThreatBarrier ? obstacle.x - obstacle.width / 2 : obstacle.x,
            isThreatBarrier ? obstacle.y - obstacle.height / 2 : obstacle.y,
            obstacle.width,
            obstacle.height
          );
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
      } else if (collision.feedbackTarget === "enemy") {
        for (const enemy of state.threats.enemies) {
          if (!enemy.enabled || !enemy.hostile) continue;
          context.beginPath();
          context.arc(enemy.x, enemy.y, enemy.radius + 5, 0, Math.PI * 2);
          context.stroke();
        }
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
    layoutLevelTwoStations();
    rebuildCollisionWorld();
    configureThreatSystem();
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
    gradient.addColorStop(
      0,
      state.level.number === 5 ? "#090d15"
        : state.level.number === 4 ? "#151a1e"
        : state.level.number === 3 ? "#101421"
          : state.level.number === 2 ? "#111326" : "#071827"
    );
    gradient.addColorStop(
      0.43,
      state.level.number === 5 ? "#1d1b2b"
        : state.level.number === 4 ? "#24303a"
        : state.level.number === 3 ? "#1a2030"
          : state.level.number === 2 ? "#172238" : "#082333"
    );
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
    if (state.level.number === 2) drawLevelTwoInfrastructure(time);
    else if (state.level.number === 3) drawLevelThreeInfrastructure(time);
    else if (state.level.number === 4) drawLevelFourInfrastructure(time);
    else if (state.level.number === 5) drawLevelFiveInfrastructure(time);
    else drawIntroInfrastructure();
  }

  function drawAmbientEffects(time) {
    if (!saveData.settings.visualEffects) return;
    const { width, height } = state;
    const reduced = saveData.settings.reducedVisualEffects;
    context.save();
    context.globalAlpha = reduced ? 0.055 : 0.11;
    for (let index = 0; index < 3; index += 1) {
      const drift = ((time * (7 + index * 2) + index * width * 0.39) % (width + 180)) - 90;
      const beam = context.createLinearGradient(drift, 0, drift + 70, height * 0.82);
      beam.addColorStop(0, "#75f4ef00");
      beam.addColorStop(0.5, index === 1 ? "#6ecad21a" : "#7ce9e51a");
      beam.addColorStop(1, "#62dbe900");
      context.fillStyle = beam;
      context.beginPath();
      context.moveTo(drift - 22, 0);
      context.lineTo(drift + 22, 0);
      context.lineTo(drift + 138, height * 0.82);
      context.lineTo(drift + 58, height * 0.82);
      context.closePath();
      context.fill();
    }
    const causticAlpha = reduced ? 0.022 : 0.045;
    context.globalAlpha = causticAlpha;
    context.fillStyle = "#9cece4";
    for (let index = 0; index < 5; index += 1) {
      const x = ((time * 22 + index * width * 0.27) % (width + 80)) - 40;
      const y = state.bounds.top + 10 + index * 13 + Math.sin(time + index) * 2;
      context.fillRect(x, y, 34 + index * 3, 1);
    }
    context.restore();
  }

  function drawMechanicalEnergyEffect(time) {
    if (!saveData.settings.visualEffects || !state.electrical.flowing) return;
    const intensity = Math.min(0.18, 0.035 + state.rotorRpm / 950);
    const pulse = saveData.settings.reducedVisualEffects
      ? intensity * 0.55
      : intensity * (0.82 + Math.sin(time * 3.2) * 0.18);
    const radius = 52 * state.machine.scale + Math.min(30, state.rotorRpm * 0.08);
    const glow = context.createRadialGradient(
      state.machine.x, state.machine.y, radius * 0.12,
      state.machine.x, state.machine.y, radius
    );
    glow.addColorStop(0, "#62e5e200");
    glow.addColorStop(0.62, "#62e5e200");
    glow.addColorStop(1, "#62e5e2");
    context.save();
    context.globalAlpha = pulse;
    context.fillStyle = glow;
    context.beginPath();
    context.arc(state.machine.x, state.machine.y, radius, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  function drawPressureEffects(time) {
    if (!saveData.settings.visualEffects) return;
    const zone = state.depth.zone;
    const levelPulse = state.level.number === 3 ? state.levelThree.hazardPulse
      : state.level.number === 4 ? state.levelFour.hazardPulse
        : state.level.number === 5 ? state.levelFive.hazardPulse : 0;
    if (zone === 0 && levelPulse <= 0) return;
    const reduced = saveData.settings.reducedVisualEffects;
    const zoneIntensity = zone >= 2 ? 0.09 : zone === 1 ? 0.045 : 0;
    const pulseIntensity = Math.min(0.1, levelPulse * (reduced ? 0.018 : 0.035));
    const flicker = reduced ? 1 : 0.82 + Math.sin(time * 5) * 0.18;
    const alpha = Math.min(0.16, (zoneIntensity + pulseIntensity) * flicker);
    const color = zone >= 2 || levelPulse > 1.2 ? "#e76d64" : "#e5aa6e";
    const gradient = context.createRadialGradient(
      state.width / 2, state.height / 2, Math.min(state.width, state.height) * 0.18,
      state.width / 2, state.height / 2, Math.max(state.width, state.height) * 0.72
    );
    gradient.addColorStop(0, "#00000000");
    gradient.addColorStop(0.62, `${color}00`);
    gradient.addColorStop(1, color);
    context.save();
    context.globalAlpha = alpha;
    context.fillStyle = gradient;
    context.fillRect(0, 0, state.width, state.height);
    if (!reduced && zone >= 2) {
      context.globalAlpha = alpha * 0.22;
      context.strokeStyle = "#f4a18c";
      context.lineWidth = 1;
      for (let index = 0; index < 4; index += 1) {
        const y = state.bounds.top + 22 + index * 18 +
          Math.sin(time * 3 + index) * 2;
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(state.width, y + Math.sin(time * 2 + index) * 2);
        context.stroke();
      }
    }
    context.restore();
  }

  function drawLevelThreeInfrastructure(time) {
    drawLevelTwoInfrastructure(time);
    const { width, height, bounds } = state;
    const pulse = 0.3 + (Math.sin(time * 1.7) + 1) * 0.12;
    context.save();
    context.globalAlpha = 0.82;
    context.fillStyle = "#07111b";
    context.strokeStyle = "#53616c";
    context.lineWidth = 2;
    for (let side = 0; side < 2; side += 1) {
      const x = side === 0 ? width * 0.07 : width * 0.87;
      const y = bounds.top + 10 + side * 16;
      context.beginPath();
      context.moveTo(x, y + 74);
      context.lineTo(x + 24, y + 28);
      context.lineTo(x + 66, y + 15);
      context.lineTo(x + 92, y + 59);
      context.lineTo(x + 84, y + 104);
      context.lineTo(x + 22, y + 110);
      context.closePath();
      context.fill();
      context.stroke();
      context.fillStyle = "#162632";
      context.fillRect(x + 29, y + 47, 42, 34);
      context.strokeStyle = "#647782";
      context.strokeRect(x + 29, y + 47, 42, 34);
      context.fillStyle = "#e2756d";
      context.globalAlpha = pulse;
      context.beginPath();
      context.arc(x + 50, y + 42, 3, 0, Math.PI * 2);
      context.fill();
      context.globalAlpha = 0.82;
      context.fillStyle = "#07111b";
      context.strokeStyle = "#53616c";
    }

    context.strokeStyle = "#354653";
    context.lineWidth = 9;
    context.beginPath();
    context.moveTo(width * 0.08, bounds.bottom - 42);
    context.lineTo(width * 0.08, bounds.top + 126);
    context.lineTo(width * 0.23, bounds.top + 126);
    context.moveTo(width * 0.76, bounds.top + 118);
    context.lineTo(width * 0.91, bounds.top + 118);
    context.lineTo(width * 0.91, bounds.bottom - 34);
    context.stroke();
    context.strokeStyle = "#87a2a4";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(width * 0.08, bounds.bottom - 42);
    context.lineTo(width * 0.08, bounds.top + 126);
    context.lineTo(width * 0.23, bounds.top + 126);
    context.moveTo(width * 0.76, bounds.top + 118);
    context.lineTo(width * 0.91, bounds.top + 118);
    context.lineTo(width * 0.91, bounds.bottom - 34);
    context.stroke();

    const chamberX = width * 0.78;
    const chamberY = bounds.bottom - 116;
    context.fillStyle = "#0a1922";
    context.strokeStyle = "#536a73";
    context.lineWidth = 2;
    context.beginPath();
    context.roundRect(chamberX - 37, chamberY - 43, 74, 86, 7);
    context.fill();
    context.stroke();
    context.strokeStyle = "#788b91";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(chamberX - 27, chamberY);
    context.lineTo(chamberX + 27, chamberY);
    context.stroke();
    context.fillStyle = "#e2756d";
    context.globalAlpha = pulse;
    context.beginPath();
    context.arc(chamberX, chamberY - 30, 3, 0, Math.PI * 2);
    context.fill();
    context.restore();

    const bayX = state.bounds.left + 38;
    const bayY = state.bounds.top + 26;
    context.save();
    context.strokeStyle = "#62e5e277";
    context.setLineDash([5, 5]);
    context.strokeRect(bayX - 28, bayY - 18, 56, 36);
    context.setLineDash([]);
    context.fillStyle = "#8ff2e8";
    context.font = "7px monospace";
    context.textAlign = "center";
    context.fillText("SAFE BAY", bayX, bayY - 24);
    context.restore();
  }

  function drawLevelFourInfrastructure(time) {
    drawLevelTwoInfrastructure(time);
    const { width, height, bounds, machine } = state;
    const scale = machine.scale;
    const pulse = 0.3 + (Math.sin(time * 1.4) + 1) * 0.12;
    context.save();
    context.globalAlpha = 0.76;
    context.strokeStyle = "#52677b";
    context.lineWidth = Math.max(4, 10 * scale);
    for (const x of [width * 0.08, width * 0.92]) {
      context.beginPath();
      context.moveTo(x, bounds.top + 10);
      context.lineTo(x, bounds.bottom - 34);
      context.stroke();
      context.strokeStyle = "#98aab1";
      context.lineWidth = Math.max(1, 2 * scale);
      context.beginPath();
      context.moveTo(x, bounds.top + 10);
      context.lineTo(x, bounds.bottom - 34);
      context.stroke();
      context.strokeStyle = "#52677b";
      context.lineWidth = Math.max(4, 10 * scale);
      for (let brace = 0; brace < 3; brace += 1) {
        const y = bounds.top + 95 + brace * 165 * scale;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x + (x < machine.x ? 52 : -52) * scale, y + 34 * scale);
        context.stroke();
      }
    }

    context.strokeStyle = "#40586a";
    context.lineWidth = Math.max(5, 12 * scale);
    context.beginPath();
    context.moveTo(width * 0.08, bounds.top + 88 * scale);
    context.lineTo(machine.x - 156 * scale, bounds.top + 88 * scale);
    context.moveTo(machine.x + 148 * scale, bounds.bottom - 42 * scale);
    context.lineTo(width * 0.93, bounds.bottom - 42 * scale);
    context.stroke();
    context.strokeStyle = "#a9c2c0";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(width * 0.08, bounds.top + 83 * scale);
    context.lineTo(machine.x - 156 * scale, bounds.top + 83 * scale);
    context.moveTo(machine.x + 148 * scale, bounds.bottom - 47 * scale);
    context.lineTo(width * 0.93, bounds.bottom - 47 * scale);
    context.stroke();
    context.restore();

    context.save();
    context.globalAlpha = 0.18;
    drawRotorGear(width * 0.16, bounds.bottom - 93 * scale, 35 * scale, time * 0.12, 14, 22 * scale, false, false);
    drawRotorGear(width * 0.84, bounds.top + 116 * scale, 28 * scale, -time * 0.16, 12, 17 * scale, false, false);
    context.restore();

    const gantryX = state.bounds.right - 34;
    const gantryY = state.bounds.top + 28;
    context.save();
    context.strokeStyle = "#7de8d688";
    context.setLineDash([5, 5]);
    context.strokeRect(gantryX - 29, gantryY - 18, 58, 36);
    context.setLineDash([]);
    context.fillStyle = "#9ff5e8";
    context.font = "7px monospace";
    context.textAlign = "center";
    context.fillText("EXIT GANTRY", gantryX, gantryY - 24);
    if (state.phase === "complete") {
      context.globalAlpha = 0.55 + Math.sin(time * 6) * 0.35;
      context.fillStyle = "#9ff5e8";
      context.beginPath();
      context.arc(gantryX, gantryY, 8 + Math.sin(time * 6) * 3, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawLevelFiveInfrastructure(time) {
    drawLevelTwoInfrastructure(time);
    const { width, bounds, machine } = state;
    const scale = machine.scale;
    const surge = 0.45 + Math.sin(time * 2.4) * 0.18;
    context.save();
    context.globalAlpha = 0.82;
    context.strokeStyle = "#414357";
    context.lineWidth = Math.max(5, 12 * scale);
    for (const x of [width * 0.06, width * 0.94]) {
      context.beginPath();
      context.moveTo(x, bounds.top + 6);
      context.lineTo(x, bounds.bottom - 22);
      context.stroke();
      for (let brace = 0; brace < 4; brace += 1) {
        const y = bounds.top + 76 + brace * 142 * scale;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x + (x < machine.x ? 76 : -76) * scale, y + 44 * scale);
        context.stroke();
      }
    }

    context.strokeStyle = "#4d5367";
    context.lineWidth = Math.max(7, 17 * scale);
    context.beginPath();
    context.moveTo(width * 0.06, bounds.top + 74 * scale);
    context.lineTo(machine.x - 212 * scale, bounds.top + 74 * scale);
    context.moveTo(machine.x + 212 * scale, bounds.top + 74 * scale);
    context.lineTo(width * 0.94, bounds.top + 74 * scale);
    context.moveTo(width * 0.07, bounds.bottom - 32);
    context.lineTo(width * 0.93, bounds.bottom - 32);
    context.stroke();
    context.restore();

    context.save();
    context.globalAlpha = 0.24;
    context.strokeStyle = "#b589a3";
    context.lineWidth = Math.max(2, 4 * scale);
    context.beginPath();
    context.ellipse(machine.x, machine.y, 278 * scale, 236 * scale, 0, 0, Math.PI * 2);
    context.stroke();
    context.setLineDash([12 * scale, 9 * scale]);
    context.lineWidth = Math.max(1, 2 * scale);
    context.beginPath();
    context.ellipse(machine.x, machine.y, 310 * scale, 264 * scale, time * 0.03, 0, Math.PI * 2);
    context.stroke();
    context.setLineDash([]);
    drawRotorGear(width * 0.12, bounds.top + 126 * scale, 46 * scale, time * 0.11, 16, 29 * scale, false, false);
    drawRotorGear(width * 0.88, bounds.bottom - 126 * scale, 53 * scale, -time * 0.09, 18, 33 * scale, false, false);
    context.restore();

    context.save();
    context.globalAlpha = 0.62;
    context.fillStyle = "#080d19";
    context.strokeStyle = "#79627e";
    context.lineWidth = Math.max(2, 4 * scale);
    context.beginPath();
    context.roundRect(machine.x - 184 * scale, bounds.top + 34 * scale, 368 * scale, 38 * scale, 6);
    context.fill();
    context.stroke();
    context.fillStyle = "#db9a79";
    context.globalAlpha = surge;
    context.beginPath();
    context.arc(machine.x, bounds.top + 53 * scale, 4 * scale, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#eed7c7";
    context.font = `${Math.max(7, 9 * scale)}px monospace`;
    context.textAlign = "center";
    context.fillText("ABYSSAL MASTER CONTROL", machine.x, bounds.top + 20 * scale);
    if (state.phase === "complete") {
      context.globalAlpha = 0.38 + Math.sin(time * 5) * 0.2;
      context.fillStyle = "#8ff2e8";
      context.beginPath();
      context.arc(machine.x, machine.y, (92 + Math.sin(time * 5) * 12) * scale, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawLevelTwoInfrastructure(time) {
    const { width, height, machine, bounds } = state;
    const scale = machine.scale;
    context.save();
    context.globalAlpha = 0.72;
    context.strokeStyle = "#526276";
    context.lineWidth = Math.max(2, 5 * scale);
    for (let index = 0; index < 3; index += 1) {
      const x = width * (0.12 + index * 0.38);
      const top = bounds.top + index * 12 * scale;
      context.beginPath();
      context.moveTo(x, top);
      context.lineTo(x, bounds.bottom - 22 * scale);
      context.stroke();
      context.fillStyle = "#263444";
      context.fillRect(x - 9 * scale, top + 44 * scale, 18 * scale, 11 * scale);
    }

    context.strokeStyle = "#35495a";
    context.lineWidth = Math.max(3, 8 * scale);
    context.beginPath();
    context.moveTo(0, machine.y + 82 * scale);
    context.lineTo(machine.x - 148 * scale, machine.y + 82 * scale);
    context.moveTo(machine.x + 150 * scale, machine.y + 82 * scale);
    context.lineTo(width, machine.y + 82 * scale);
    context.stroke();
    context.strokeStyle = "#d9a966";
    context.lineWidth = 1.5;
    context.globalAlpha = 0.24 + Math.sin(time * 1.2) * 0.04;
    context.beginPath();
    context.moveTo(machine.x - 60 * scale, machine.y + 82 * scale);
    context.lineTo(machine.x + 150 * scale, machine.y + 82 * scale);
    context.stroke();
    context.restore();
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

    if (state.level.number === 3) {
      const hazardY = depth.areaTop + span * 0.79;
      const warning = state.levelThree.hazardWarning;
      context.globalAlpha = warning ? 0.7 + Math.sin(time * 10) * 0.2 : 0.2;
      context.strokeStyle = warning ? "#ff8c73" : "#df817244";
      context.lineWidth = warning ? 2 : 1;
      context.setLineDash(warning ? [] : [4, 8]);
      context.beginPath();
      context.moveTo(0, hazardY);
      context.lineTo(state.width, hazardY);
      context.stroke();
      context.setLineDash([]);
      if (warning) {
        context.fillStyle = "#ffb17c";
        context.font = "8px monospace";
        context.textAlign = "center";
        context.fillText("PRESSURE PULSE · MOVE ABOVE WARNING LINE", state.width / 2, hazardY - 9);
      }
    }
    if (state.level.number === 4) {
      const hazardY = depth.areaTop + span * 0.62;
      const warning = state.levelFour.hazardWarning;
      context.globalAlpha = warning ? 0.72 + Math.sin(time * 11) * 0.18 : 0.18;
      context.strokeStyle = warning ? "#ffae6e" : "#df9a5544";
      context.lineWidth = warning ? 2 : 1;
      context.setLineDash(warning ? [] : [5, 8]);
      context.beginPath();
      context.moveTo(0, hazardY);
      context.lineTo(state.width, hazardY);
      context.stroke();
      context.setLineDash([]);
      if (warning) {
        context.fillStyle = "#ffc17f";
        context.font = "8px monospace";
        context.textAlign = "center";
        context.fillText("PRESSURE WAVE · MOVE ABOVE THE AMBER LINE", state.width / 2, hazardY - 9);
      }
    }
    if (state.level.number === 5) {
      const hazardY = depth.areaTop + span * 0.62;
      const warning = state.levelFive.hazardWarning;
      const pulseActive = state.levelFive.hazardPulse > 0;
      context.globalAlpha = warning || pulseActive
        ? 0.72 + Math.sin(time * 13) * 0.18 : 0.16;
      context.strokeStyle = pulseActive ? "#ef7591" : warning ? "#f2a66f" : "#b06d8655";
      context.lineWidth = warning || pulseActive ? 2 : 1;
      context.setLineDash(warning || pulseActive ? [] : [5, 8]);
      context.beginPath();
      context.moveTo(0, hazardY);
      context.lineTo(state.width, hazardY);
      context.stroke();
      context.setLineDash([]);
      if (warning || pulseActive) {
        context.fillStyle = pulseActive ? "#ff9bb0" : "#ffd08c";
        context.font = "8px monospace";
        context.textAlign = "center";
        context.fillText(
          pulseActive ? "ABYSSAL PRESSURE SURGE · CLEAR THE LOWER PASSAGE"
            : "PRESSURE SURGE WARNING · MOVE ABOVE THE AMBER LINE",
          state.width / 2,
          hazardY - 9
        );
      }
    }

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

  function drawThreatEnvironment(time) {
    for (const hazard of state.threats.hazards) {
      if (!hazard.enabled) continue;
      const active = hazard.activeRemaining > 0;
      const warning = hazard.warning;
      const pulse = warning || active ? 0.72 + Math.sin(time * 8) * 0.12 : 0.26;
      context.save();
      context.globalAlpha = pulse;
      context.shadowBlur = active ? 12 : warning ? 7 : 0;
      context.shadowColor = hazard.kind === "electrical" ? "#73e8f4" : "#f1a974";
      if (hazard.kind === "barrier") {
        context.fillStyle = active ? "#b95859" : warning ? "#b28a5c" : "#263b47";
        context.strokeStyle = active ? "#ff8e86" : warning ? "#ffd08c" : "#738c91";
        context.lineWidth = active ? 2 : 1;
        context.fillRect(hazard.x - hazard.width / 2, hazard.y - hazard.height / 2,
          hazard.width, hazard.height);
        context.strokeRect(hazard.x - hazard.width / 2, hazard.y - hazard.height / 2,
          hazard.width, hazard.height);
        context.strokeStyle = active ? "#ffc1b4" : "#9cb6b4";
        context.beginPath();
        context.moveTo(hazard.x - hazard.width * 0.35, hazard.y);
        context.lineTo(hazard.x + hazard.width * 0.35, hazard.y);
        context.stroke();
      } else {
        context.strokeStyle = hazard.kind === "electrical"
          ? active ? "#88f4f3" : warning ? "#f5c27e" : "#75c8ce88"
          : active ? "#ff9d8e" : warning ? "#ffd08c" : "#d38d7a88";
        context.lineWidth = active ? 2.2 : 1.2;
        context.setLineDash(active ? [] : [4, 5]);
        context.beginPath();
        context.arc(hazard.x, hazard.y, hazard.radius, 0, Math.PI * 2);
        context.stroke();
        context.setLineDash([]);
        if (hazard.kind === "electrical" && (warning || active)) {
          for (let arc = 0; arc < 3; arc += 1) {
            const angle = time * 4 + hazard.phase + arc * Math.PI * 2 / 3;
            const startX = hazard.x + Math.cos(angle) * hazard.radius * 0.62;
            const startY = hazard.y + Math.sin(angle) * hazard.radius * 0.62;
            context.beginPath();
            context.moveTo(startX, startY);
            context.lineTo(
              startX + Math.cos(angle + 0.6) * 8,
              startY + Math.sin(angle + 0.6) * 8
            );
            context.lineTo(
              hazard.x + Math.cos(angle + 0.25) * hazard.radius,
              hazard.y + Math.sin(angle + 0.25) * hazard.radius
            );
            context.stroke();
          }
        } else if (hazard.kind === "vent" && (warning || active)) {
          context.beginPath();
          context.arc(hazard.x, hazard.y, hazard.radius * 0.56, -Math.PI * 0.8, -Math.PI * 0.2);
          context.stroke();
          context.beginPath();
          context.arc(hazard.x, hazard.y, hazard.radius * 0.38, -Math.PI * 0.75, -Math.PI * 0.25);
          context.stroke();
        }
      }
      context.restore();
    }

    for (const enemy of state.threats.enemies) {
      if (!enemy.enabled) continue;
      const facing = enemy.vx < -1 ? -1 : 1;
      const swim = Math.sin(time * (enemy.kind === "ray" ? 2.1 : 5.2) + enemy.phase);
      const tint = enemy.kind === "ray" ? "#7ac7c7"
        : enemy.kind === "drone" ? "#d29e83" : "#71c6b6";
      context.save();
      context.translate(enemy.x, enemy.y + swim * 1.6);
      context.scale(facing, 1);
      if (enemy.alerted) {
        context.globalAlpha = 0.58 + Math.sin(time * 5) * 0.12;
        context.strokeStyle = "#ef8b79";
        context.lineWidth = 1;
        context.beginPath();
        context.arc(0, 0, enemy.radius + 8, 0, Math.PI * 2);
        context.stroke();
        context.globalAlpha = 1;
      }
      context.fillStyle = "#0a1921";
      context.strokeStyle = tint;
      context.lineWidth = 1.2;
      if (enemy.kind === "ray") {
        context.beginPath();
        context.ellipse(0, 0, 17, 7, 0, 0, Math.PI * 2);
        context.fill();
        context.stroke();
        context.beginPath();
        context.moveTo(-5, 0);
        context.quadraticCurveTo(-15, -13 - swim * 2, -24, -4);
        context.quadraticCurveTo(-16, 0, -5, 3);
        context.moveTo(-5, 0);
        context.quadraticCurveTo(-15, 13 + swim * 2, -24, 4);
        context.quadraticCurveTo(-16, 0, -5, -3);
        context.stroke();
        context.beginPath();
        context.moveTo(16, 0);
        context.lineTo(24, 2 + swim * 2);
        context.lineTo(19, 0);
        context.stroke();
      } else if (enemy.kind === "drone") {
        context.beginPath();
        context.roundRect(-12, -9, 24, 18, 5);
        context.fill();
        context.stroke();
        context.beginPath();
        context.moveTo(-8, -10);
        context.lineTo(-14, -15 - swim);
        context.moveTo(8, -10);
        context.lineTo(14, -15 + swim);
        context.moveTo(-8, 10);
        context.lineTo(-13, 14);
        context.moveTo(8, 10);
        context.lineTo(13, 14);
        context.stroke();
      } else {
        context.beginPath();
        context.ellipse(-1, 0, 19, 6, 0, 0, Math.PI * 2);
        context.fill();
        context.stroke();
        context.beginPath();
        context.moveTo(15, 0);
        context.lineTo(24, -6 - swim * 2);
        context.lineTo(21, 0);
        context.lineTo(24, 6 + swim * 2);
        context.closePath();
        context.fill();
        context.stroke();
        context.beginPath();
        context.moveTo(-2, -5);
        context.lineTo(2, -9 - swim);
        context.stroke();
      }
      context.fillStyle = enemy.alerted ? "#ff9b82" : "#e6d5aa";
      context.beginPath();
      context.arc(8, -2, 1.7, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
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
    for (let index = 0; index < state.particles.length; index += 1) {
      const particle = state.particles[index];
      particle.y -= particle.speed * delta;
      particle.x += particle.drift * delta;
      if (particle.y < -4) {
        particle.y = state.height + 4;
        particle.x = random(0, state.width);
      }
      if (particle.x < -5) particle.x = state.width + 5;
      if (particle.x > state.width + 5) particle.x = -5;
      if (saveData.settings.reducedVisualEffects && index % 2 !== 0) continue;
      context.globalAlpha = particle.alpha;
      context.fillStyle = "#b9f5ef";
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function isTargetHighlighted(target) {
    if (isRelayLevel()) {
      const objectives = state.level.number === 4
        ? levelFourObjectives
        : state.level.number === 3 ? levelThreeObjectives : levelTwoObjectives;
      const objective = objectives[Math.min(
        state.level.number === 4 ? state.levelFour.stage
          : state.level.number === 3 ? state.levelThree.stage : state.levelTwo.stage,
        objectives.length - 1
      )];
      return objective.target === target ||
        (objective.target === "stationTwo" && target === "stationTwo") ||
        state.nearbyTarget === target ||
        state.selectedTarget === target ||
        state.hoveredTarget === target ||
        (target === "brushOne" && state.selectedBrush === 0) ||
        (target === "brushTwo" && state.selectedBrush === 1);
    }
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
    if (player.dashTimer > 0) {
      context.globalAlpha = Math.min(0.55, player.dashTimer * 3);
      context.fillStyle = "#67e6e0";
      context.beginPath();
      context.ellipse(-player.facing * 12, 3, 17, 7, 0, 0, Math.PI * 2);
      context.fill();
      context.globalAlpha = 1;
    }
    if (nearby) {
      context.strokeStyle = "#62e5e252";
      context.lineWidth = 1;
      context.beginPath();
      context.ellipse(0, 3, 24, 8, 0, 0, Math.PI * 2);
      context.stroke();
    }
    if (state.threats.protectionTimer > 0) {
      const shieldPulse = 1 + Math.sin(time * 10) * 1.5;
      context.strokeStyle = `rgba(98, 229, 226, ${0.42 + Math.sin(time * 7) * 0.12})`;
      context.lineWidth = 1.5;
      context.shadowBlur = 9;
      context.shadowColor = "#62e5e2";
      context.beginPath();
      context.ellipse(0, 2, 18 + shieldPulse, 21 + shieldPulse, 0, 0, Math.PI * 2);
      context.stroke();
      context.shadowBlur = 0;
    }
    if (state.threats.impactFlash > 0) {
      context.globalAlpha = state.threats.impactFlash / 0.35;
      context.fillStyle = "#ef8b79";
      context.beginPath();
      context.arc(0, -11, 8, 0, Math.PI * 2);
      context.fill();
      context.globalAlpha = 1;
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
    if ((state.level.number === 4 && state.levelFour.overdriveActive) ||
      (state.level.number === 5 && state.levelFive.overdriveActive)) {
      context.save();
      context.globalAlpha = 0.7 + Math.sin(performance.now() * 0.012) * 0.2;
      context.strokeStyle = "#ffb36b";
      context.lineWidth = 2;
      context.setLineDash([5, 4]);
      context.beginPath();
      context.arc(0, -2, 67, 0, Math.PI * 2);
      context.stroke();
      context.setLineDash([]);
      context.restore();
    }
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

  function drawRelayStation(stationIndex) {
    const station = state.levelTwo.stations[stationIndex];
    if (!station) return;
    const { x, y } = station;
    const relayScale = state.machine.scale * 0.68;
    const active = state.levelTwo.activeStation === stationIndex;
    const objectives = state.level.number === 5 ? levelFiveObjectives
      : state.level.number === 4 ? levelFourObjectives
        : state.level.number === 3 ? levelThreeObjectives : levelTwoObjectives;
    const objectiveStage = state.level.number === 5 ? state.levelFive.stage
      : state.level.number === 4 ? state.levelFour.stage
        : state.level.number === 3 ? state.levelThree.stage : state.levelTwo.stage;
    const activeObjective = objectives[Math.min(objectiveStage, objectives.length - 1)];
    const target = getStationTarget(stationIndex);
    const highlighted = active || activeObjective.target === target ||
      state.nearbyTarget === target || state.selectedTarget === target ||
      state.hoveredTarget === target;
    const side = stationIndex === 1 ? 1 : -1;
    const anchorX = state.machine.x + side * 113 * state.machine.scale;
    const cableEndX = x - side * 34 * relayScale;

    context.save();
    context.strokeStyle = station.connected ? "#62e5e2" : "#51636a";
    context.lineWidth = Math.max(2, 5 * state.machine.scale);
    context.beginPath();
    context.moveTo(anchorX, state.machine.y + 52 * state.machine.scale);
    context.lineTo(cableEndX, y);
    context.stroke();
    context.strokeStyle = "#1a303b";
    context.lineWidth = Math.max(5, 11 * state.machine.scale);
    context.beginPath();
    context.moveTo(anchorX, state.machine.y + 52 * state.machine.scale);
    context.lineTo(cableEndX, y);
    context.stroke();
    context.strokeStyle = station.connected ? "#62e5e2" : "#51636a";
    context.lineWidth = Math.max(1, 2 * state.machine.scale);
    context.beginPath();
    context.moveTo(anchorX, state.machine.y + 52 * state.machine.scale);
    context.lineTo(cableEndX, y);
    context.stroke();

    context.translate(x, y);
    context.scale(relayScale, relayScale);
    context.fillStyle = "#0b1822";
    context.strokeStyle = highlighted ? "#9af6e9" : "#657883";
    context.lineWidth = highlighted ? 2 : 1.4;
    context.shadowBlur = highlighted ? 13 : station.energized ? 8 : 0;
    context.shadowColor = "#62e5e2";
    context.beginPath();
    context.roundRect(-38, -38, 76, 76, 8);
    context.fill();
    context.stroke();
    context.shadowBlur = 0;

    context.strokeStyle = station.connected ? "#62e5e2" : "#986d55";
    context.lineWidth = 2;
    context.beginPath();
    context.arc(0, 0, 24, 0, Math.PI * 2);
    context.stroke();
    for (let index = 0; index < station.brushes.length; index += 1) {
      const brush = station.brushes[index];
      const angle = brushPositions[brush.position].angle;
      const px = Math.cos(angle) * 24;
      const py = Math.sin(angle) * 24;
      context.strokeStyle = brush.connected ? "#73eee1" : "#e5aa76";
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(px * 0.45, py * 0.45);
      context.lineTo(px, py);
      context.stroke();
      context.fillStyle = brush.connected ? "#b5fff1" : "#f0ac7b";
      context.beginPath();
      context.arc(px, py, 5 + brush.pulse * 1.8, 0, Math.PI * 2);
      context.fill();
      if (active && state.selectedBrush === index) {
        context.strokeStyle = "#e9ffff";
        context.lineWidth = 1.2;
        context.beginPath();
        context.arc(px, py, 9, 0, Math.PI * 2);
        context.stroke();
      }
    }

    context.fillStyle = "#d1e5e0";
    context.textAlign = "center";
    context.font = "7px monospace";
    context.fillText(
      state.level.number === 5 ? `STATION 0${stationIndex + 1} · ROTOR 0${stationIndex + 1}`
        : state.level.number === 4 ? "STATION 02 · ROTOR 02"
          : state.level.number === 3 ? `STATION 0${stationIndex + 1} · RELAY`
            : `STATION 0${stationIndex + 1}`,
      0,
      -25
    );
    context.fillStyle = station.connected ? "#8ff2e8" : "#e7ae7b";
    context.font = "6px monospace";
    context.fillText(station.energized ? "DC ACTIVE" : station.connected ? "CONNECTED" : "OPEN", 0, 32);
    context.restore();
  }

  function drawLevelTwoRelay() {
    if (!isRelayLevel()) return;
    for (let stationIndex = 1; stationIndex < state.levelTwo.stations.length; stationIndex += 1) {
      drawRelayStation(stationIndex);
    }
  }

  function drawRemoteRotor(rotor, stationIndex, target, overdriveActive) {
    const active = state.levelTwo.stations[stationIndex] &&
      state.levelTwo.stations[stationIndex].energized;
    const scale = state.machine.scale;
    const highlighted = state.selectedTarget === target ||
      state.hoveredTarget === target || state.nearbyTarget === target;
    context.save();
    context.translate(rotor.x, rotor.y);
    context.scale(scale, scale);
    context.fillStyle = "#071722";
    context.strokeStyle = highlighted ? "#9af6e9" : "#596f7d";
    context.lineWidth = 2;
    context.shadowBlur = active ? 12 : 0;
    context.shadowColor = "#62e5e2";
    context.beginPath();
    context.roundRect(-58, -58, 116, 116, 10);
    context.fill();
    context.stroke();
    context.shadowBlur = 0;
    context.strokeStyle = active ? "#68ded5" : "#627780";
    context.lineWidth = 4;
    context.beginPath();
    context.arc(0, 0, 48, 0, Math.PI * 2);
    context.stroke();
    context.strokeStyle = "#354d59";
    context.lineWidth = 1;
    context.beginPath();
    context.arc(0, 0, 54, 0, Math.PI * 2);
    context.stroke();
    drawRotorGear(0, 0, 40, rotor.angle, 14, 25, highlighted, active);
    if (overdriveActive) {
      context.globalAlpha = 0.78;
      context.strokeStyle = rotor.rpm >= 170 ? "#ff9d65" : "#f4d18c";
      context.lineWidth = 2;
      context.setLineDash([4, 3]);
      context.beginPath();
      context.arc(0, 0, 53, 0, Math.PI * 2);
      context.stroke();
      context.setLineDash([]);
      context.globalAlpha = 1;
    }
    context.save();
    context.rotate(rotor.angle);
    context.fillStyle = "#29404a";
    for (let blade = 0; blade < 4; blade += 1) {
      context.save();
      context.rotate(blade * Math.PI / 2);
      context.beginPath();
      context.roundRect(-5, -39, 10, 34, 3);
      context.fill();
      context.strokeStyle = active ? "#9af6e9" : "#798b8f";
      context.lineWidth = 1.2;
      context.stroke();
      context.restore();
    }
    context.restore();
    context.fillStyle = active ? "#aaffee" : "#e4b47e";
    context.font = "7px monospace";
    context.textAlign = "center";
    context.fillText(`ROTOR 0${stationIndex + 1} · ${Math.round(rotor.rpm)} RPM`, 0, 74);
    context.restore();
  }

  function drawLevelFourRotorTwo() {
    drawRemoteRotor(
      state.levelFour.rotorTwo,
      1,
      "rotorTwo",
      state.levelFour.overdriveActive || state.levelFive.overdriveActive
    );
  }

  function drawLevelFiveRotorThree() {
    drawRemoteRotor(
      state.levelFive.rotorThree,
      2,
      "rotorThree",
      state.levelFive.overdriveActive
    );
  }

  function drawGameplayMachines() {
    if (!isRelayLevel()) {
      drawMachine();
      return;
    }
    const stationOne = state.levelTwo.stations[0];
    if (state.levelTwo.activeStation > 0 && stationOne) {
      const activeBrushes = state.brushes;
      const activeElectrical = state.electrical;
      const activeSelectedBrush = state.selectedBrush;
      state.brushes = stationOne.brushes;
      state.electrical = stationOne.electrical;
      state.selectedBrush = null;
      updateBrushPoint(0);
      updateBrushPoint(1);
      try {
        drawMachine();
      } finally {
        state.brushes = activeBrushes;
        state.electrical = activeElectrical;
        state.selectedBrush = activeSelectedBrush;
        updateBrushPoint(0);
        updateBrushPoint(1);
      }
    } else {
      drawMachine();
    }
    drawLevelTwoRelay();
    if (state.level.number === 4 || state.level.number === 5) drawLevelFourRotorTwo();
    if (state.level.number === 5) drawLevelFiveRotorThree();
  }

  function drawScene(delta) {
    const time = performance.now() / 1000;
    drawBackground(time);
    drawAmbientEffects(time);
    drawDepthZones(time);
    drawGameplayMachines();
    drawMechanicalEnergyEffect(time);
    if (saveData.settings.visualEffects) {
      drawElectricalSparks();
      if (state.phase === "playing") drawParticles(delta);
      else drawParticles(Math.min(delta, 0.016));
      drawMovementBubbles();
    }
    drawThreatEnvironment(time);
    drawPressureEffects(time);
    drawPlayer();
    drawCollisionFeedback();
  }

  function targetX(target) {
    if (target === "rotorTwo") return state.levelFour.rotorTwo.x;
    if (target === "rotorThree") return state.levelFive.rotorThree.x;
    if (target === "stationTwo") {
      return state.levelTwo.stations[1] ? state.levelTwo.stations[1].x : state.machine.x;
    }
    if (target === "stationThree") {
      return state.levelTwo.stations[2] ? state.levelTwo.stations[2].x : state.machine.x;
    }
    if (isRelayLevel() && state.levelTwo.activeStation > 0 &&
      (target === "brushOne" || target === "brushTwo")) {
      const brush = state.brushes[target === "brushOne" ? 0 : 1];
      const station = state.levelTwo.stations[state.levelTwo.activeStation];
      const angle = brushPositions[brush.position].angle;
      return station.x + Math.cos(angle) * 24 * state.machine.scale * 0.68;
    }
    if (target === "batteryOne") return state.machine.x - 210 * state.machine.scale;
    if (target === "batteryTwo") return state.machine.x + 210 * state.machine.scale;
    if (target === "brushOne") return state.machine.x + brushPoints[0].x * state.machine.scale;
    if (target === "brushTwo") return state.machine.x + brushPoints[1].x * state.machine.scale;
    if (target === "gearOne") return state.machine.x - 62 * state.machine.scale;
    if (target === "gearTwo") return state.machine.x + 62 * state.machine.scale;
    return state.machine.x;
  }

  function targetY(target) {
    if (target === "rotorTwo") return state.levelFour.rotorTwo.y;
    if (target === "rotorThree") return state.levelFive.rotorThree.y;
    if (target === "stationTwo") {
      return state.levelTwo.stations[1] ? state.levelTwo.stations[1].y : state.machine.y;
    }
    if (target === "stationThree") {
      return state.levelTwo.stations[2] ? state.levelTwo.stations[2].y : state.machine.y;
    }
    if (isRelayLevel() && state.levelTwo.activeStation > 0 &&
      (target === "brushOne" || target === "brushTwo")) {
      const brush = state.brushes[target === "brushOne" ? 0 : 1];
      const station = state.levelTwo.stations[state.levelTwo.activeStation];
      const angle = brushPositions[brush.position].angle;
      return station.y + Math.sin(angle) * 24 * state.machine.scale * 0.68;
    }
    if (target === "brushOne") return state.machine.y + (brushPoints[0].y - 2) * state.machine.scale;
    if (target === "brushTwo") return state.machine.y + (brushPoints[1].y - 2) * state.machine.scale;
    if (target === "rotor") return state.machine.y - 2 * state.machine.scale;
    if (target === "gearOne" || target === "gearTwo") return state.machine.y + 18 * state.machine.scale;
    return state.machine.y;
  }

  function targetRadius(target) {
    if (target === "rotorTwo" || target === "rotorThree") return 62 * state.machine.scale;
    if (target === "stationTwo" || target === "stationThree") return 72;
    if (isRelayLevel() && state.levelTwo.activeStation > 0 &&
      (target === "brushOne" || target === "brushTwo")) return 44;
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
    const stations = state.levelTwo.stations;
    if ((state.level.number === 4 || state.level.number === 5) &&
      circleContainsPoint(x, y, state.levelFour.rotorTwo.x, state.levelFour.rotorTwo.y, 52 * scale)) {
      return "rotorTwo";
    }
    if (state.level.number === 5 &&
      circleContainsPoint(x, y, state.levelFive.rotorThree.x, state.levelFive.rotorThree.y, 52 * scale)) {
      return "rotorThree";
    }
    if (isRelayLevel()) {
      const relayScale = scale * 0.68;
      for (let stationIndex = 1; stationIndex < stations.length; stationIndex += 1) {
        const station = stations[stationIndex];
        for (let index = 0; index < station.brushes.length; index += 1) {
          const angle = brushPositions[station.brushes[index].position].angle;
          if (circleContainsPoint(
            x, y,
            station.x + Math.cos(angle) * 24 * relayScale,
            station.y + Math.sin(angle) * 24 * relayScale,
            Math.max(8, 10 * relayScale)
          )) {
            return `station${stationIndex + 1}Brush${index === 0 ? "One" : "Two"}`;
          }
        }
        if (circleContainsPoint(x, y, station.x, station.y, 37 * relayScale)) {
          return getStationTarget(stationIndex);
        }
      }
    }
    const localX = (x - state.machine.x) / scale;
    const localY = (y - state.machine.y) / scale;
    const centralBrushes = isRelayLevel() && state.levelTwo.activeStation > 0
      ? state.levelTwo.stations[0].brushes
      : state.brushes;
    for (let index = 0; index < centralBrushes.length; index += 1) {
      const angle = brushPositions[centralBrushes[index].position].angle;
      const contactX = Math.cos(angle) * 54;
      const contactY = Math.sin(angle) * 54;
      if (circleContainsPoint(localX, localY, contactX, contactY - 2, 13)) {
        if (isRelayLevel()) {
          return index === 0 ? "stationOneBrushOne" : "stationOneBrushTwo";
        }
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
    } else if (state.threats.protectionTimer > 0) {
      status = "IMPACT · TEMPORARY PROTECTION";
      severity = "warning";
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
    else if (state.selectedBrush !== null && isNearActiveStation()) {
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
      if (target === "stationTwo" && !isRelayLevel()) continue;
      if (target === "stationThree" && state.level.number !== 5) continue;
      if (target === "rotorTwo" && state.level.number !== 4 && state.level.number !== 5) continue;
      if (target === "rotorThree" && state.level.number !== 5) continue;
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
        const stationLabel = isRelayLevel()
          ? `STATION 0${state.levelTwo.activeStation + 1} · `
          : "";
      status = isNearActiveStation()
        ? `${stationLabel}BRUSH ${brushNumber} SELECTED · ${label}`
        : `APPROACH: BRUSH CONTACT ${brushNumber}`;
      hint = isAnyBrushMoving()
        ? "CONTACT MOVING · PLEASE WAIT"
        : isNearActiveStation() ? "Q / E TURN · TAB SELECT" : "MOVE CLOSER TO THE ACTIVE STATION";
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
        (state.selectedBrush !== null && isNearActiveStation())) &&
        state.phase === "playing"
    );
    updateCollisionHud();
  }

  function updateBrushControls() {
    const selected = state.selectedBrush;
    const selectedBrush = selected === null ? null : state.brushes[selected];
    const brushIsReachable = selectedBrush !== null && !isAnyBrushMoving() &&
      isNearActiveStation() && state.phase === "playing";
    const brushOnePosition = brushPositions[state.brushes[0].position].label;
    const brushTwoPosition = brushPositions[state.brushes[1].position].label;
    const activeContacts = getActiveContactCount();
    const disconnectedContacts = state.brushes.length - activeContacts;
    const connectionStatus = !areActiveStationContactsAligned()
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
    if (isRelayLevel()) {
      const activeStation = state.levelTwo.activeStation + 1;
      ui.selectedBrushOrientation.textContent = selectedBrush === null
        ? `STATION 0${activeStation} · NO CONTACT SELECTED`
        : `STATION 0${activeStation} · BRUSH 0${selected + 1} · ${brushPositions[selectedBrush.position].label}`;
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
      caption = isRelayLevel()
        ? `Direct current flowing · RELAY 0${state.levelTwo.activeStation + 1}`
        : "Direct current flowing · B1 → B2";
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
      caption = isRelayLevel()
        ? "Restore battery power at a relay station"
        : "Restore both battery supplies";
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
    ui.currentDirection.textContent = state.level.number === 5
      ? "B1 → ST01 → MASTER · ST02 → RTR02 · ST03 → RTR03"
      : state.level.number === 4
      ? "B1 → ST01 → RTR01 · B2 → ST02 → RTR02"
      : isRelayLevel()
        ? "B1 → ST1 → ST2 → RTR"
      : "BATTERY 01 → ROTOR → BATTERY 02";
    ui.nodeStatus.hidden = !isRelayLevel();
    if (isRelayLevel()) {
      ui.nodeStatus.setAttribute(
        "aria-label",
        `Level ${state.level.number} commutator node status`
      );
      const stations = state.levelTwo.stations;
      ui.stationOneStatus.textContent = stations[0].connected ? "CONNECTED" : "OPEN";
      ui.stationTwoStatus.textContent =
        state.level.number === 4 && state.levelFour.stage < 4 ||
        state.level.number === 5 && state.levelFive.stage < 5
          ? "LOCKED" : stations[1].connected ? "CONNECTED" : "OPEN";
      ui.stationOneStatus.classList.toggle("connected", stations[0].connected);
      ui.stationTwoStatus.classList.toggle("connected", stations[1].connected);
      ui.stationThreeRow.hidden = state.level.number !== 5;
      if (state.level.number === 5) {
        ui.stationThreeStatus.textContent = state.levelFive.stage < 8
          ? "LOCKED" : stations[2].connected ? "CONNECTED" : "OPEN";
        ui.stationThreeStatus.classList.toggle("connected", stations[2].connected);
      }
    }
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
    const levelFour = state.level.number === 4;
    const levelFive = state.level.number === 5;
    const selectedSupportRotor = state.selectedRotorComponent === "rotorTwo" ||
      state.selectedRotorComponent === "rotorThree";
    const activeTarget = selectedSupportRotor && (levelFour || levelFive)
      ? state.selectedRotorComponent === "rotorThree"
        ? state.levelFive.rotorThree.targetRpm
        : state.levelFour.rotorTwo.targetRpm
      : state.rotorTargetRpm;
    const rotorPowered = levelFour || levelFive
      ? Boolean(state.levelTwo.stations[0] && state.levelTwo.stations[0].energized)
      : isCurrentFlowing();
    ui.rotorRpm.textContent = String(rpm).padStart(3, "0");
    ui.rotorTargetRpm.textContent = String(activeTarget).padStart(3, "0");
    ui.rotorDirection.textContent = state.selectedRotorComponent === "rotorTwo"
      ? "↺ COUNTERCLOCKWISE" : "↻ CLOCKWISE";
    const meterLimit = levelFour || levelFive ? 210 : 180;
    ui.rotorSpeedMeter.style.width = `${Math.min(100, state.rotorRpm / meterLimit * 100)}%`;
    ui.rotorSpeedMeter.parentElement.setAttribute("aria-valuemax", String(meterLimit));
    ui.rotorSpeedMeter.parentElement.setAttribute("aria-valuenow", String(rpm));
    ui.rotorSpeedMeter.parentElement.setAttribute("aria-valuetext", `${rpm} RPM`);
    ui.rotorValue.textContent = rotorPowered
      ? "RUNNING"
      : rotating ? "COASTING" : "STOPPED";
    ui.rotorIndicator.classList.toggle("active", rotorPowered);
    ui.rotorIndicator.classList.toggle("warning", rotating && !rotorPowered);
    const powerStatus = rotorPowered
      ? "POWER · DC ACTIVE"
      : state.current ? "POWER · INTERRUPTED" : "POWER · STANDBY";
    ui.rotorPowerStatus.textContent = state.depth.zone >= 2
      ? `${powerStatus} · HIGH PRESSURE`
      : powerStatus;
    ui.rotorPowerStatus.classList.toggle("active", rotorPowered);
    ui.rotorPowerStatus.classList.toggle(
      "warning",
      (state.current && !isCurrentFlowing()) || state.depth.zone >= 2 ||
        ((levelFour || levelFive) && state.rotorRpm >= 170)
    );
    ui.rotorMechanicalStatus.textContent = rotorPowered
      ? "DRIVE · ENGAGED"
      : rotating ? "DRIVE · COASTING" : "DRIVE · LINKED";
    ui.rotorMechanicalStatus.classList.toggle("active", rotorPowered);
    ui.rotorMechanicalStatus.classList.toggle("warning", rotating && !rotorPowered);

    const inspection = state.selectedRotorComponent === "rotor"
      ? "MAIN ROTOR · 4 VANES · SHAFT DRIVE · CW"
      : state.selectedRotorComponent === "rotorTwo"
        ? "ROTOR 02 · 4 VANES · INDEPENDENT SHAFT · CCW"
      : state.selectedRotorComponent === "rotorThree"
        ? "ROTOR 03 · 4 VANES · INDEPENDENT SHAFT · CW"
      : state.selectedRotorComponent === "gearOne"
        ? "GEAR 01 · 2.67:1 · COUNTERCLOCKWISE"
        : state.selectedRotorComponent === "gearTwo"
          ? "GEAR 02 · 2.67:1 · COUNTERCLOCKWISE"
          : "CLICK A ROTATING PART · T CYCLE";
    ui.rotorInspection.textContent = inspection;
    ui.rotorInspection.classList.toggle("selected", state.selectedRotorComponent !== null);
    ui.rotorSpeedDown.disabled = activeTarget <= 30;
    ui.rotorSpeedUp.disabled = activeTarget >= 180;
    updateLevelFourHud();
    updateLevelFiveHud();
  }

  function areLevelFourRotorsSynchronized(minimumRpm = 110) {
    const stations = state.levelTwo.stations;
    const secondRpm = state.levelFour.rotorTwo.rpm;
    return stations.length === 2 &&
      stations[0].connected && stations[0].energized &&
      stations[1].connected && stations[1].energized &&
      state.rotorRpm >= minimumRpm && secondRpm >= minimumRpm &&
      Math.abs(state.rotorRpm - secondRpm) <= 12;
  }

  function canActivateOverdrive() {
    return state.level.number === 4 && state.levelFour.stage >= 8 &&
      state.levelTwo.stations.length === 2 &&
      state.levelTwo.stations.every((station) => station.connected && station.energized) &&
      state.batteries.every(Boolean) &&
      getBatteryPercent(0) >= 20 && getBatteryPercent(1) >= 20 &&
      state.depth.zone < 2;
  }

  function setLevelFourOverdrive(active) {
    const level = state.levelFour;
    if (!active) {
      if (!level.overdriveActive) return;
      level.overdriveActive = false;
      level.overdriveRemaining = 0;
      level.overdriveCooldown = 8;
      updateHud();
      notify("OVERDRIVE DISENGAGED · ROTORS RETURNING TO SAFE SPEED");
      return;
    }
    if (level.overdriveActive) {
      setLevelFourOverdrive(false);
      return;
    }
    if (level.overdriveCooldown > 0) {
      notify(`OVERDRIVE COOLING · ${Math.ceil(level.overdriveCooldown)} S`);
      return;
    }
    if (!canActivateOverdrive() || !areLevelFourRotorsSynchronized()) {
      notify("OVERDRIVE LOCKED · SYNCHRONIZE BOTH POWERED ROTORS");
      return;
    }
    level.overdriveActive = true;
    level.overdriveRemaining = 12;
    level.overdriveUsed = true;
    notify("ROTOR OVERDRIVE ENGAGED · 12 SECOND LIMIT");
    updateHud();
  }

  function updateLevelFourRotors(delta) {
    const stations = state.levelTwo.stations;
    const powerAvailable = isBatteryAvailable(0) || isBatteryAvailable(1);
    const powerFactor = getStrategicPowerOutputFactor();
    const secondRotor = state.levelFour.rotorTwo;
    const firstOperatingTarget = state.levelFour.overdriveActive ? 188 : state.rotorTargetRpm;
    const secondOperatingTarget = state.levelFour.overdriveActive ? 188 : secondRotor.targetRpm;
    const firstTarget = powerAvailable && stations[0] && stations[0].energized
      ? firstOperatingTarget * powerFactor : 0;
    const secondTarget = powerAvailable && stations[1] && stations[1].energized
      ? secondOperatingTarget * powerFactor : 0;
    const responseFor = (target, current) => target > current ? 2.4 : 5.2;
    state.rotorRpm += (firstTarget - state.rotorRpm) *
      (1 - Math.exp(-responseFor(firstTarget, state.rotorRpm) * delta));
    secondRotor.rpm += (secondTarget - secondRotor.rpm) *
      (1 - Math.exp(-responseFor(secondTarget, secondRotor.rpm) * delta));
    state.rotorAngle = (state.rotorAngle +
      state.rotorRpm * (Math.PI * 2 / 60) * delta) % (Math.PI * 2);
    secondRotor.angle = (secondRotor.angle -
      secondRotor.rpm * (Math.PI * 2 / 60) * delta) % (Math.PI * 2);
    if (state.rotorRpm >= 170 || secondRotor.rpm >= 170) {
      if (!state.highDrainWarning) notify("ROTOR SPEED WARNING · APPROACHING SAFE LIMIT");
      state.highDrainWarning = true;
    } else if (state.rotorRpm < 165 && secondRotor.rpm < 165) {
      state.highDrainWarning = false;
    }
    if (state.rotorRpm >= 198 || secondRotor.rpm >= 198) {
      setLevelFourOverdrive(false);
      state.rotorTargetRpm = Math.min(state.rotorTargetRpm, 150);
      state.rotorRpm = Math.min(state.rotorRpm, 198);
      secondRotor.rpm = Math.min(secondRotor.rpm, 198);
      notify("ROTOR SAFETY TRIP · SHAFT SPEED LIMITED");
    }
  }

  function updateLevelFourHud() {
    const enabled = state.level.number === 4;
    ui.levelFourReadout.hidden = !enabled;
    ui.overdriveHint.hidden = !enabled && state.level.number !== 5;
    if (!enabled) return;

    const stations = state.levelTwo.stations;
    const rotorTwo = state.levelFour.rotorTwo;
    const firstPowered = Boolean(stations[0] && stations[0].energized);
    const secondPowered = Boolean(stations[1] && stations[1].energized);
    const synced = areLevelFourRotorsSynchronized();
    const firstRpm = Math.round(state.rotorRpm);
    const secondRpm = Math.round(rotorTwo.rpm);
    ui.levelFourRotorOne.textContent =
      `${firstRpm} RPM · ${firstPowered ? "POWERED" : firstRpm > 2 ? "COASTING" : "OFFLINE"}`;
    ui.levelFourRotorTwo.textContent =
      `${secondRpm}/${rotorTwo.targetRpm} · ${secondPowered ? "CCW" : secondRpm > 2 ? "COAST" : "OFF"}`;
    ui.levelFourRotorOne.className = firstRpm >= 170 ? "warning" : firstPowered ? "active" : "";
    ui.levelFourRotorTwo.className = secondRpm >= 170 ? "warning" : secondPowered ? "active" : "";
    ui.levelFourSync.textContent = synced ? "SYNCHRONIZED" : "ADJUSTING";
    ui.levelFourSync.className = synced ? "active" : "warning";
    ui.levelFourOverdrive.textContent = state.levelFour.overdriveActive
      ? `ACTIVE · ${Math.ceil(state.levelFour.overdriveRemaining)} S`
      : state.levelFour.overdriveUsed ? "COMPLETE" : "STANDBY";
    ui.levelFourOverdrive.className = state.levelFour.overdriveActive ? "warning"
      : state.levelFour.overdriveUsed ? "active" : "";
    ui.levelFourCooldown.textContent = state.levelFour.overdriveActive
      ? `${Math.ceil(state.levelFour.overdriveRemaining)} S LEFT`
      : state.levelFour.overdriveCooldown > 0
        ? `${Math.ceil(state.levelFour.overdriveCooldown)} S`
        : "READY";
    ui.overdriveControl.textContent = state.levelFour.overdriveActive
      ? "DISENGAGE OVERDRIVE" : "ENGAGE OVERDRIVE";
    ui.overdriveControl.setAttribute("aria-pressed", String(state.levelFour.overdriveActive));
    ui.overdriveControl.disabled = state.phase !== "playing" ||
      (!state.levelFour.overdriveActive &&
        (state.levelFour.overdriveCooldown > 0 || !canActivateOverdrive() || !synced));
  }

  function areLevelFiveRotorsSynchronized(minimumRpm = 125) {
    const stations = state.levelTwo.stations;
    const speeds = [
      state.rotorRpm,
      state.levelFour.rotorTwo.rpm,
      state.levelFive.rotorThree.rpm
    ];
    return stations.length === 3 &&
      stations.every((station) => station.connected && station.energized) &&
      speeds.every((rpm) => rpm >= minimumRpm) &&
      Math.max(...speeds) - Math.min(...speeds) <= 10;
  }

  function canActivateLevelFiveOverdrive() {
    return state.level.number === 5 && state.levelFive.stage >= 12 &&
      state.levelFive.masterActivated &&
      state.levelTwo.stations.length === 3 &&
      state.levelTwo.stations.every((station) => station.connected && station.energized) &&
      state.batteries.every(Boolean) &&
      getBatteryPercent(0) >= 15 && getBatteryPercent(1) >= 15 &&
      state.depth.zone < 2;
  }

  function setLevelFiveOverdrive(active) {
    const level = state.levelFive;
    if (!active) {
      if (!level.overdriveActive) return;
      level.overdriveActive = false;
      level.overdriveRemaining = 0;
      level.overdriveCooldown = 10;
      updateHud();
      notify("ABYSSAL OVERDRIVE DISENGAGED · ROTORS STABILIZING");
      return;
    }
    if (level.overdriveActive) {
      setLevelFiveOverdrive(false);
      return;
    }
    if (level.overdriveCooldown > 0) {
      notify(`OVERDRIVE COOLING · ${Math.ceil(level.overdriveCooldown)} S`);
      return;
    }
    if (!canActivateLevelFiveOverdrive() || !areLevelFiveRotorsSynchronized()) {
      notify("MASTER OVERDRIVE LOCKED · RESTORE POWER AND SYNCHRONIZE ALL SHAFTS");
      return;
    }
    level.overdriveActive = true;
    level.overdriveRemaining = 22;
    level.overdriveUsed = true;
    updateHud();
    notify("ABYSSAL OVERDRIVE ENGAGED · 22 SECOND STABILITY WINDOW");
  }

  function updateLevelFiveRotors(delta) {
    const stations = state.levelTwo.stations;
    const level = state.levelFive;
    const powerAvailable = isBatteryAvailable(0) || isBatteryAvailable(1);
    const powerFactor = getStrategicPowerOutputFactor();
    const rotors = [
      { rpm: state.rotorRpm, target: state.rotorTargetRpm, station: stations[0] },
      { rpm: state.levelFour.rotorTwo.rpm, target: state.levelFour.rotorTwo.targetRpm, station: stations[1] },
      { rpm: level.rotorThree.rpm, target: level.rotorThree.targetRpm, station: stations[2] }
    ];
    const nextSpeeds = rotors.map((rotor) => {
      const target = powerAvailable && rotor.station && rotor.station.energized
        ? (level.overdriveActive ? 188 : rotor.target) * powerFactor
        : 0;
      const response = target > rotor.rpm ? 2.4 : 5.2;
      return rotor.rpm + (target - rotor.rpm) * (1 - Math.exp(-response * delta));
    });
    state.rotorRpm = nextSpeeds[0];
    state.levelFour.rotorTwo.rpm = nextSpeeds[1];
    level.rotorThree.rpm = nextSpeeds[2];
    state.rotorAngle = (state.rotorAngle + state.rotorRpm * (Math.PI * 2 / 60) * delta) % (Math.PI * 2);
    state.levelFour.rotorTwo.angle =
      (state.levelFour.rotorTwo.angle - state.levelFour.rotorTwo.rpm * (Math.PI * 2 / 60) * delta) %
      (Math.PI * 2);
    level.rotorThree.angle =
      (level.rotorThree.angle + level.rotorThree.rpm * (Math.PI * 2 / 60) * delta) % (Math.PI * 2);

    if (nextSpeeds.some((rpm) => rpm >= 172)) {
      if (!state.highDrainWarning) notify("MASTER SHAFT WARNING · STABILITY LIMIT APPROACHING");
      state.highDrainWarning = true;
    } else if (nextSpeeds.every((rpm) => rpm < 166)) {
      state.highDrainWarning = false;
    }
    if (nextSpeeds.some((rpm) => rpm >= 198)) {
      setLevelFiveOverdrive(false);
      state.rotorTargetRpm = Math.min(state.rotorTargetRpm, 150);
      state.levelFour.rotorTwo.targetRpm = Math.min(state.levelFour.rotorTwo.targetRpm, 150);
      level.rotorThree.targetRpm = Math.min(level.rotorThree.targetRpm, 150);
      state.rotorRpm = Math.min(state.rotorRpm, 198);
      state.levelFour.rotorTwo.rpm = Math.min(state.levelFour.rotorTwo.rpm, 198);
      level.rotorThree.rpm = Math.min(level.rotorThree.rpm, 198);
      notify("MASTER SHAFT SAFETY TRIP · SPEEDS LIMITED");
    }
  }

  function updateLevelFiveHud() {
    const enabled = state.level.number === 5;
    ui.levelFiveReadout.hidden = !enabled;
    if (!enabled) return;

    const stations = state.levelTwo.stations;
    const rpm = [state.rotorRpm, state.levelFour.rotorTwo.rpm, state.levelFive.rotorThree.rpm];
    const labels = stations.map((station, index) =>
      `${Math.round(rpm[index])} RPM · ${station && station.energized ? "LIVE" : rpm[index] > 2 ? "COAST" : "OFF"}`
    );
    ui.levelFiveRotorOne.textContent = labels[0];
    ui.levelFiveRotorTwo.textContent = labels[1];
    ui.levelFiveRotorThree.textContent = labels[2];
    ui.levelFiveRotorOne.className = rpm[0] >= 172 ? "warning" : stations[0].energized ? "active" : "";
    ui.levelFiveRotorTwo.className = rpm[1] >= 172 ? "warning" : stations[1].energized ? "active" : "";
    ui.levelFiveRotorThree.className = rpm[2] >= 172 ? "warning" : stations[2].energized ? "active" : "";
    ui.levelFiveMaster.textContent = state.levelFive.masterActivated ? "ARMED" : "LOCKED";
    ui.levelFiveMaster.className = state.levelFive.masterActivated ? "active" : "warning";
    const synced = areLevelFiveRotorsSynchronized();
    ui.levelFiveSync.textContent = synced ? "ALL SYNCED" : "ADJUSTING";
    ui.levelFiveSync.className = synced ? "active" : "warning";
    ui.levelFiveOverdrive.textContent = state.levelFive.overdriveActive
      ? `ACTIVE · ${Math.ceil(state.levelFive.overdriveRemaining)} S`
      : state.levelFive.overdriveUsed ? "CYCLE COMPLETE" : "STANDBY";
    ui.levelFiveOverdrive.className = state.levelFive.overdriveActive ? "warning"
      : state.levelFive.overdriveUsed ? "active" : "";
    ui.levelFiveCooldown.textContent = state.levelFive.overdriveActive
      ? `${Math.ceil(state.levelFive.overdriveRemaining)} S LEFT`
      : state.levelFive.overdriveCooldown > 0
        ? `${Math.ceil(state.levelFive.overdriveCooldown)} S` : "READY";
    ui.levelFiveOverdriveControl.textContent = state.levelFive.overdriveActive
      ? "DISENGAGE ABYSSAL OVERDRIVE" : "ENGAGE ABYSSAL OVERDRIVE";
    ui.levelFiveOverdriveControl.setAttribute("aria-pressed", String(state.levelFive.overdriveActive));
    ui.levelFiveOverdriveControl.disabled = state.phase !== "playing" ||
      (!state.levelFive.overdriveActive &&
        (state.levelFive.overdriveCooldown > 0 || !canActivateLevelFiveOverdrive() || !synced));
  }

  function adjustRotorTarget(direction) {
    if (state.phase !== "playing") return;
    const rotorTwoSelected = (state.level.number === 4 || state.level.number === 5) &&
      state.selectedRotorComponent === "rotorTwo";
    const rotorThreeSelected = state.level.number === 5 &&
      state.selectedRotorComponent === "rotorThree";
    const target = rotorTwoSelected ? state.levelFour.rotorTwo
      : rotorThreeSelected ? state.levelFive.rotorThree : state;
    const currentTarget = rotorTwoSelected || rotorThreeSelected
      ? target.targetRpm : state.rotorTargetRpm;
    const nextTarget = Math.max(30, Math.min(180, currentTarget + direction * 15));
    if (nextTarget === currentTarget) {
      notify(nextTarget === 180 ? "ROTOR SPEED LIMIT · 180 RPM" : "ROTOR SPEED LIMIT · 030 RPM");
      return;
    }
    if (rotorTwoSelected || rotorThreeSelected) target.targetRpm = nextTarget;
    else state.rotorTargetRpm = nextTarget;
    updateRotorReadout();
    const rotorNumber = rotorThreeSelected ? 3 : rotorTwoSelected ? 2 : 1;
    notify(`ROTOR 0${rotorNumber} SPEED SET · ${String(nextTarget).padStart(3, "0")} RPM`);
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
    const components = state.level.number === 5
      ? ["rotor", "rotorTwo", "rotorThree", "gearOne", "gearTwo"]
      : state.level.number === 4
      ? ["rotor", "rotorTwo", "gearOne", "gearTwo"]
      : ["rotor", "gearOne", "gearTwo"];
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
    const station = state.levelTwo.stations[state.levelTwo.activeStation];
    const point = isRelayLevel() && state.levelTwo.activeStation > 0 && station
      ? {
        x: (station.x - state.machine.x) / state.machine.scale +
          Math.cos(brushPositions[state.brushes[index].position].angle) * 24 * 0.68,
        y: (station.y - state.machine.y) / state.machine.scale +
          Math.sin(brushPositions[state.brushes[index].position].angle) * 24 * 0.68
      }
      : brushPoints[index];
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
    const activeStation = state.levelTwo.stations[state.levelTwo.activeStation];
    const points = isRelayLevel() && state.levelTwo.activeStation > 0 && activeStation
      ? activeStation.brushes.map((brush) => ({
        x: activeStation.x +
          Math.cos(brushPositions[brush.position].angle) * 24 * scale * 0.68,
        y: activeStation.y +
          Math.sin(brushPositions[brush.position].angle) * 24 * scale * 0.68
      }))
      : [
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
    const aligned = areActiveStationContactsAligned();
    if (aligned) {
      for (const brush of state.brushes) {
        brush.connected = true;
        brush.pulse = 1;
      }
    }
    syncElectricalSystem();
    updateHud();
    audio.play(aligned ? "aligned" : "incorrect");
    if (aligned) {
      notify(state.electrical.flowing
        ? "DIRECT CURRENT RESTORED · ROTOR ENGAGED"
        : "BRUSH CONTACTS ALIGNED · CONNECTIONS RESTORED");
    }
  }

  function selectBrush(index) {
    if (state.phase !== "playing") return;
    if (!isNearActiveStation()) {
      notify("MOVE CLOSER TO THE ACTIVE COMMUTATOR");
      return;
    }
    state.selectedRotorComponent = null;
    state.selectedBrush = index;
    state.selectedTarget = index === 0 ? "brushOne" : "brushTwo";
    audio.play("brush");
    updateInteractionHud();
    updateBrushControls();
    if (!isNearActiveStation()) {
      notify("MOVE CLOSER TO THE ACTIVE COMMUTATOR");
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
    if (!isNearActiveStation()) {
      notify("MOVE CLOSER TO THE ACTIVE COMMUTATOR");
      return;
    }

    const brush = state.brushes[index];
    if (isAnyBrushMoving()) {
      notify("BRUSH CONTACT STILL MOVING");
      return;
    }

    audio.play("brush");
    const currentWasFlowing = state.electrical.flowing;
    brush.position = (brush.position + direction + brushPositions.length) % brushPositions.length;
    brush.targetAngle += direction * Math.PI / 2;
    brush.moving = true;
    brush.connected = false;
    brush.pulse = 1;
    const aligned = areActiveStationContactsAligned();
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
    player.dashCooldown = Math.max(0, player.dashCooldown - delta);
    state.collision.feedbackTimer = Math.max(0, state.collision.feedbackTimer - delta);
    if (state.collision.feedbackTimer === 0) state.collision.feedbackTarget = null;
    let horizontal = Number(keys.has("a") || keys.has("ArrowLeft")) * -1 +
      Number(keys.has("d") || keys.has("ArrowRight"));
    let vertical = Number(keys.has("w") || keys.has("ArrowUp")) * -1 +
      Number(keys.has("s") || keys.has("ArrowDown"));
    const inputLength = Math.hypot(horizontal, vertical);
    if (player.dashTimer > 0) {
      player.dashTimer = Math.max(0, player.dashTimer - delta);
      const pressureFactor = state.depth.zone >= 2 ? 0.65 : state.depth.zone === 1 ? 0.85 : 1;
      player.vx = player.dashX * 420;
      player.vy = player.dashY * 420 * pressureFactor;
    } else if (inputLength > 0) {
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
      player.dashTimer = 0;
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
      updateDashHud();
    }
  }

  function tryDash() {
    if (state.phase !== "playing" || !isRelayLevel()) return;
    if (state.player.dashCooldown > 0) {
      notify(`DASH RECHARGING · ${state.player.dashCooldown.toFixed(1)} S`);
      return;
    }
    if (state.depth.zone >= 2) {
      notify("DASH LOCKED · RETREAT FROM CRITICAL PRESSURE");
      return;
    }
    if ((!isBatteryAvailable(0) && !isBatteryAvailable(1)) ||
      state.batteryEnergy[0] + state.batteryEnergy[1] < 0.8) {
      notify("DASH UNAVAILABLE · BATTERY RESERVE TOO LOW");
      return;
    }
    let horizontal = Number(state.keys.has("a") || state.keys.has("ArrowLeft")) * -1 +
      Number(state.keys.has("d") || state.keys.has("ArrowRight"));
    let vertical = Number(state.keys.has("w") || state.keys.has("ArrowUp")) * -1 +
      Number(state.keys.has("s") || state.keys.has("ArrowDown"));
    const length = Math.hypot(horizontal, vertical);
    if (length > 0) {
      horizontal /= length;
      vertical /= length;
    } else {
      horizontal = state.player.facing;
    }
    state.player.dashX = horizontal;
    state.player.dashY = vertical;
    state.player.dashTimer = 0.18;
    state.player.dashCooldown = 2.6;
    state.player.dashCostPending = 0.8;
    updateDashHud();
    notify("DASH ENGAGED · POWER CELL −0.8%");
  }

  function updateDashHud() {
    const enabled = isRelayLevel();
    ui.dashReadout.hidden = !enabled;
    ui.dashHint.hidden = !enabled;
    if (!enabled) return;
    const hasReserve = (isBatteryAvailable(0) || isBatteryAvailable(1)) &&
      state.batteryEnergy[0] + state.batteryEnergy[1] >= 0.8;
    ui.dashStatus.textContent = state.phase !== "playing"
      ? state.phase === "paused" ? "PAUSED" : "OFFLINE"
      : !hasReserve ? "NO POWER"
        : state.depth.zone >= 2 ? "PRESSURE LOCK"
          : state.player.dashCooldown > 0
            ? `${state.player.dashCooldown.toFixed(1)} S`
            : "READY";
    ui.dashControl.disabled = state.phase !== "playing" ||
      !hasReserve || state.depth.zone >= 2 || state.player.dashCooldown > 0;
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
      : state.level.number === 5
        ? state.levelFive.hazardPulse > 0
          ? "ABYSSAL SURGE ACTIVE · MOVE UP"
          : state.levelFive.hazardWarning
            ? `SURGE IN ${Math.max(1, Math.ceil(state.levelFive.hazardTimer))} S · MOVE UP`
            : `SURGE CLEAR · ${Math.ceil(state.levelFive.hazardTimer)} S`
      : state.level.number === 4
        ? state.levelFour.hazardPulse > 0
          ? "PRESSURE WAVE ACTIVE · MOVE UP"
          : state.levelFour.hazardWarning
            ? `WAVE IN ${Math.max(1, Math.ceil(state.levelFour.hazardTimer))} S · MOVE UP`
            : `WAVE CLEAR · ${Math.ceil(state.levelFour.hazardTimer)} S`
        : state.level.number === 3
          ? state.levelThree.hazardPulse > 0
            ? "PRESSURE PULSE ACTIVE · MOVE UP"
            : state.levelThree.hazardWarning
              ? `PULSE IN ${Math.max(1, Math.ceil(state.levelThree.hazardTimer))} S · MOVE UP`
              : `PULSE CLEAR · ${Math.ceil(state.levelThree.hazardTimer)} S`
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

    const depthOffset = state.level.number === 5 ? 3200
      : state.level.number === 4 ? 1920
      : state.level.number === 3 ? 1080 : state.level.number === 2 ? 540 : 0;
    const pressureOffset = state.level.number === 5 ? 32
      : state.level.number === 4 ? 19.2
      : state.level.number === 3 ? 10.8 : state.level.number === 2 ? 5.4 : 0;
    depth.pressure = baselinePressureMpa + pressureOffset + depth.progress * pressureRangeMpa;
    depth.meters = baselineDepthMeters + depthOffset + depth.progress * pressureDepthRangeMeters;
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

  function isChargerAvailable() {
    if (state.phase !== "playing") return false;
    return !isRelayLevel() ||
      isPlayerNear("commutator") || isPlayerNear("stationTwo") ||
      state.level.number === 5 && isPlayerNear("stationThree");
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
      const chargerAvailable = isChargerAvailable();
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
    const totalAvailability = state.electrical.supplyAvailable
      ? isRelayLevel() ? Math.max(levelOne, levelTwo) : Math.min(levelOne, levelTwo)
      : 0;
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
    ui.activeBatterySupply.textContent = state.electrical.flowing && systemRunning
      ? isRelayLevel()
        ? isBatteryAvailable(0) && isBatteryAvailable(1)
          ? "BATTERY 01 + 02"
          : isBatteryAvailable(0) ? "BATTERY 01" : "BATTERY 02"
        : "BATTERY 01 + 02"
      : systemRunning && drainRate > 0 ? "STANDBY LOAD" : "NONE";
    ui.totalRechargeRate.textContent = `${rechargeRate.toFixed(1)}%/S`;
    ui.rechargeSourceStatus.textContent = isChargerAvailable()
      ? "CHARGER ONLINE"
      : state.phase === "playing" && isRelayLevel()
        ? "MOVE TO RELAY"
        : state.phase === "paused" ? "CHARGER PAUSED" : "CHARGER OFFLINE";
    ui.powerConsumptionMode.classList.toggle(
      "warning",
      systemRunning && (state.batteryStats.mode === "STANDBY DRAW" || state.batteryStats.powerShortage)
    );
    ui.powerSourceControl.setAttribute(
      "aria-label",
      `Power priority: ${sourceLabels[state.batterySourceMode]}. Switch source mode`
    );
    updateStrategyHud();
  }

  function updateStrategyHud() {
    const allocation = getPowerAllocationProfile();
    const demand = Math.ceil(state.batteryStats.powerDemand);
    const shortage = state.batteryStats.powerShortage;
    ui.powerAllocation.textContent = `${allocation.label} · ${allocation.drive}/${allocation.reserve}`;
    ui.powerAllocationControl.disabled = state.phase !== "playing";
    ui.powerAllocationControl.setAttribute(
      "aria-label",
      `Power allocation ${allocation.label}, ${allocation.drive}% drive and ${allocation.reserve}% reserve. Cycle allocation`
    );
    ui.strategyCapacity.textContent = `${allocation.drive}% DRIVE · ${demand}% REQ`;
    ui.strategyCapacity.className = shortage ? "warning" : "active";
    ui.strategyCircuit.textContent = shortage
      ? "POWER SHORTAGE"
      : isCurrentFlowing()
        ? `STABLE · ${state.strategy.circuitStableSeconds.toFixed(1)} S`
        : state.current ? "CIRCUIT OPEN" : "STANDBY";
    ui.strategyCircuit.className = shortage ? "warning"
      : isCurrentFlowing() ? "active" : "safe";

    const batteryOne = getBatteryPercent(0);
    const batteryTwo = getBatteryPercent(1);
    const averageReserve = (batteryOne + batteryTwo) / 2;
    const imbalance = Math.abs(batteryOne - batteryTwo);
    let secondaryLabel;
    let secondaryProgress;
    let secondaryReady;
    if (state.level.number === 2) {
      secondaryLabel = "BALANCE CELLS WITHIN 12%";
      secondaryProgress = Math.max(0, Math.min(100, 100 - imbalance / 12 * 100));
      secondaryReady = imbalance <= 12;
    } else if (state.level.number === 3) {
      secondaryLabel = "EVADE TWO PRESSURE PULSES";
      secondaryProgress = Math.min(100, state.strategy.pressureAvoidances * 50);
      secondaryReady = state.strategy.pressureAvoidances >= 2;
    } else if (state.level.number === 4) {
      secondaryLabel = "FINISH WITH 40% RESERVE";
      secondaryProgress = Math.min(100, averageReserve / 40 * 100);
      secondaryReady = averageReserve >= 40;
    } else if (state.level.number === 5) {
      secondaryLabel = "KEEP BOTH CELLS ABOVE 25%";
      secondaryProgress = Math.min(100, Math.min(batteryOne, batteryTwo) / 25 * 100);
      secondaryReady = batteryOne >= 25 && batteryTwo >= 25;
    } else {
      secondaryLabel = "HOLD 70% BATTERY RESERVE";
      secondaryProgress = Math.min(100, averageReserve / 70 * 100);
      secondaryReady = averageReserve >= 70;
    }
    const secondarySuffix = state.strategy.secondaryCompleted
      ? " · BONUS"
      : state.strategy.finalized ? " · MISSED"
        : secondaryReady ? " · READY" : ` · ${Math.round(secondaryProgress)}%`;
    ui.strategySecondary.textContent = `${secondaryLabel}${secondarySuffix}`;
    ui.strategySecondary.className = state.strategy.secondaryCompleted
      ? "active" : secondaryReady ? "safe" : "warning";
    ui.strategyHazardsAverted.textContent = String(
      state.strategy.hazardAvoidances
    );
    ui.strategyScore.textContent = String(
      state.strategy.finalized ? state.strategy.finalScore : state.strategy.score
    ).padStart(4, "0");
  }

  function getPowerAllocationProfile() {
    return powerAllocationProfiles[state.strategy.allocationIndex] || powerAllocationProfiles[0];
  }

  function getStrategicPowerDemand() {
    let rotorCount = 0;
    let totalRpm = 0;
    let overdriveActive = false;
    if (state.level.number === 5 && state.levelFive) {
      const stations = state.levelTwo.stations;
      if (stations[0] && stations[0].energized) {
        rotorCount += 1;
        totalRpm += state.rotorRpm;
      }
      if (stations[1] && stations[1].energized) {
        rotorCount += 1;
        totalRpm += state.levelFour.rotorTwo.rpm;
      }
      if (stations[2] && stations[2].energized) {
        rotorCount += 1;
        totalRpm += state.levelFive.rotorThree.rpm;
      }
      overdriveActive = state.levelFive.overdriveActive;
    } else if (state.level.number === 4 && state.levelFour) {
      const stations = state.levelTwo.stations;
      if (stations[0] && stations[0].energized) {
        rotorCount += 1;
        totalRpm += state.rotorRpm;
      }
      if (stations[1] && stations[1].energized) {
        rotorCount += 1;
        totalRpm += state.levelFour.rotorTwo.rpm;
      }
      overdriveActive = state.levelFour.overdriveActive;
    } else if (isCurrentFlowing()) {
      rotorCount = 1;
      totalRpm = state.rotorRpm;
    }

    if (rotorCount === 0) return state.current ? 12 : 0;
    return Math.min(100, 12 + rotorCount * 8 + totalRpm / rotorCount * 0.14 +
      (overdriveActive ? 8 : 0));
  }

  function getStrategicPowerOutputFactor() {
    const profile = getPowerAllocationProfile();
    const demand = getStrategicPowerDemand();
    return demand > profile.drive ? profile.drive / demand : 1;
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
    const allocation = getPowerAllocationProfile();
    const powerDemand = getStrategicPowerDemand();
    const allocationFactor = powerDemand > allocation.drive ? allocation.drive / powerDemand : 1;
    const powerShortage = hasAvailableBattery && powerDemand > allocation.drive;
    const brushActivity = isAnyBrushMoving();
    const depthLoadFactor = state.depth.zone >= 2
      ? state.level.number === 5 ? 2
        : state.level.number === 4 ? 1.5
        : state.level.number === 3 ? 1.38 : state.level.number === 2 ? 1.18 : 1
      : 1;
    const levelFourStations = state.level.number === 4 ? state.levelTwo.stations : [];
    const levelFourRotorLoad = state.level.number === 4
      ? (levelFourStations[0] && levelFourStations[0].energized
        ? 0.12 + state.rotorRpm * 0.002 + Math.max(0, state.rotorRpm - 120) * 0.004
        : 0) +
        (levelFourStations[1] && levelFourStations[1].energized
          ? 0.12 + state.levelFour.rotorTwo.rpm * 0.002 +
            Math.max(0, state.levelFour.rotorTwo.rpm - 120) * 0.004
          : 0)
      : 0;
    const levelFiveStations = state.level.number === 5 ? state.levelTwo.stations : [];
    const levelFiveRotorLoad = state.level.number === 5
      ? [
        [levelFiveStations[0], state.rotorRpm],
        [levelFiveStations[1], state.levelFour.rotorTwo.rpm],
        [levelFiveStations[2], state.levelFive.rotorThree.rpm]
      ].reduce((load, [station, rpm]) => station && station.energized
        ? load + 0.12 + rpm * 0.002 + Math.max(0, rpm - 120) * 0.004
        : load, 0)
      : 0;
    const baseDrainRate = !hasAvailableBattery
      ? 0
      : state.level.number === 5
        ? levelFiveRotorLoad + (state.levelFive.overdriveActive ? 4.8 : 0) +
          (brushActivity ? 0.18 : 0) +
          (!levelFiveRotorLoad && state.current ? 0.04 : 0)
      : state.level.number === 4
        ? levelFourRotorLoad + (state.levelFour.overdriveActive ? 7.5 : 0) +
          (brushActivity ? 0.12 : 0) +
          (!levelFourRotorLoad && state.current ? 0.025 : 0)
      : currentFlowing
        ? 0.12 + rpm * 0.002 + Math.max(0, rpm - 120) * 0.004 + (brushActivity ? 0.12 : 0)
        : state.current ? 0.025 + (brushActivity ? 0.12 : 0) : brushActivity ? 0.12 : 0;
    const drainRate = baseDrainRate * allocationFactor * allocation.drainMultiplier * depthLoadFactor;
    const operatingMode = state.level.number === 5 && state.levelFive.overdriveActive
      ? "ABYSSAL OVERDRIVE"
      : state.level.number === 5 && levelFiveRotorLoad > 0
        ? "MASTER NETWORK LOAD"
      : state.level.number === 4 && state.levelFour.overdriveActive
      ? "ROTOR OVERDRIVE"
      : state.level.number === 4 && levelFourRotorLoad > 0
        ? "DUAL ROTOR LOAD"
      : currentFlowing
      ? rpm > 120 ? "HIGH POWER" : "NORMAL OPERATION"
      : !hasAvailableBattery ? "NO POWER SOURCE"
        : state.current ? "STANDBY DRAW" : brushActivity ? "CONTACT SWITCH" : "IDLE · NO DRAW";
    const powerMode = powerShortage ? "POWER SHORTAGE" : operatingMode;
    let completedChargeMessage = "";
    const loadShareOne = getBatteryLoadShare(0);
    const loadShareTwo = getBatteryLoadShare(1);
    let totalDrain = 0;
    let rechargeRate = 0;
    const dashEnergyCost = state.player.dashCostPending;

    for (let index = 0; index < state.batteryEnergy.length; index += 1) {
      const capacity = state.batteryCapacity[index];
      const loadShare = index === 0 ? loadShareOne : loadShareTwo;
      const load = isBatteryAvailable(index) ? drainRate * loadShare : 0;
      const dashLoad = dashEnergyCost * loadShare;
      const charging = state.batteryCharging[index] && isChargerAvailable();
      let energy = state.batteryEnergy[index] + (charging ? batteryChargeRate * delta : 0);
      energy -= load * delta + dashLoad;
      energy = Math.max(0, Math.min(capacity, energy));
      totalDrain += load + (delta > 0 ? dashLoad / delta : 0);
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
    state.player.dashCostPending = 0;

    state.batteryStats.drainRate = drainRate;
    state.batteryStats.rechargeRate = rechargeRate;
    state.batteryStats.mode = powerMode;
    state.batteryStats.powerDemand = powerDemand;
    state.batteryStats.allocatedPower = allocation.drive;
    state.batteryStats.powerShortage = powerShortage;
    state.strategy.circuitStableSeconds = currentFlowing && !powerShortage
      ? state.strategy.circuitStableSeconds + delta
      : 0;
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
    updateThreatHud();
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
    const levelTwo = state.level.number === 2;
    const levelThree = state.level.number === 3;
    const levelFour = state.level.number === 4;
    const levelFive = state.level.number === 5;
    const levelLabel = levelFive ? "5" : levelFour ? "4" : levelThree ? "3" : levelTwo ? "2" : "1";
    ui.levelTitle.textContent = levelFive
      ? "ABYSSAL MASTERMIND"
      : levelFour
      ? "ROTOR OVERDRIVE"
      : levelThree
      ? "CRUSHING DEPTH"
      : levelTwo ? "DUAL BATTERY CHALLENGE" : "ABYSSAL INITIATION";
    ui.missionLocation.textContent = levelFive
      ? "ABYSSAL TRENCH · MASTERMIND FACILITY"
      : levelFour
      ? "ABYSSAL TRENCH · INDUSTRIAL POWER FACILITY"
      : levelThree
      ? "ABYSSAL TRENCH · CRUSHING DEPTH"
      : levelTwo ? "LOWER TRENCH · RELAY SECTOR 12" : "ABYSSAL TRENCH · SECTOR 07";
    ui.operationNumber.textContent = `0${levelLabel} / 05`;
    ui.levelValue.textContent = `0${levelLabel}`;
    ui.levelProgress.setAttribute("aria-label", `Level ${levelLabel} progress`);
    ui.levelTimeReadout.hidden = !levelThree && !levelFour && !levelFive;
    ui.levelFiveStage.hidden = !levelFive;
    if (levelThree) {
      ui.levelTimeLabel.textContent = "DEADLINE";
      const remaining = Math.max(0, Math.ceil(state.levelThree.timeRemaining));
      ui.levelTimeValue.textContent =
        `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
      ui.levelTimeReadout.classList.toggle("warning", remaining <= 60);
    } else if (levelFour) {
      ui.levelTimeLabel.textContent = state.levelFour.hazardPulse > 0 ? "WAVE" : "PULSE IN";
      ui.levelTimeValue.textContent = state.levelFour.hazardPulse > 0
        ? "ACTIVE" : `${Math.max(0, Math.ceil(state.levelFour.hazardTimer))} S`;
      ui.levelTimeReadout.classList.toggle(
        "warning",
        state.levelFour.hazardWarning || state.levelFour.hazardPulse > 0
      );
    } else if (levelFive) {
      ui.levelTimeLabel.textContent = state.levelFive.hazardPulse > 0 ? "SURGE" : "SURGE IN";
      ui.levelTimeValue.textContent = state.levelFive.hazardPulse > 0
        ? "ACTIVE" : `${Math.max(0, Math.ceil(state.levelFive.hazardTimer))} S`;
      ui.levelTimeReadout.classList.toggle(
        "warning",
        state.levelFive.hazardWarning || state.levelFive.hazardPulse > 0
      );
    }
    const stepIndex = state.level.tutorialIndex;
    ui.tutorialCard.hidden = state.phase !== "playing" && state.phase !== "paused";
    positionTutorialCard();
    if (levelThree) {
      const objectiveIndex = Math.min(state.levelThree.stage, levelThreeObjectives.length - 1);
      const objective = levelThreeObjectives[objectiveIndex];
      ui.tutorialCard.setAttribute("aria-label", "Level 3 objective");
      ui.tutorialStep.textContent =
        `OBJECTIVE ${String(objectiveIndex + 1).padStart(2, "0")} / 12`;
      ui.tutorialTitle.textContent = objective.title;
      ui.tutorialCopy.textContent = objective.copy;
      ui.tutorialRequirement.textContent = objectiveIndex === 10
        ? `HOLD ${state.levelThree.objectiveHold.toFixed(1)} / ${state.levelThree.objectiveDuration.toFixed(1)} S`
        : objective.requirement;
      ui.tutorialNext.hidden = true;
      ui.levelObjective.textContent = `OBJECTIVE · ${objective.title}`;
      const progress = objectiveIndex === 10
        ? 83 + state.levelThree.objectiveHold / state.levelThree.objectiveDuration * 8
        : objectiveIndex === 11 ? 99 : objectiveIndex / levelThreeObjectives.length * 100;
      const boundedProgress = Math.max(0, Math.min(100, progress));
      ui.levelProgressMeter.style.width = `${boundedProgress}%`;
      ui.levelProgress.setAttribute("aria-valuenow", String(Math.round(boundedProgress)));
      ui.levelProgressValue.textContent = `${String(Math.round(boundedProgress)).padStart(2, "0")}%`;
      updateDashHud();
      return;
    }
    if (levelFive) {
      const objectiveIndex = Math.min(state.levelFive.stage, levelFiveObjectives.length - 1);
      const objective = levelFiveObjectives[objectiveIndex];
      const missionStage = objectiveIndex < 2 ? 1
        : objectiveIndex < 4 ? 2
          : objectiveIndex < 5 ? 3
            : objectiveIndex < 11 ? 4
              : objectiveIndex < 12 ? 5 : 6;
      ui.levelFiveStage.textContent =
        `STAGE ${missionStage} / 6 · ${levelFiveStageLabels[missionStage - 1]}`;
      ui.tutorialCard.setAttribute("aria-label", "Level 5 mission objective");
      ui.tutorialStep.textContent =
        `STAGE ${missionStage} · OBJECTIVE ${String(objectiveIndex + 1).padStart(2, "0")} / ${levelFiveObjectives.length}`;
      ui.tutorialTitle.textContent = objective.title;
      ui.tutorialCopy.textContent = objective.copy;
      ui.tutorialRequirement.textContent = objectiveIndex === levelFiveObjectives.length - 1
        ? `STABLE OUTPUT ${state.levelFive.objectiveHold.toFixed(1)} / ${state.levelFive.objectiveDuration.toFixed(1)} S`
        : objective.requirement;
      ui.tutorialNext.hidden = true;
      ui.levelObjective.textContent = `OBJECTIVE · ${objective.title}`;
      const progress = objectiveIndex === levelFiveObjectives.length - 1
        ? 92 + state.levelFive.objectiveHold / state.levelFive.objectiveDuration * 8
        : objectiveIndex / levelFiveObjectives.length * 92;
      const boundedProgress = Math.max(0, Math.min(100, progress));
      ui.levelProgressMeter.style.width = `${boundedProgress}%`;
      ui.levelProgress.setAttribute("aria-valuenow", String(Math.round(boundedProgress)));
      ui.levelProgressValue.textContent = `${String(Math.round(boundedProgress)).padStart(2, "0")}%`;
      updateDashHud();
      updateLevelFiveHud();
      return;
    }
    if (levelFour) {
      const objectiveIndex = Math.min(state.levelFour.stage, levelFourObjectives.length - 1);
      const objective = levelFourObjectives[objectiveIndex];
      ui.tutorialCard.setAttribute("aria-label", "Level 4 objective");
      ui.tutorialStep.textContent =
        `OBJECTIVE ${String(objectiveIndex + 1).padStart(2, "0")} / ${levelFourObjectives.length}`;
      ui.tutorialTitle.textContent = objective.title;
      ui.tutorialCopy.textContent = objective.copy;
      ui.tutorialRequirement.textContent = objectiveIndex === 11
        ? `HOLD ${state.levelFour.objectiveHold.toFixed(1)} / ${state.levelFour.objectiveDuration.toFixed(1)} S`
        : objective.requirement;
      ui.tutorialNext.hidden = true;
      ui.levelObjective.textContent = `OBJECTIVE · ${objective.title}`;
      const progress = objectiveIndex === 11
        ? 84 + state.levelFour.objectiveHold / state.levelFour.objectiveDuration * 8
        : objectiveIndex === levelFourObjectives.length - 1 ? 99
          : objectiveIndex / levelFourObjectives.length * 100;
      const boundedProgress = Math.max(0, Math.min(100, progress));
      ui.levelProgressMeter.style.width = `${boundedProgress}%`;
      ui.levelProgress.setAttribute("aria-valuenow", String(Math.round(boundedProgress)));
      ui.levelProgressValue.textContent = `${String(Math.round(boundedProgress)).padStart(2, "0")}%`;
      updateDashHud();
      updateLevelFourHud();
      return;
    }
    if (levelTwo) {
      const objectiveIndex = Math.min(state.levelTwo.stage, levelTwoObjectives.length - 1);
      const objective = levelTwoObjectives[objectiveIndex];
      ui.tutorialCard.setAttribute("aria-label", "Level 2 objective");
      ui.tutorialStep.textContent =
        `OBJECTIVE ${String(objectiveIndex + 1).padStart(2, "0")} / 10`;
      ui.tutorialTitle.textContent = objective.title;
      ui.tutorialCopy.textContent = objective.copy;
      ui.tutorialRequirement.textContent = objectiveIndex === levelTwoObjectives.length - 1
        ? `HOLD ${state.levelTwo.objectiveHold.toFixed(1)} / ${state.levelTwo.objectiveDuration.toFixed(1)} S`
        : objective.requirement;
      ui.tutorialNext.hidden = true;
      ui.levelObjective.textContent = `OBJECTIVE · ${objective.title}`;
      const progress = objectiveIndex === levelTwoObjectives.length - 1
        ? 90 + state.levelTwo.objectiveHold / state.levelTwo.objectiveDuration * 10
        : objectiveIndex / levelTwoObjectives.length * 100;
      const boundedProgress = Math.max(0, Math.min(100, progress));
      ui.levelProgressMeter.style.width = `${boundedProgress}%`;
      ui.levelProgress.setAttribute("aria-valuenow", String(Math.round(boundedProgress)));
      ui.levelProgressValue.textContent = `${String(Math.round(boundedProgress)).padStart(2, "0")}%`;
      updateDashHud();
      return;
    }

    ui.tutorialCard.setAttribute("aria-label", "Level 1 tutorial");
    const step = levelOneTutorial[stepIndex];
    if (!step) return;
    ui.tutorialNext.hidden = false;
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
    updateDashHud();
  }

  function advanceTutorial() {
    if (state.phase !== "playing") return;
    if (!canAdvanceTutorial()) {
      notify("COMPLETE THE CURRENT GUIDANCE STEP FIRST");
      return;
    }
    recordStrategyObjective();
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

  function finishLevel(success, failureReason = "battery") {
    if (state.phase !== "playing") return;
    const levelNumber = state.level.number;
    const levelName = levelNumber === 5
      ? "ABYSSAL MASTERMIND"
      : levelNumber === 4
      ? "ROTOR OVERDRIVE"
      : levelNumber === 3
      ? "CRUSHING DEPTH"
      : levelNumber === 2 ? "DUAL BATTERY CHALLENGE" : "ABYSSAL INITIATION";
    if (success) {
      state.level.unlockedLevel = Math.max(
        Math.min(5, levelNumber + 1),
        state.level.unlockedLevel
      );
      recordStrategyObjective();
      if (!saveData.completedLevels.includes(levelNumber)) {
        saveData.completedLevels.push(levelNumber);
      }
    }
    finalizeStrategyScore(success);
    saveData.currentLevel = success && levelNumber < 5 ? levelNumber + 1 : levelNumber;
    saveData.resumeAvailable = true;
    const levelKey = String(levelNumber);
    saveData.highScores[levelKey] = Math.max(
      saveData.highScores[levelKey] || 0,
      state.strategy.finalScore
    );
    saveGameData();
    state.phase = success ? "complete" : "failed";
    state.keys.clear();
    if (!success) {
      state.current = false;
      syncElectricalSystem(0, false);
    }
    ui.pause.hidden = true;
    ui.result.classList.toggle("failure", !success);
    ui.result.classList.toggle("final-victory", success && levelNumber === 5);
    ui.victoryLevelList.hidden = !(success && levelNumber === 5);
    ui.resultEyebrow.textContent = success
      ? levelNumber === 5 ? "FINAL VICTORY · ALL OPERATIONS COMPLETE"
        : `OPERATION COMPLETE · LEVEL 0${levelNumber}`
      : `DIVE FAILURE · LEVEL 0${levelNumber}`;
    ui.resultTitle.textContent = success
      ? levelNumber === 5 ? "FINAL VICTORY" : `${levelName} COMPLETE`
      : levelNumber === 3 && failureReason === "deadline"
        ? "PRESSURE DEADLINE EXCEEDED"
        : levelNumber === 4 && failureReason === "overload"
          ? "ROTOR SAFETY TRIP"
        : "POWER RESERVE LOST";
    ui.resultMessage.textContent = success
      ? levelNumber === 5
        ? "ABYSSAL POWER RESTORED!"
        : levelNumber === 3
        ? "Both commutator stations are live, the rotor is stable, and the engineer reached the safe bay."
        : levelNumber === 4
          ? "Both rotor chambers are synchronized, overdrive has completed safely, and the facility output is stable."
        : levelNumber === 2
          ? "Both relay stations are connected. The rotor is stable and the lower trench is powered."
          : "The commutator is online. The trench is alive again."
      : levelNumber === 3 && failureReason === "deadline"
        ? "The pressure window closed before the machinery and safe-bay objectives were complete. Restart Level 3 and follow the warning indicators."
        : levelNumber === 3
          ? "Both batteries remained depleted too long. Restart Level 3, recharge at either station, and reduce rotor speed when reserves fall."
        : levelNumber === 4
          ? "Both batteries remained depleted too long. Restart Level 4, recharge at either station, and disengage overdrive if reserves become critical."
          : levelNumber === 2
            ? "Both batteries depleted before the dual-node circuit could be restored. Restart, use the local relay chargers, and watch pressure warnings."
            : levelNumber === 5
              ? "Both batteries remained depleted too long to sustain the master network. Restart, recharge at the relays, and preserve reserve for overdrive."
            : "Both batteries depleted before the rotor could be restored. Restart the level and manage the reserve carefully.";

    const elapsed = levelNumber === 5
      ? state.levelFive.elapsed
      : levelNumber === 4
      ? state.levelFour.elapsed
      : levelNumber === 3
      ? state.levelThree.elapsed
      : levelNumber === 2 ? state.levelTwo.elapsed : state.level.elapsed;
    const stats = [
      ["DIVE TIME", formatElapsedTime(elapsed)],
      ["BATTERY 01 / 02", `${Math.round(getBatteryPercent(0))}% / ${Math.round(getBatteryPercent(1))}%`],
      [levelNumber === 5 ? "MASTER ROTORS / OVERDRIVE"
        : levelNumber === 4 ? "ROTOR SYNC / OVERDRIVE"
        : levelNumber === 3 ? "OBJECTIVES / RELAYS"
          : levelNumber === 2 ? "CONNECTED RELAYS" : "POWER HOLD",
        levelNumber === 5
          ? `${Math.round(state.rotorRpm)} / ${Math.round(state.levelFour.rotorTwo.rpm)} / ${Math.round(state.levelFive.rotorThree.rpm)} RPM · ${state.levelFive.overdriveUsed ? "USED" : "NOT USED"}`
          : levelNumber === 4
          ? `${Math.round(state.rotorRpm)} / ${Math.round(state.levelFour.rotorTwo.rpm)} RPM · ${state.levelFour.overdriveUsed ? "USED" : "NOT USED"}`
          : levelNumber === 3
          ? `${success ? "12" : state.levelThree.stage} / 12 · ${state.levelTwo.stations.filter((station) => station.connected).length} / 2`
          : levelNumber === 2
          ? `${state.levelTwo.stations.filter((station) => station.connected).length} / 2`
          : `${state.level.objectiveDuration.toFixed(0)} SEC`]
    ];
    if (levelNumber === 4) {
      stats.push(["OBJECTIVES COMPLETED", `${success ? "13" : state.levelFour.stage} / 13`]);
    }
    if (levelNumber === 5) {
      stats.push(["OBJECTIVES / RELAYS", `${success ? "14" : state.levelFive.stage} / 14 · ${state.levelTwo.stations.filter((station) => station.connected).length} / 3`]);
      ui.victoryLevelList.replaceChildren();
      for (let index = 1; index <= 5; index += 1) {
        const item = document.createElement("span");
        item.textContent = `LEVEL 0${index} · COMPLETE`;
        ui.victoryLevelList.append(item);
      }
    } else {
      ui.victoryLevelList.replaceChildren();
    }
    const objectiveTotal = levelNumber === 5 ? levelFiveObjectives.length
      : levelNumber === 4 ? levelFourObjectives.length
        : levelNumber === 3 ? levelThreeObjectives.length
          : levelNumber === 2 ? levelTwoObjectives.length : levelOneTutorial.length;
    stats.push(["PRIMARY OBJECTIVES", `${Math.min(state.strategy.objectivesCompleted, objectiveTotal)} / ${objectiveTotal}`]);
    stats.push(["STRATEGY SCORE", String(state.strategy.finalScore).padStart(4, "0")]);
    stats.push(["SECONDARY OBJECTIVE", state.strategy.secondaryCompleted
      ? "COMPLETE · +100 BONUS" : "OPTIONAL · NOT REQUIRED"]);
    ui.resultStats.classList.toggle("level-four-result", levelNumber === 4);
    ui.resultStats.classList.toggle("level-five-result", levelNumber === 5);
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
    ui.continue.querySelector("span").textContent = success
      ? levelNumber === 5 ? "RETURN TO MAIN MENU" : "NEXT LEVEL"
      : "RETRY LEVEL";
    ui.restartLevel.hidden = !success;
    ui.restartLevel.textContent = levelNumber === 5
      ? "↻  RESTART FINAL LEVEL" : "↻  RESTART LEVEL";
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

  function updateLevelTwo(delta) {
    if (state.phase !== "playing") return;
    const level = state.levelTwo;
    level.elapsed += delta;
    const stations = level.stations;
    const allBatteriesDepleted = state.batteryEnergy[0] <= 0 &&
      state.batteryEnergy[1] <= 0;
    const recoveryInProgress = state.batteryCharging.some(Boolean) && isChargerAvailable();
    level.depletionTimer = allBatteriesDepleted && !recoveryInProgress
      ? level.depletionTimer + delta
      : 0;
    if (level.depletionTimer >= 8) {
      finishLevel(false);
      return;
    }

    let completedObjective = false;
    if (level.stage === 0 && isPlayerNear("commutator")) {
      level.stage = 1;
      completedObjective = true;
    } else if (level.stage === 1 && level.activeStation === 0 &&
      areActiveStationContactsAligned() && !isAnyBrushMoving()) {
      level.stage = 2;
      completedObjective = true;
    } else if (level.stage === 2 && stations[0].connected && state.electrical.flowing) {
      level.stage = 3;
      completedObjective = true;
    } else if (level.stage === 3 && level.visitedStationTwo) {
      level.stage = 4;
      completedObjective = true;
    } else if (level.stage === 4 && level.powerManaged) {
      level.stage = 5;
      completedObjective = true;
    } else if (level.stage === 5) {
      if (state.depth.zone >= 1) level.reachedWarningDepth = true;
      if (level.reachedWarningDepth && state.depth.zone === 0) {
        level.returnedToSafeDepth = true;
        level.stage = 6;
        completedObjective = true;
      }
    } else if (level.stage === 6 && level.activeStation === 1 &&
      areActiveStationContactsAligned() && !isAnyBrushMoving()) {
      level.stage = 7;
      completedObjective = true;
    } else if (level.stage === 7 && stations[1].connected && state.electrical.flowing) {
      level.stage = 8;
      completedObjective = true;
    } else if (level.stage === 8 && stations[0].connected && stations[1].connected &&
      state.electrical.flowing && state.rotorRpm >= 90 && state.depth.zone < 2) {
      level.stage = 9;
      completedObjective = true;
    }

    if (level.stage === 9) {
      const requiredPowerAvailable = stations[0].connected && stations[1].connected &&
        state.electrical.flowing && state.rotorRpm >= 90 && state.depth.zone < 2;
      level.objectiveHold = requiredPowerAvailable
        ? Math.min(level.objectiveDuration, level.objectiveHold + delta)
        : 0;
      if (level.objectiveHold >= level.objectiveDuration) {
        finishLevel(true);
        return;
      }
    }

    if (completedObjective) {
      recordStrategyObjective();
      notify(`OBJECTIVE ${String(level.stage).padStart(2, "0")} COMPLETE`);
    }
    level.tutorialTimer += delta;
    if (level.tutorialTimer >= 0.1 || completedObjective) {
      level.tutorialTimer %= 0.1;
      updateHud();
    }
  }

  function isPlayerAtSafeBay() {
    const bayX = state.bounds.left + 38;
    const bayY = state.bounds.top + 26;
    return Math.abs(state.player.x - bayX) <= 23 &&
      Math.abs(state.player.y - bayY) <= 12;
  }

  function updateLevelThree(delta) {
    if (state.phase !== "playing") return;
    const level = state.levelThree;
    level.elapsed += delta;
    level.timeRemaining = Math.max(0, level.timeRemaining - delta);
    if (level.timeRemaining <= 0) {
      finishLevel(false, "deadline");
      return;
    }

    if (level.hazardPulse > 0) {
      level.hazardPulse = Math.max(0, level.hazardPulse - delta);
    } else {
      level.hazardTimer -= delta;
      if (level.hazardTimer <= 3 && !level.hazardWarning) {
        level.hazardWarning = true;
        notify("PRESSURE PULSE WARNING · MOVE ABOVE THE RED LINE");
      }
      if (level.hazardTimer <= 0) {
        level.hazardTimer = 18;
        level.hazardWarning = false;
        level.hazardPulse = 1.2;
        const pulseBoundary = state.depth.areaTop +
          (state.depth.areaBottom - state.depth.areaTop) * 0.79;
        if (state.player.y >= pulseBoundary) {
          for (let index = 0; index < state.batteryEnergy.length; index += 1) {
            state.batteryEnergy[index] = Math.max(0, state.batteryEnergy[index] - 3.5);
          }
          if (state.rotorRpm > 0) state.rotorRpm *= 0.82;
          notify("PRESSURE PULSE HIT · BATTERY RESERVES −3.5%");
          updateBatteryWarnings();
        } else {
          recordPressureAvoidance();
          notify("PRESSURE PULSE PASSED · SAFE ROUTE CLEAR");
        }
      }
    }

    const stations = state.levelTwo.stations;
    const allBatteriesDepleted = state.batteryEnergy[0] <= 0 &&
      state.batteryEnergy[1] <= 0;
    const recoveryInProgress = state.batteryCharging.some(Boolean) && isChargerAvailable();
    level.depletionTimer = allBatteriesDepleted && !recoveryInProgress
      ? level.depletionTimer + delta
      : 0;
    if (level.depletionTimer >= 8) {
      finishLevel(false, "battery");
      return;
    }

    let completedObjective = false;
    if (level.stage === 0 && level.elapsed >= 0.8) {
      level.stage = 1;
      completedObjective = true;
    } else if (level.stage === 1 && isPlayerNear("commutator")) {
      level.stage = 2;
      completedObjective = true;
    } else if (level.stage === 2) {
      if (state.depth.zone >= 1) level.reachedWarningDepth = true;
      if (level.reachedWarningDepth && state.depth.zone === 0) {
        level.returnedToSafeDepth = true;
        level.stage = 3;
        completedObjective = true;
      }
    } else if (level.stage === 3 && isFirstStationAligned()) {
      level.stage = 4;
      completedObjective = true;
    } else if (level.stage === 4 && stations[0].connected && state.electrical.flowing) {
      level.stage = 5;
      completedObjective = true;
    } else if (level.stage === 5 && state.levelTwo.visitedStationTwo) {
      level.stage = 6;
      completedObjective = true;
    } else if (level.stage === 6 && level.powerManaged) {
      level.stage = 7;
      completedObjective = true;
    } else if (level.stage === 7) {
      if (state.depth.zone >= 2) level.reachedCriticalDepth = true;
      if (level.reachedCriticalDepth && state.depth.zone === 0) {
        level.returnedFromCriticalDepth = true;
        level.stage = 8;
        completedObjective = true;
      }
    } else if (level.stage === 8 && state.levelTwo.activeStation === 1 &&
      stations[1].connected && state.electrical.flowing) {
      level.stage = 9;
      completedObjective = true;
    } else if (level.stage === 9 && stations[0].connected && stations[1].connected &&
      state.electrical.flowing && state.rotorRpm >= 105 &&
      isBatteryAvailable(0) && isBatteryAvailable(1) &&
      getBatteryPercent(0) >= 10 && getBatteryPercent(1) >= 10 &&
      state.depth.zone < 2) {
      level.stage = 10;
      completedObjective = true;
    }

    const requiredPowerAvailable = stations.length === 2 &&
      stations[0].connected && stations[1].connected &&
      state.levelTwo.activeStation === 1 && state.electrical.flowing &&
      state.rotorRpm >= 105 && isBatteryAvailable(0) && isBatteryAvailable(1) &&
      getBatteryPercent(0) >= 10 && getBatteryPercent(1) >= 10 &&
      state.depth.zone < 2;
    if (level.stage === 10) {
      level.objectiveHold = requiredPowerAvailable
        ? Math.min(level.objectiveDuration, level.objectiveHold + delta)
        : 0;
      if (level.objectiveHold >= level.objectiveDuration) {
        level.stage = 11;
        completedObjective = true;
      }
    } else if (level.stage === 11 && requiredPowerAvailable &&
      state.depth.zone === 0 && isPlayerAtSafeBay()) {
      finishLevel(true);
      return;
    }

    if (completedObjective) {
      recordStrategyObjective();
      notify(`OBJECTIVE ${String(level.stage).padStart(2, "0")} COMPLETE`);
      updateHud();
    }
    level.tutorialTimer += delta;
    if (level.tutorialTimer >= 0.1) {
      level.tutorialTimer %= 0.1;
      updateLevelHud();
      updateDepthHud();
    }
  }

  function isPlayerAtLevelFourGantry() {
    const gantryX = state.bounds.right - 34;
    const gantryY = state.bounds.top + 28;
    return Math.abs(state.player.x - gantryX) <= 24 &&
      Math.abs(state.player.y - gantryY) <= 14;
  }

  function updateLevelFour(delta) {
    if (state.phase !== "playing") return;
    const level = state.levelFour;
    const stations = state.levelTwo.stations;
    level.elapsed += delta;
    level.overdriveCooldown = Math.max(0, level.overdriveCooldown - delta);

    if (level.overdriveActive) {
      const interlocksHeld = stations.length === 2 &&
        stations.every((station) => station.connected && station.energized) &&
        state.batteries.every(Boolean) &&
        getBatteryPercent(0) >= 10 && getBatteryPercent(1) >= 10 &&
        state.depth.zone < 2;
      if (!interlocksHeld) {
        setLevelFourOverdrive(false);
        notify("OVERDRIVE INTERLOCK · POWER OR PRESSURE UNSTABLE");
      } else {
        level.overdriveRemaining = Math.max(0, level.overdriveRemaining - delta);
        if (level.stage === 9 && state.rotorRpm >= 160 &&
          level.rotorTwo.rpm >= 160 && areLevelFourRotorsSynchronized(150)) {
          level.overdriveRunTime += delta;
        } else if (level.stage === 9) {
          level.overdriveRunTime = 0;
        }
        if (level.overdriveRemaining <= 0) {
          setLevelFourOverdrive(false);
          notify("OVERDRIVE CYCLE COMPLETE · COOLDOWN 8 S");
        }
      }
    } else {
      level.overdriveRunTime = 0;
    }

    if (level.hazardPulse > 0) {
      level.hazardPulse = Math.max(0, level.hazardPulse - delta);
    } else {
      level.hazardTimer -= delta;
      if (level.hazardTimer <= 4 && !level.hazardWarning) {
        level.hazardWarning = true;
        notify("PRESSURE WAVE WARNING · MOVE ABOVE THE AMBER LINE");
      }
      if (level.hazardTimer <= 0) {
        level.hazardTimer = 24;
        level.hazardWarning = false;
        level.hazardPulse = 1.2;
        const pulseBoundary = state.depth.areaTop +
          (state.depth.areaBottom - state.depth.areaTop) * 0.62;
        if (state.player.y >= pulseBoundary) {
          for (let index = 0; index < state.batteryEnergy.length; index += 1) {
            state.batteryEnergy[index] = Math.max(0, state.batteryEnergy[index] - 2);
          }
          state.rotorRpm *= 0.84;
          level.rotorTwo.rpm *= 0.84;
          notify("PRESSURE WAVE HIT · BATTERY RESERVES −2%");
          updateBatteryWarnings();
        } else {
          recordPressureAvoidance();
          notify("PRESSURE WAVE PASSED · UPPER ROUTE CLEAR");
        }
      }
    }

    const allBatteriesDepleted = state.batteryEnergy[0] <= 0 &&
      state.batteryEnergy[1] <= 0;
    const recoveryInProgress = state.batteryCharging.some(Boolean) && isChargerAvailable();
    level.depletionTimer = allBatteriesDepleted && !recoveryInProgress
      ? level.depletionTimer + delta
      : 0;
    if (level.depletionTimer >= 8) {
      setLevelFourOverdrive(false);
      finishLevel(false, "battery");
      return;
    }

    let completedObjective = false;
    if (level.stage === 0 && level.elapsed >= 0.8) {
      level.stage = 1;
      completedObjective = true;
    } else if (level.stage === 1 && isPlayerNear("commutator")) {
      level.stage = 2;
      completedObjective = true;
    } else if (level.stage === 2 && state.levelTwo.activeStation === 0 &&
      areActiveStationContactsAligned() && !isAnyBrushMoving()) {
      level.stage = 3;
      completedObjective = true;
    } else if (level.stage === 3 && stations[0].connected && stations[0].energized) {
      level.stage = 4;
      completedObjective = true;
    } else if (level.stage === 4 && stations[0].energized && state.rotorRpm >= 80) {
      level.stage = 5;
      completedObjective = true;
    } else if (level.stage === 5 && state.levelTwo.visitedStationTwo &&
      state.levelTwo.activeStation === 1 && stations[1].connected && stations[1].energized) {
      level.stage = 6;
      completedObjective = true;
    } else if (level.stage === 6 && level.powerManaged &&
      isBatteryAvailable(0) && isBatteryAvailable(1)) {
      level.stage = 7;
      completedObjective = true;
    } else if (level.stage === 7 && areLevelFourRotorsSynchronized()) {
      level.stage = 8;
      completedObjective = true;
    } else if (level.stage === 8 && level.overdriveActive) {
      level.stage = 9;
      completedObjective = true;
    } else if (level.stage === 9 && level.overdriveRunTime >= 4) {
      level.stage = 10;
      completedObjective = true;
    } else if (level.stage === 10) {
      if (state.depth.zone >= 1) level.reachedWarningDepth = true;
      if (level.reachedWarningDepth && state.depth.zone === 0) {
        level.returnedToSafeDepth = true;
        level.stage = 11;
        completedObjective = true;
      }
    }

    const outputStable = level.overdriveUsed && stations.length === 2 &&
      stations.every((station) => station.connected && station.energized) &&
      areLevelFourRotorsSynchronized(150) &&
      state.rotorRpm >= 150 && level.rotorTwo.rpm >= 150 &&
      isBatteryAvailable(0) && isBatteryAvailable(1) &&
      getBatteryPercent(0) >= 10 && getBatteryPercent(1) >= 10 &&
      state.depth.zone < 2;
    if (level.stage === 11) {
      level.objectiveHold = outputStable
        ? Math.min(level.objectiveDuration, level.objectiveHold + delta)
        : 0;
      if (level.objectiveHold >= level.objectiveDuration) {
        level.stage = 12;
        completedObjective = true;
      }
    } else if (level.stage === 12 && outputStable &&
      state.depth.zone === 0 && isPlayerAtLevelFourGantry()) {
      finishLevel(true);
      return;
    }

    if (completedObjective) {
      recordStrategyObjective();
      if (level.stage === 8) addStrategyPoints(50);
      notify(`OBJECTIVE ${String(level.stage).padStart(2, "0")} COMPLETE`);
      updateHud();
    }
    level.tutorialTimer += delta;
    if (level.tutorialTimer >= 0.1) {
      level.tutorialTimer %= 0.1;
      updateLevelHud();
      updateDepthHud();
      updateLevelFourHud();
    }
  }

  function updateLevelFive(delta) {
    if (state.phase !== "playing") return;
    const level = state.levelFive;
    const stations = state.levelTwo.stations;
    level.elapsed += delta;
    level.overdriveCooldown = Math.max(0, level.overdriveCooldown - delta);

    if (level.overdriveActive) {
      const interlocksHeld = stations.length === 3 &&
        stations.every((station) => station.connected && station.energized) &&
        state.batteries.every(Boolean) &&
        getBatteryPercent(0) >= 10 && getBatteryPercent(1) >= 10 &&
        state.depth.zone < 2;
      if (!interlocksHeld) {
        setLevelFiveOverdrive(false);
        notify("MASTER INTERLOCK · POWER OR PRESSURE UNSTABLE");
      } else {
        level.overdriveRemaining = Math.max(0, level.overdriveRemaining - delta);
        if (level.overdriveRemaining <= 0) {
          setLevelFiveOverdrive(false);
          notify("ABYSSAL OVERDRIVE WINDOW CLOSED · RECHARGE AND RESET");
        }
      }
    }

    if (level.hazardPulse > 0) {
      level.hazardPulse = Math.max(0, level.hazardPulse - delta);
    } else {
      level.hazardTimer -= delta;
      if (level.hazardTimer <= 5 && !level.hazardWarning) {
        level.hazardWarning = true;
        notify("ABYSSAL SURGE WARNING · MOVE ABOVE THE AMBER LINE");
      }
      if (level.hazardTimer <= 0) {
        level.hazardCount += 1;
        level.hazardTimer = Math.max(12, 21 - level.hazardCount * 1.5);
        level.hazardWarning = false;
        level.hazardPulse = 1.4;
        const pulseBoundary = state.depth.areaTop +
          (state.depth.areaBottom - state.depth.areaTop) * 0.62;
        if (state.player.y >= pulseBoundary) {
          state.batteryEnergy = state.batteryEnergy.map((energy) => Math.max(0, energy - 3));
          state.rotorRpm *= 0.78;
          state.levelFour.rotorTwo.rpm *= 0.78;
          level.rotorThree.rpm *= 0.78;
          notify("PRESSURE SURGE HIT · RESERVES −3% · ROTOR SPEED REDUCED");
          updateBatteryWarnings();
        } else {
          recordPressureAvoidance();
          notify("PRESSURE SURGE PASSED · UPPER ROUTE CLEAR");
        }
      }
    }

    const allBatteriesDepleted = state.batteryEnergy.every((energy) => energy <= 0);
    const recoveryInProgress = state.batteryCharging.some(Boolean) && isChargerAvailable();
    level.depletionTimer = allBatteriesDepleted && !recoveryInProgress
      ? level.depletionTimer + delta : 0;
    if (level.depletionTimer >= 10) {
      setLevelFiveOverdrive(false);
      finishLevel(false, "battery");
      return;
    }

    let completedObjective = false;
    if (level.stage === 0 && level.elapsed >= 0.8) {
      level.stage = 1;
      completedObjective = true;
    } else if (level.stage === 1 && isPlayerNear("commutator")) {
      level.stage = 2;
      completedObjective = true;
    } else if (level.stage === 2 && state.levelTwo.activeStation === 0 &&
      areActiveStationContactsAligned() && !isAnyBrushMoving()) {
      level.stage = 3;
      completedObjective = true;
    } else if (level.stage === 3 && stations[0].connected && stations[0].energized) {
      level.stage = 4;
      completedObjective = true;
    } else if (level.stage === 4 && level.powerManaged &&
      isBatteryAvailable(0) && isBatteryAvailable(1)) {
      level.stage = 5;
      completedObjective = true;
    } else if (level.stage === 5) {
      if (state.depth.zone >= 1) level.reachedWarningBand = true;
      if (state.depth.zone === 0 && level.reachedWarningBand) {
        level.returnedToSafeDepth = true;
      }
      if (level.returnedToSafeDepth && level.visitedStations[1]) {
        level.stage = 6;
        completedObjective = true;
      }
    } else if (level.stage === 6 && state.levelTwo.activeStation === 1 &&
      areActiveStationContactsAligned() && !isAnyBrushMoving()) {
      level.stage = 7;
      completedObjective = true;
    } else if (level.stage === 7 && stations[1].connected && stations[1].energized) {
      level.stage = 8;
      completedObjective = true;
    } else if (level.stage === 8 && state.levelTwo.activeStation === 2) {
      level.stage = 9;
      completedObjective = true;
    } else if (level.stage === 9 && stations[2].connected && stations[2].energized) {
      level.stage = 10;
      completedObjective = true;
    } else if (level.stage === 10 && areLevelFiveRotorsSynchronized()) {
      level.stage = 11;
      completedObjective = true;
    } else if (level.stage === 11 && level.masterActivated) {
      level.stage = 12;
      completedObjective = true;
    } else if (level.stage === 12 && level.overdriveActive) {
      level.stage = 13;
      completedObjective = true;
    }

    const outputStable = level.stage === 13 && level.masterActivated &&
      level.overdriveActive && stations.length === 3 &&
      stations.every((station) => station.connected && station.energized) &&
      areLevelFiveRotorsSynchronized(150) &&
      state.rotorRpm >= 150 && state.levelFour.rotorTwo.rpm >= 150 &&
      level.rotorThree.rpm >= 150 &&
      isBatteryAvailable(0) && isBatteryAvailable(1) &&
      getBatteryPercent(0) >= 10 && getBatteryPercent(1) >= 10 &&
      state.depth.zone < 2;
    level.objectiveHold = outputStable
      ? Math.min(level.objectiveDuration, level.objectiveHold + delta)
      : 0;
    if (level.objectiveHold >= level.objectiveDuration) {
      finishLevel(true);
      return;
    }

    if (completedObjective) {
      recordStrategyObjective();
      if (level.stage === 11) addStrategyPoints(60);
      notify(`MISSION OBJECTIVE ${String(level.stage).padStart(2, "0")} COMPLETE`);
      updateHud();
    }
    level.tutorialTimer += delta;
    if (level.tutorialTimer >= 0.1) {
      level.tutorialTimer %= 0.1;
      updateLevelHud();
      updateDepthHud();
      updateLevelFiveHud();
    }
  }

  function isFirstStationAligned() {
    return state.levelTwo.activeStation === 0 &&
      areActiveStationContactsAligned() && !isAnyBrushMoving();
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
    if (state.electrical.flowing) {
      const stationIndex = isRelayLevel() ? state.levelTwo.activeStation : 0;
      if (!state.strategy.connectedStations[stationIndex]) {
        state.strategy.connectedStations[stationIndex] = true;
        addStrategyPoints(20);
      }
      if (!state.strategy.firstCircuitRestored) {
        state.strategy.firstCircuitRestored = true;
        addStrategyPoints(20);
      }
    }
    if (state.level.number === 5 && enabled && state.levelFive.stage >= 11 &&
      state.levelTwo.activeStation === 0 &&
      state.levelTwo.stations.slice(1).every((station) => station.energized) &&
      state.electrical.flowing) {
      state.levelFive.masterActivated = true;
    }
    updateHud();
    audio.play(!enabled ? "disconnect"
      : state.electrical.flowing ? "connect" : "incorrect");
    if (!enabled) {
      notify("DIRECT CURRENT DISENGAGED");
    } else if (state.electrical.flowing) {
      notify(isRelayLevel()
        ? `DIRECT CURRENT ACTIVATED · STATION 0${state.levelTwo.activeStation + 1}`
        : "DIRECT CURRENT ACTIVATED · B1 → B2");
    } else if (state.electrical.incorrectConnection) {
      notify("CURRENT ARMED · INCORRECT BRUSH CONNECTION");
    } else if (!state.electrical.contactsConnected) {
      notify("CURRENT ARMED · CIRCUIT OPEN");
    } else {
      notify("CURRENT ARMED · BATTERY SUPPLY REQUIRED");
    }
  }

  function addStrategyPoints(points) {
    state.strategy.score = Math.min(9999, state.strategy.score + points);
  }

  function resetStrategyState() {
    state.strategy.allocationIndex = 0;
    state.strategy.score = 0;
    state.strategy.finalScore = 0;
    state.strategy.finalized = false;
    state.strategy.objectivesCompleted = 0;
    state.strategy.hazardAvoidances = 0;
    state.strategy.pressureAvoidances = 0;
    state.strategy.powerManaged = false;
    state.strategy.secondaryCompleted = false;
    state.strategy.connectedStations.fill(false);
    state.strategy.firstCircuitRestored = false;
    state.strategy.circuitStableSeconds = 0;
  }

  function recordStrategyObjective() {
    state.strategy.objectivesCompleted += 1;
    addStrategyPoints(20);
  }

  function recordHazardAvoidance() {
    if (state.strategy.hazardAvoidances >= 6) return;
    state.strategy.hazardAvoidances += 1;
    addStrategyPoints(20);
  }

  function recordPressureAvoidance() {
    state.strategy.pressureAvoidances += 1;
    recordHazardAvoidance();
  }

  function markPowerManaged() {
    if (!state.strategy.powerManaged) {
      state.strategy.powerManaged = true;
      addStrategyPoints(15);
    }
    if (state.level.number === 2) state.levelTwo.powerManaged = true;
    if (state.level.number === 3) state.levelThree.powerManaged = true;
    if (state.level.number === 4) state.levelFour.powerManaged = true;
    if (state.level.number === 5) state.levelFive.powerManaged = true;
  }

  function cyclePowerAllocation() {
    if (state.phase !== "playing") return;
    state.strategy.allocationIndex =
      (state.strategy.allocationIndex + 1) % powerAllocationProfiles.length;
    markPowerManaged();
    const allocation = getPowerAllocationProfile();
    const demand = getStrategicPowerDemand();
    state.batteryStats.powerDemand = demand;
    state.batteryStats.allocatedPower = allocation.drive;
    state.batteryStats.powerShortage =
      (isBatteryAvailable(0) || isBatteryAvailable(1)) && demand > allocation.drive;
    updateHud();
    notify(`POWER ALLOCATION · ${allocation.label} · ${allocation.drive}% DRIVE / ${allocation.reserve}% RESERVE`);
  }

  function isSecondaryObjectiveComplete() {
    const batteryOne = getBatteryPercent(0);
    const batteryTwo = getBatteryPercent(1);
    if (state.level.number === 2) return Math.abs(batteryOne - batteryTwo) <= 12;
    if (state.level.number === 3) return state.strategy.pressureAvoidances >= 2;
    if (state.level.number === 4) return (batteryOne + batteryTwo) / 2 >= 40;
    if (state.level.number === 5) return batteryOne >= 25 && batteryTwo >= 25;
    return (batteryOne + batteryTwo) / 2 >= 70;
  }

  function finalizeStrategyScore(success) {
    if (state.strategy.finalized) return;
    state.strategy.secondaryCompleted = success && isSecondaryObjectiveComplete();
    if (success) {
      const averageReserve = (getBatteryPercent(0) + getBatteryPercent(1)) / 2;
      addStrategyPoints(Math.round(averageReserve * 0.75));
      addStrategyPoints(Math.min(100, Math.floor(state.strategy.circuitStableSeconds * 2)));
      if (state.strategy.secondaryCompleted) addStrategyPoints(100);
    }
    state.strategy.finalScore = state.strategy.score;
    state.strategy.finalized = true;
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
    if (!isChargerAvailable()) {
      notify("RECHARGE AVAILABLE ONLY AT EITHER RELAY STATION");
      return;
    }
    state.batteryCharging[index] = true;
    audio.play("charge");
    markPowerManaged();
    updateBatteryHud();
    updateBatterySystemHud();
    updateLevelHud();
    notify(`BATTERY 0${index + 1} CHARGING · ${batteryChargeRate}%/S`);
  }

  function cycleBatterySource() {
    if (state.phase !== "playing") return;
    const availableModes = [0];
    if (isBatteryAvailable(0)) availableModes.push(1);
    if (isBatteryAvailable(1)) availableModes.push(2);
    const currentModeIndex = availableModes.indexOf(state.batterySourceMode);
    state.batterySourceMode = availableModes[(currentModeIndex + 1) % availableModes.length];
    markPowerManaged();
    updateBatterySystemHud();
    updateLevelHud();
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
    if (target.startsWith("stationOneBrush") || target.startsWith("stationTwoBrush") ||
      target.startsWith("stationThreeBrush")) {
      const stationIndex = target.startsWith("stationOne") ? 0
        : target.startsWith("stationTwo") ? 1 : 2;
      const brushIndex = target.endsWith("One") ? 0 : 1;
      if (state.levelTwo.activeStation !== stationIndex) activateStation(stationIndex);
      if (state.levelTwo.activeStation === stationIndex) selectBrush(brushIndex);
      return;
    }
    if (target === "rotor" || target === "rotorTwo" || target === "rotorThree" ||
      target === "gearOne" || target === "gearTwo") {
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
      if (isRelayLevel() && state.levelTwo.activeStation > 0) {
        activateStation(0);
        return;
      }
      setCurrent(!state.current);
    } else if (target === "stationTwo") {
      if (state.levelTwo.activeStation === 0 ||
        state.level.number === 5 && state.levelTwo.activeStation !== 1) activateStation(1);
      else setCurrent(!state.current);
    } else if (target === "stationThree") {
      if (state.levelTwo.activeStation !== 2) activateStation(2);
      else setCurrent(!state.current);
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
    audio.play("ui");
    if (state.level.number === 2) state.levelTwo.powerManaged = true;
    if (state.level.number === 3) state.levelThree.powerManaged = true;
    if (state.level.number === 4) state.levelFour.powerManaged = true;
    if (state.level.number === 5) state.levelFive.powerManaged = true;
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
    startSelectedLevel(1);
    notify("ALIGN BRUSH 01 WITH BRUSH 02 TO RESTORE CURRENT");
  }

  function startSelectedLevel(levelNumber) {
    if (state.phase !== "title") return;
    if (!Number.isInteger(levelNumber) || levelNumber < 1 ||
      levelNumber > state.level.unlockedLevel) {
      notify("OPERATION LOCKED · COMPLETE THE PREVIOUS LEVEL FIRST");
      return;
    }
    state.level.number = levelNumber;
    saveData.currentLevel = levelNumber;
    saveData.resumeAvailable = true;
    restartGame();
  }

  function continueSavedGame() {
    if (state.phase !== "title" || !saveData.resumeAvailable) return;
    startSelectedLevel(saveData.currentLevel);
    notify(`CONTINUING FROM LEVEL 0${saveData.currentLevel}`);
  }

  function returnToMenu(viewName = "home") {
    state.phase = "title";
    state.keys.clear();
    ui.pause.hidden = true;
    ui.result.hidden = true;
    ui.result.classList.remove("failure", "final-victory");
    ui.title.classList.remove("dismissed");
    ui.continue.querySelector("span").textContent = "CONTINUE";
    ui.restartLevel.hidden = false;
    saveGameData();
    setMenuView(viewName);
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
    updateInteractionHud();
  }

  function restartGame() {
    resetLevelProgress();
    resetStrategyState();
    state.phase = "playing";
    state.batteries = [true, true];
    state.batteryEnergy = state.level.number === 5
      ? [88, 78]
      : state.level.number === 4
      ? [94, 88]
      : state.level.number === 3
        ? [88, 80]
        : state.level.number === 2 ? [78, 62] : state.batteryCapacity.slice();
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
    state.batteryStats.powerDemand = 0;
    state.batteryStats.allocatedPower = 60;
    state.batteryStats.powerShortage = false;
    state.highDrainWarning = false;
    state.rapidDrainWarning = false;
    state.current = false;
    state.levelFour = createLevelFourState();
    state.levelFive = createLevelFiveState();
    if (isRelayLevel()) initializeLevelTwoState();
    else resetBrushContacts();
    state.levelThree = {
      stage: 0,
      elapsed: 0,
      timeRemaining: 360,
      objectiveHold: 0,
      objectiveDuration: 6,
      depletionTimer: 0,
      hazardTimer: 11,
      hazardWarning: false,
      hazardPulse: 0,
      reachedWarningDepth: false,
      returnedToSafeDepth: false,
      reachedCriticalDepth: false,
      returnedFromCriticalDepth: false,
      powerManaged: false,
      tutorialTimer: 0
    };
    rebuildCollisionWorld();
    configureThreatSystem(true);
    state.electrical.flowOffset = 0;
    state.rotorAngle = 0;
    state.rotorRpm = 0;
    state.rotorTargetRpm = state.level.number >= 4 ? 150 : 120;
    state.selectedRotorComponent = null;
    state.selectedBrush = null;
    state.keys.clear();
    state.player.x = getPlayerSpawnX();
    state.player.y = getPlayerSpawnY();
    state.player.vx = 0;
    state.player.vy = 0;
    state.player.walkPhase = 0;
    state.player.bubbleTimer = 0;
    state.player.dashTimer = 0;
    state.player.dashCooldown = 0;
    state.player.dashX = 0;
    state.player.dashY = 0;
    state.player.dashCostPending = 0;
    state.depth.progress = 0;
    state.depth.pressure = baselinePressureMpa +
      (state.level.number === 5 ? 32
        : state.level.number === 4 ? 19.2
        : state.level.number === 3 ? 10.8 : state.level.number === 2 ? 5.4 : 0);
    state.depth.meters = baselineDepthMeters +
      (state.level.number === 5 ? 3200
        : state.level.number === 4 ? 1920
        : state.level.number === 3 ? 1080 : state.level.number === 2 ? 540 : 0);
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
    ui.result.classList.remove("final-victory");
    saveData.currentLevel = state.level.number;
    saveData.resumeAvailable = true;
    saveGameData();
    updateHud();
    updateInteractionHud();
    notify("SYSTEM REINITIALIZED · ALIGN BRUSH CONTACTS");
  }

  function startLevelTwo() {
    if (state.phase !== "complete" || state.level.number !== 1 ||
      state.level.unlockedLevel < 2) return;
    state.level.number = 2;
    restartGame();
    notify("LEVEL 02 · DUAL BATTERY CHALLENGE");
  }

  function startLevelThree() {
    if (state.phase !== "complete" || state.level.number !== 2 ||
      state.level.unlockedLevel < 3) return;
    state.level.number = 3;
    restartGame();
    notify("LEVEL 03 · CRUSHING DEPTH · PRESSURE WINDOW 06:00");
  }

  function startLevelFour() {
    if (state.phase !== "complete" || state.level.number !== 3 ||
      state.level.unlockedLevel < 4) return;
    state.level.number = 4;
    restartGame();
    notify("LEVEL 04 · ROTOR OVERDRIVE · POWER FACILITY ONLINE");
  }

  function startLevelFive() {
    if (state.phase !== "complete" || state.level.number !== 4 ||
      state.level.unlockedLevel < 5) return;
    state.level.number = 5;
    restartGame();
    notify("LEVEL 05 · ABYSSAL MASTERMIND · MASTER INTERLOCKS ONLINE");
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
      updateThreatSystem(delta);
      updateBrushMotion(delta);
      const previousSupply = state.electrical.supplyAvailable;
      const previousCurrent = state.electrical.flowing;
      updateBatterySystem(delta);
      syncElectricalSystem(delta);
      if (previousSupply !== state.electrical.supplyAvailable ||
        previousCurrent !== state.electrical.flowing) {
        updateHud();
      }
      if (state.level.number === 4) {
        updateLevelFourRotors(delta);
      } else if (state.level.number === 5) {
        updateLevelFiveRotors(delta);
      } else {
        const targetRpm = isCurrentFlowing()
          ? state.rotorTargetRpm * getStrategicPowerOutputFactor() : 0;
        const response = targetRpm > state.rotorRpm ? 2.4 : 5.2;
        state.rotorRpm += (targetRpm - state.rotorRpm) * (1 - Math.exp(-response * delta));
        state.rotorAngle = (state.rotorAngle + state.rotorRpm * (Math.PI * 2 / 60) * delta) % (Math.PI * 2);
      }
      updateContactSparks(delta);
      if (state.level.number === 3) updateLevelThree(delta);
      else if (state.level.number === 4) updateLevelFour(delta);
      else if (state.level.number === 5) updateLevelFive(delta);
      else if (state.level.number === 2) updateLevelTwo(delta);
      else updateLevelOne(delta);
    }
    audio.update(delta);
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
      updateDashHud();
    }
  });

  ui.start.addEventListener("click", startGame);
  ui.continueGame.addEventListener("click", continueSavedGame);
  ui.levelSelectButton.addEventListener("click", () => setMenuView("levels"));
  ui.settingsButton.addEventListener("click", () => setMenuView("settings"));
  ui.helpButton.addEventListener("click", () => setMenuView("help"));
  ui.menuBackButtons.forEach((button) => {
    button.addEventListener("click", () => setMenuView("home"));
  });
  const volumeControls = [
    { input: ui.masterVolume, output: ui.masterVolumeValue, setting: "masterVolume" },
    { input: ui.musicVolume, output: ui.musicVolumeValue, setting: "musicVolume" },
    { input: ui.sfxVolume, output: ui.sfxVolumeValue, setting: "sfxVolume" }
  ];
  volumeControls.forEach(({ input, output, setting }) => {
    input.addEventListener("input", () => {
      saveData.settings[setting] = normalizeVolume(Number(input.value), 0);
      output.value = `${saveData.settings[setting]}%`;
      audio.applySettings();
    });
    input.addEventListener("change", saveGameData);
  });
  ui.muteAudio.addEventListener("change", () => {
    saveData.settings.muted = ui.muteAudio.checked;
    audio.applySettings();
    saveGameData();
  });
  ui.visualEffects.addEventListener("change", () => {
    saveData.settings.visualEffects = ui.visualEffects.checked;
    saveGameData();
  });
  ui.reducedVisualEffects.addEventListener("change", () => {
    saveData.settings.reducedVisualEffects = ui.reducedVisualEffects.checked;
    saveGameData();
  });
  ui.reducedMotion.addEventListener("change", () => {
    applyReducedMotionSetting(ui.reducedMotion.checked);
    saveGameData();
  });
  document.addEventListener("pointerdown", () => audio.unlock());
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest("button");
    if (button && button.closest("#title-screen, #pause-screen, #level-result-screen")) {
      audio.play("ui");
    }
  });
  ui.resume.addEventListener("click", pauseGame);
  ui.pauseRestart.addEventListener("click", restartGame);
  ui.pauseLevels.addEventListener("click", () => returnToMenu("levels"));
  ui.pauseMenu.addEventListener("click", () => returnToMenu());
  ui.pauseButton.addEventListener("click", pauseGame);
  ui.restart.addEventListener("click", restartGame);
  ui.tutorialNext.addEventListener("click", advanceTutorial);
  ui.continue.addEventListener("click", () => {
    if (state.phase === "failed") {
      restartGame();
      return;
    }
    if (state.phase !== "complete") return;
    if (state.level.number === 1) startLevelTwo();
    else if (state.level.number === 2) startLevelThree();
    else if (state.level.number === 3) startLevelFour();
    else if (state.level.number === 4) startLevelFive();
    else {
      returnToMenu();
    }
  });
  ui.dashControl.addEventListener("click", tryDash);
  ui.overdriveControl.addEventListener("click", () =>
    setLevelFourOverdrive(!state.levelFour.overdriveActive)
  );
  ui.levelFiveOverdriveControl.addEventListener("click", () =>
    setLevelFiveOverdrive(!state.levelFive.overdriveActive)
  );
  ui.restartLevel.addEventListener("click", restartGame);
  ui.resultLevels.addEventListener("click", () => returnToMenu("levels"));
  ui.resultMenu.addEventListener("click", () => returnToMenu());
  ui.batteryOne.addEventListener("click", () => toggleBattery(0));
  ui.batteryTwo.addEventListener("click", () => toggleBattery(1));
  ui.batteryChargeButtons.forEach((button, index) => {
    button.addEventListener("click", () => toggleBatteryCharging(index));
  });
  ui.powerSourceControl.addEventListener("click", cycleBatterySource);
  ui.powerAllocationControl.addEventListener("click", cyclePowerAllocation);
  ui.current.addEventListener("click", () => setCurrent(!state.current));
  ui.brushCounterclockwise.addEventListener("click", () => rotateSelectedBrush(-1));
  ui.brushClockwise.addEventListener("click", () => rotateSelectedBrush(1));
  ui.rotorSpeedDown.addEventListener("click", () => adjustRotorTarget(-1));
  ui.rotorSpeedUp.addEventListener("click", () => adjustRotorTarget(1));

  window.addEventListener("keydown", (event) => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    audio.unlock();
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
    } else if (key === "g" && state.phase === "playing") {
      cyclePowerAllocation();
    } else if (key === "shift" && state.phase === "playing") {
      tryDash();
    } else if (key === "o" && state.phase === "playing" && state.level.number === 4) {
      setLevelFourOverdrive(!state.levelFour.overdriveActive);
    } else if (key === "o" && state.phase === "playing" && state.level.number === 5) {
      setLevelFiveOverdrive(!state.levelFive.overdriveActive);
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
    } else if (key === "e" && state.phase === "playing" &&
      isRelayLevel() && (state.levelTwo.activeStation === 0 ||
        state.level.number === 5 && state.levelTwo.activeStation !== 1) &&
      isPlayerNear("stationTwo")) {
      interactWithTarget("stationTwo");
    } else if (key === "e" && state.phase === "playing" &&
      state.level.number === 5 && state.levelTwo.activeStation !== 2 &&
      isPlayerNear("stationThree")) {
      interactWithTarget("stationThree");
    } else if (key === "e" && state.phase === "playing" &&
      isRelayLevel() && state.levelTwo.activeStation > 0 &&
      isPlayerNear("commutator")) {
      interactWithTarget("commutator");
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

  applySettingsToControls();
  loadGameData();
  setMenuView("home");
  syncElectricalSystem();
  resize();
  updateHud();
  window.requestAnimationFrame(frame);
})();
