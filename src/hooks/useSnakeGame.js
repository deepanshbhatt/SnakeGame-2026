import { useCallback, useEffect, useRef, useState } from 'react';
import {
  GRID_SIZE,
  SPEED,
  INITIAL_SNAKE,
  INITIAL_FOOD,
  HISCORE_STORAGE_KEY,
  DIRECTIONS,
  SOUND_SOURCES,
} from '../utils/gameConstants';
import { checkCollision, advanceSnake } from '../utils/gameUtils';

export function useSnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState(INITIAL_FOOD);
  const [score, setScore] = useState(0);
  const [hiscore, setHiscore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // Mutable game state lives in refs so the rAF loop always reads the
  // latest values without needing to restart on every state change
  // (avoids stale closures without creating a new interval per tick).
  const snakeRef = useRef(snake);
  const foodRef = useRef(food);
  const directionRef = useRef({ x: 0, y: 0 });
  const scoreRef = useRef(0);
  const hiscoreRef = useRef(0);
  const gameOverRef = useRef(false);
  const lastPaintTimeRef = useRef(0);
  const rafRef = useRef(null);
  const soundsRef = useRef({});
  const musicStartedRef = useRef(false);

  // Create the Audio objects once.
  useEffect(() => {
    const sounds = {
      food: new Audio(SOUND_SOURCES.food),
      gameOver: new Audio(SOUND_SOURCES.gameOver),
      move: new Audio(SOUND_SOURCES.move),
      music: new Audio(SOUND_SOURCES.music),
    };
    sounds.music.loop = true;
    soundsRef.current = sounds;
    return () => {
      Object.values(sounds).forEach((audio) => audio.pause());
    };
  }, []);

  // Load high score from localStorage (same key/shape as the original).
  useEffect(() => {
    const stored = localStorage.getItem(HISCORE_STORAGE_KEY);
    if (stored === null) {
      localStorage.setItem(HISCORE_STORAGE_KEY, JSON.stringify(0));
    } else {
      const parsed = JSON.parse(stored);
      hiscoreRef.current = parsed;
      setHiscore(parsed);
    }
  }, []);

  const playSound = useCallback((name) => {
    const audio = soundsRef.current[name];
    if (!audio) return;
    try {
      audio.currentTime = 0;
      // A sound failing to play (autoplay restriction, missing file,
      // unsupported format) should never crash the game.
      audio.play().catch(() => {});
    } catch {
      // Same reasoning as above — swallow and continue.
    }
  }, []);

  const resetRound = useCallback(() => {
    snakeRef.current = INITIAL_SNAKE;
    foodRef.current = INITIAL_FOOD;
    scoreRef.current = 0;
    gameOverRef.current = false;
    setSnake(INITIAL_SNAKE);
    setFood(INITIAL_FOOD);
    setScore(0);
    setIsGameOver(false);
  }, []);

  const tick = useCallback(() => {
    if (gameOverRef.current) return;

    const currentSnake = snakeRef.current;
    const currentFood = foodRef.current;
    const direction = directionRef.current;
    const head = currentSnake[0];

    if (checkCollision(head, currentSnake)) {
      gameOverRef.current = true;
      directionRef.current = { x: 0, y: 0 };
      playSound('gameOver');
      soundsRef.current.music?.pause();
      setIsGameOver(true);
      return;
    }

    const result = advanceSnake(currentSnake, currentFood, direction);
    snakeRef.current = result.snake;
    foodRef.current = result.food;
    setSnake(result.snake);
    setFood(result.food);

    if (result.ateFood) {
      playSound('food');
      const newScore = scoreRef.current + 1;
      scoreRef.current = newScore;
      setScore(newScore);
      if (newScore > hiscoreRef.current) {
        hiscoreRef.current = newScore;
        setHiscore(newScore);
        localStorage.setItem(HISCORE_STORAGE_KEY, JSON.stringify(newScore));
      }
    }
  }, [playSound]);

  // Single persistent rAF loop for the lifetime of the component — never
  // torn down and recreated per game, so it can't duplicate itself.
  useEffect(() => {
    const loop = (ctime) => {
      rafRef.current = requestAnimationFrame(loop);
      if ((ctime - lastPaintTimeRef.current) / 1000 < 1 / SPEED) {
        return;
      }
      lastPaintTimeRef.current = ctime;
      tick();
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [tick]);

  const handleDirectionInput = useCallback(
    (nextDirection) => {
      if (!nextDirection) return;

      // Browsers block autoplay before a user gesture; the first real
      // direction input is that gesture, so start the music here.
      if (!musicStartedRef.current) {
        musicStartedRef.current = true;
        playSound('music');
      }

      if (gameOverRef.current) {
        resetRound();
      }

      setHasStarted(true);
      playSound('move');
      directionRef.current = nextDirection;
    },
    [playSound, resetRound]
  );

  // Keyboard controls. Only recognized movement keys act on the game —
  // unlike the original, unrelated keys (Tab, Shift, etc.) are ignored
  // instead of silently forcing the snake to move down, which was both
  // a gameplay bug and a keyboard-accessibility problem.
  useEffect(() => {
    const handleKeyDown = (e) => {
      const mapped = DIRECTIONS[e.key];
      if (!mapped) return;
      handleDirectionInput(mapped);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleDirectionInput]);

  return {
    snake,
    food,
    score,
    hiscore,
    isGameOver,
    hasStarted,
    gridSize: GRID_SIZE,
    setDirection: handleDirectionInput,
  };
}
