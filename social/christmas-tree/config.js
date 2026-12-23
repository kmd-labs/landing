/**
 * Every knob of the Christmas-tree animation.
 *
 * Times are fractions of one loop (0..1), so changing `durationSec` never breaks the loop.
 * Distances are in design pixels of a `width` x `height` canvas.
 */
export const CONFIG = {
  // Output
  width: 1080,
  height: 1350,
  durationSec: 5,
  fps: 25, // GIF delays are whole centiseconds: use 10, 20, 25 or 50 for an exact duration
  seed: 24, // Same seed = same tree
  startOffset: 0, // Which moment of the loop is the first frame (0 = the tree starts drawing)

  // Lines
  windLines: 95, // Wind lines (orange) that sweep in and become boughs
  waterLines: 65, // Water lines (blue) that spiral in along the surface and climb the trunk
  ambientLines: 46, // Background wind lines that never touch the tree
  lineDecay: 420, // Length of the fading trail behind a line's head; lower = faster decay
  lineWidth: 2.1,
  lineSpeed: 2300, // Speed of incoming lines, px per loop
  headRadius: 3.1, // Dot at the front of each moving line
  windSwirl: 0.85, // Turns the wind makes around the tree before landing
  waterSwirl: 0.8, // Turns the water makes around the trunk before climbing
  ambientAlpha: 0.5,

  // Timeline
  drawStart: 0.05, // First bough starts drawing
  drawEnd: 0.52, // Last bough (the top) starts drawing
  boughDraw: 0.13, // Time one bough takes to draw
  releaseStart: 0.77, // Tree starts blowing away, from the bottom up
  releaseEnd: 0.89,
  releaseTime: 0.08, // Time one bough takes to let go
  blowAway: 430, // How far released lines travel, px

  // Tree
  treeHeight: 960,
  treeRadius: 365,
  treeBaseY: 1165, // Ground level at the trunk
  trunkClear: 0.135, // Bare trunk below the lowest boughs, share of tree height
  boughs: 150,
  twigsPerBough: 21,
  twigLength: 0.4, // Relative to the bough length
  droop: 0.36, // How much boughs sag
  tipLift: 0.3, // How much bough tips curl back up
  irregularity: 0.17, // 0 = perfect cone
  treeAlpha: 0.86,
  shimmer: 0.75, // Light that keeps flowing along the boughs, 0 = off
  shimmerCycles: 2, // Whole number, or the loop will jump
  cameraTilt: 0.25, // Radians above the horizon

  // Lights and star
  lights: 46,
  lightRadius: 5,
  starRadius: 54,

  // Water surface
  ripples: 9,
  rippleRadius: 520,

  // Colours: hero dark theme + the hero's velocity ramp (vortex-canvas.component.ts)
  background: '#0d0d0d',
  graticule: 'rgba(255, 255, 255, 0.11)',
  graticuleStep: 135,
  accent: [240, 140, 20],
  ramp: [
    { speed: 0.5, rgb: [30, 58, 138] },
    { speed: 1.1, rgb: [37, 99, 235] },
    { speed: 1.8, rgb: [14, 165, 233] },
    { speed: 2.4, rgb: [16, 185, 129] },
    { speed: 3.0, rgb: [234, 179, 8] },
    { speed: 3.8, rgb: [211, 116, 0] }
  ],

  // Logo
  logoWidth: 190,
  logoMargin: 64
};
