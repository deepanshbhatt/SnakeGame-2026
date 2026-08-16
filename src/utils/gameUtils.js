import { GRID_SIZE, FOOD_SPAWN_MIN, FOOD_SPAWN_MAX } from './gameConstants';

/**
 * Same rule as the original isCollide(): self-overlap, or head outside
 * the 1..GRID_SIZE-1 playable range.
 */
export function checkCollision(head, body) {
  for (let i = 1; i < body.length; i++) {
    if (body[i].x === head.x && body[i].y === head.y) return true;
  }
  if (head.x >= GRID_SIZE || head.x <= 0 || head.y >= GRID_SIZE || head.y <= 0) {
    return true;
  }
  return false;
}

function randomFoodPosition() {
  const x = Math.round(FOOD_SPAWN_MIN + (FOOD_SPAWN_MAX - FOOD_SPAWN_MIN) * Math.random());
  const y = Math.round(FOOD_SPAWN_MIN + (FOOD_SPAWN_MAX - FOOD_SPAWN_MIN) * Math.random());
  return { x, y };
}

/**
 * Bug fix vs. the original: food could previously spawn on top of the
 * snake's own body (no check existed). This retries within the same
 * range until it finds a free cell, bounded so it can never hang.
 */
export function getNextFoodPosition(snake) {
  let position = randomFoodPosition();
  let attempts = 0;
  while (snake.some((seg) => seg.x === position.x && seg.y === position.y) && attempts < 50) {
    position = randomFoodPosition();
    attempts += 1;
  }
  return position;
}

/**
 * Direct port of the original movement/growth algorithm:
 *  - if the head is on the food, unshift a new head one step ahead
 *    (this is how growth happens) and pick new food
 *  - then shift every segment forward from the tail up to index 1
 *  - then advance index 0 by `direction`
 * This exact order (including the "double-advance on the eating tick")
 * is preserved from the source so gameplay feel is unchanged.
 */
export function advanceSnake(snake, food, direction) {
  const head = snake[0];
  const nextSnake = snake.map((seg) => ({ ...seg }));
  let nextFood = food;
  let ateFood = false;

  if (head.x === food.x && head.y === food.y) {
    ateFood = true;
    const newHead = { x: head.x + direction.x, y: head.y + direction.y };
    nextSnake.unshift(newHead);
    nextFood = getNextFoodPosition(nextSnake);
  }

  for (let i = nextSnake.length - 2; i >= 0; i--) {
    nextSnake[i + 1] = { ...nextSnake[i] };
  }
  nextSnake[0] = { x: nextSnake[0].x + direction.x, y: nextSnake[0].y + direction.y };

  return { snake: nextSnake, food: nextFood, ateFood };
}
