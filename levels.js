// KINETIC - 2D Physics Puzzle Levels
// World dimensions: 960 x 540

const LEVELS = [
  {
    id: 1,
    name: "First Impulse",
    theme: { accent: "#38bdf8", grid: "rgba(56,189,248,0.06)" },
    par: 1,
    spawn: { x: 130, y: 390, r: 14 },
    goal: { x: 820, y: 390, r: 28 },
    maxPower: 900,
    platforms: [
      { x: 40, y: 430, w: 220, h: 24, angle: 0, type: "solid" },
      { x: 350, y: 410, w: 180, h: 20, angle: -0.18, type: "solid" },
      { x: 640, y: 430, w: 270, h: 24, angle: 0, type: "solid" },
      { x: 440, y: 490, w: 960, h: 100, angle: 0, type: "hazard" }
    ],
    bumpers: [
      { x: 520, y: 230, r: 26, bounce: 1.15 }
    ],
    stars: [
      { x: 320, y: 270, r: 12 },
      { x: 520, y: 165, r: 12 },
      { x: 710, y: 300, r: 12 }
    ],
    breakables: [],
    moving: [],
    wells: [],
    teleporters: []
  },
  {
    id: 2,
    name: "Dual Towers",
    theme: { accent: "#f59e0b", grid: "rgba(245,158,11,0.06)" },
    par: 2,
    spawn: { x: 150, y: 390, r: 14 },
    goal: { x: 810, y: 390, r: 28 },
    maxPower: 900,
    towers: [
      { id: 1, x: 150, baseY: 430, towerHeight: 155, targetWind: 11.0, tolerance: 1.5, targetAngleDeg: -15, angleToleranceDeg: 8, controls: "WASD" },
      { id: 2, x: 810, baseY: 430, towerHeight: 155, targetWind: 14.0, tolerance: 1.5, targetAngleDeg: 20, angleToleranceDeg: 8, controls: "ARROWS" }
    ],
    lanes: [
      { id: "north", label: "NORTH LANE", y: 185, color: "#38bdf8", points: [[210, 275], [340, 185], [620, 185], [750, 275]] },
      { id: "south", label: "SOUTH LANE", y: 365, color: "#f59e0b", points: [[210, 275], [340, 365], [620, 365], [750, 275]] }
    ],
    pathways: [
      { from: [480, 185], to: [480, 365], type: "crosslink", label: "LINK" }
    ],
    thermalCycle: {
      enabled: true,
      periodSec: 12,
      minTempC: 20,
      maxTempC: 92,
      expansionThresholdC: 68,
      contractionThresholdC: 35,
      safeRange: [38, 65]
    },
    timeLimitSec: 90,
    completionConditions: {
      requireAllTowers: true,
      requireSafeThermalRange: true,
      requireBothAnglesAligned: true,
      holdDurationSec: 3.0
    },
    platforms: [
      { x: 40, y: 430, w: 220, h: 24, angle: 0, type: "solid" },
      { x: 700, y: 430, w: 220, h: 24, angle: 0, type: "solid" }
    ],
    bumpers: [],
    stars: [
      { x: 320, y: 240, r: 12 },
      { x: 480, y: 180, r: 12 },
      { x: 640, y: 240, r: 12 }
    ],
    breakables: [],
    moving: [],
    wells: [],
    teleporters: []
  },
  {
    id: 3,
    name: "Thermal Laboratory",
    theme: { accent: "#f43f5e", grid: "rgba(244,63,94,0.06)" },
    par: 3,
    spawn: { x: 110, y: 390, r: 14 },
    goal: { x: 850, y: 200, r: 28 },
    maxPower: 950,
    temperatureZones: [
      { id: "cold", x: 160, y: 280, w: 220, h: 200, tempC: 18, color: "rgba(56,189,248,0.16)" },
      { id: "warm", x: 400, y: 220, w: 220, h: 240, tempC: 55, color: "rgba(245,158,11,0.16)" },
      { id: "hot",  x: 640, y: 140, w: 240, h: 260, tempC: 88, color: "rgba(244,63,94,0.18)" }
    ],
    thermalPlatforms: [
      { id: "tp1", x: 260, y: 360, baseW: 110, h: 18, minScale: 0.7, maxScale: 1.35, cycleSec: 6, mode: "expand" },
      { id: "tp2", x: 510, y: 290, baseW: 120, h: 18, minScale: 0.65, maxScale: 1.3, cycleSec: 5, mode: "contract" },
      { id: "tp3", x: 740, y: 230, baseW: 100, h: 18, minScale: 0.75, maxScale: 1.4, cycleSec: 7, mode: "expand" }
    ],
    thermalPuzzles: [
      { zone: "cold", targetWind: 9.5, targetAngleDeg: -10, tolerance: 1.5, status: "CRYOGENIC LOCK" },
      { zone: "warm", targetWind: 13.0, targetAngleDeg: 0, tolerance: 1.2, status: "THERMAL EQUILIBRIUM" },
      { zone: "hot",  targetWind: 16.5, targetAngleDeg: 18, tolerance: 1.0, status: "OVERHEAT OVERRIDE" }
    ],
    towers: [
      { id: 1, x: 160, baseY: 430, towerHeight: 150, targetWind: 9.5,  tolerance: 1.5, targetAngleDeg: -10, gaugeLabel: "G1-COLD" },
      { id: 2, x: 480, baseY: 430, towerHeight: 170, targetWind: 13.0, tolerance: 1.2, targetAngleDeg: 0,   gaugeLabel: "G2-WARM" },
      { id: 3, x: 800, baseY: 430, towerHeight: 150, targetWind: 16.5, tolerance: 1.0, targetAngleDeg: 18,  gaugeLabel: "G3-HOT" }
    ],
    simultaneousCalibration: true,
    containmentRings: [
      { id: "ringA", x: 260, y: 260, r: 70, requires: ["G1-COLD"], linkedTo: ["ringB"] },
      { id: "ringB", x: 480, y: 220, r: 80, requires: ["G1-COLD", "G2-WARM"], linkedTo: ["ringA", "ringC"] },
      { id: "ringC", x: 700, y: 260, r: 70, requires: ["G2-WARM", "G3-HOT"], linkedTo: ["ringB"] }
    ],
    alignmentPoints: [
      { id: "ap1", ringId: "ringA", angleDeg: -10, toleranceDeg: 8 },
      { id: "ap2", ringId: "ringB", angleDeg: 0,   toleranceDeg: 6 },
      { id: "ap3", ringId: "ringC", angleDeg: 18,  toleranceDeg: 6 }
    ],
    alternativePathways: [
      { id: "upperArc", from: "ringA", to: "ringC", via: [480, 120], accessCondition: "tempC < 70" },
      { id: "lowerBridge", from: "ringA", to: "ringC", via: [480, 355], accessCondition: "G2-WARM === locked" }
    ],
    thermalCycle: {
      enabled: true,
      periodSec: 9,
      minTempC: 15,
      maxTempC: 96,
      safeRange: [30, 72]
    },
    timeLimitSec: 120,
    completionConditions: {
      requireAllTowers: true,
      requireAllRingsUnlocked: true,
      requireSimultaneousHoldSec: 4.0,
      victoryTitle: "LEVEL 3 COMPLETE — THERMAL LAB MASTERED"
    },
    platforms: [
      { x: 40, y: 430, w: 160, h: 24, angle: 0, type: "solid" },
      { x: 790, y: 240, w: 140, h: 22, angle: 0, type: "solid" }
    ],
    bumpers: [],
    stars: [
      { x: 280, y: 290, r: 12 },
      { x: 510, y: 220, r: 12 },
      { x: 740, y: 160, r: 12 }
    ],
    breakables: [],
    moving: [],
    wells: [],
    teleporters: []
  }
];
