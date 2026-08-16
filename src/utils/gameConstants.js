// Mirrors the original vanilla-JS game's constants exactly, so the
// gameplay feel (grid size, starting positions, speed) is unchanged.

export const GRID_SIZE = 18;

// Frame-rate limiter used by the original main() loop (ticks per second).
export const SPEED = 19;

export const INITIAL_SNAKE = [{ x: 13, y: 15 }];
export const INITIAL_FOOD = { x: 6, y: 7 };

// Original food-spawn random range.
export const FOOD_SPAWN_MIN = 2;
export const FOOD_SPAWN_MAX = 16;

export const HISCORE_STORAGE_KEY = 'hiscore';

// Keyboard bindings. Arrow keys match the original; WASD is an explicit,
// additive convenience (does not change existing arrow-key behavior).
export const DIRECTIONS = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  w: { x: 0, y: -1 },
  W: { x: 0, y: -1 },
  s: { x: 0, y: 1 },
  S: { x: 0, y: 1 },
  a: { x: -1, y: 0 },
  A: { x: -1, y: 0 },
  d: { x: 1, y: 0 },
  D: { x: 1, y: 0 },
};

export const SOUND_SOURCES = {
  food: '/assets/sounds/food.mp3',
  gameOver: '/assets/sounds/gameover.mp3',
  move: '/assets/sounds/move.mp3',
  music: '/assets/sounds/music.mp3',
};
