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
  }
];
