# Development Log — KINETIC (2D Physics Puzzle)

5 playable levels × 5 development phases × 5 short instructions = 25 meaningful Git commits.

---

## Level 1: First Impulse

### Phase 1: Project Structure & Initial Screen
1. Create the project folder structure.
2. Setup HTML, CSS, and JavaScript files (`index.html`, `styles.css`, `game.js`, `levels.js`).
3. Create the main game canvas (960×540).
4. Add the game title (`KINETIC`) and lab-grid background.
5. Establish the initial game screen overlay with play button.

### Phase 2: Anemometer Tower & Rotor Cups
1. Create the anemometer tower with tapered truss legs and base plate.
2. Add 3 rotating rotor cups mounted on radial arms.
3. Implement rotor angle controls (`A`/`D` or `←`/`→`) and speed controls (`W`/`S` or `↑`/`↓`).
4. Add smooth rotation animation with interpolated angular velocity.
5. Add live RPM and angle readout to test rotor movement.

### Phase 3: Windspeed Gauges & Calculations
1. Create windspeed dial gauge panel with arc, ticks, and needle.
2. Display current wind readings in m/s and RPM.
3. Add target wind speed zone (`12.0 ± 1.5 m/s`) on the gauge.
4. Connect rotor tilt angle and angular velocity directly to gauge readings.
5. Verify live gauge calculations with a target match status indicator.

### Phase 4: Temperature, Containment Ring & Calibration
1. Add live temperature indicator bar reacting to rotor speed (°C).
2. Create pulsing energy containment ring in the center arena.
3. Add rotor alignment objectives (`0° ± 10°`).
4. Display live calibration progress arc (0–100%) when wind and alignment match.
5. Verify puzzle interactions with thermal warnings and lock-in states.

### Phase 5: Finish Point, Equalization & Completion Screen
1. Create the Level 1 finish point beacon on the canvas.
2. Add gauge equalization detection (windspeed, alignment, and thermal stability).
3. Wire up the level completion overlay screen (`#overlay-win`).
4. Calculate and display the final score, stars, time, and temperature.
5. Add reset (`R`) and replay handlers to test the complete Level 1 loop.

---

## Level 2: Dual Towers

### Phase 1 (Phase 6): Second Anemometer Tower & Independent Controls
1. Create a second anemometer tower on the right side of the arena.
2. Add independent rotor controls (Tower 1: `W/S/A/D`, Tower 2: `Arrow Keys`).
3. Create separate windspeed gauges for Tower 1 and Tower 2.
4. Position both towers symmetrically in the 960×540 arena.
5. Add dual-tower status telemetry to verify independent interactions.

### Phase 2 (Phase 7): Split Containment Lanes & Pathways
1. Create split containment lanes (`north` and `south`) between the dual towers.
2. Add an interconnected vertical crosslink pathway at the arena midpoint.
3. Implement lane navigation coordinates and pathway traversal markers.
4. Add directional route indicators with color-coded lane labels.
5. Verify pathway movement data structure for Level 2 navigation.

### Phase 3 (Phase 8): Independent Rotor Angle Targets & Calibration
1. Add different rotor angle targets (`-15° ± 8°` for Tower 1, `+20° ± 8°` for Tower 2).
2. Implement independent calibration tolerances per tower.
3. Display individual rotor angles alongside target windows.
4. Add per-tower calibration status and lock-in indicators.
5. Verify valid dual-rotor angle combinations for Level 2.

### Phase 4 (Phase 9): Temperature Cycles & Thermal Mechanics
1. Create periodic temperature cycles (`12s` cycle period, `20°C–92°C`).
2. Add expansion (`>= 68°C`) and contraction (`<= 35°C`) thermal phases.
3. Animate smooth sinusoidal temperature transitions across the cycle.
4. Connect safe thermal range (`38°C–65°C`) to Level 2 puzzle calibration conditions.
5. Verify thermal expansion and contraction mechanics.

### Phase 5 (Phase 10): Dual Tower Challenge, Timer & Completion
1. Combine both tower challenges into one unified Level 2 objective.
2. Add multiple gauge equalization objectives across Tower 1 and Tower 2.
3. Introduce a 90-second level countdown timer (`timeLimitSec: 90`).
4. Define Level 2 completion conditions (all towers aligned + safe thermal range held for 3s).
5. Verify complete Level 2 configuration and progression readiness.

---

## Level 3: Thermal Laboratory

### Phase 1 (Phase 11): Thermal Lab, Zones & Expanding Platforms
1. Create the Level 3 **Thermal Laboratory** theme and arena layout.
2. Add three temperature zones (`cold: 18°C`, `warm: 55°C`, `hot: 88°C`).
3. Design expanding thermal platforms (`tp1`, `tp3`) with scale bounds.
4. Add contracting platform animation parameters (`tp2`, `cycleSec: 5`).
5. Verify thermal environment configuration in `levels.js`.

### Phase 2 (Phase 12): Temperature-Based Puzzles & Dynamic Targets
1. Add temperature-based puzzle definitions (`thermalPuzzles`) for each zone.
2. Dynamically shift target windspeed (`9.5`, `13.0`, `16.5 m/s`) based on temperature.
3. Adjust rotor angle calibration conditions (`-10°`, `0°`, `+18°`) per thermal state.
4. Define thermal status indicator labels (`CRYOGENIC LOCK`, `THERMAL EQUILIBRIUM`, `OVERHEAT OVERRIDE`).
5. Verify temperature-to-target interaction rules.

### Phase 3 (Phase 13): Triple Towers & Simultaneous Equalization
1. Add 3 anemometer towers positioned across the cold, warm, and hot zones.
2. Create dedicated windspeed gauge definitions (`G1-COLD`, `G2-WARM`, `G3-HOT`).
3. Enable `simultaneousCalibration: true` requiring all towers aligned together.
4. Display all target windspeed and angle readings across the 3 gauges.
5. Verify triple-gauge equalization data rules.

### Phase 4 (Phase 14): Interconnected Containment Rings & Navigation
1. Create 3 interconnected containment rings (`ringA`, `ringB`, `ringC`).
2. Add multiple rotor alignment points (`ap1`, `ap2`, `ap3`) linked to each ring.
3. Design alternative pathways (`upperArc` and `lowerBridge`) bypassing the center ring.
4. Add ring access conditions tied to gauge locks and thermal safety (`tempC < 70`).
5. Verify containment ring navigation graph in `levels.js`.

### Phase 5 (Phase 15): Thermal Integration & Level 3 Victory
1. Combine all thermal zones, expanding platforms, and containment rings.
2. Add multiple simultaneous calibration objectives across all 3 towers.
3. Introduce faster temperature cycles (`9s` period, `15°C–96°C`).
4. Configure the Level 3 victory screen title and `4.0s` hold condition.
5. Verify complete Level 3 configuration and progression readiness.
