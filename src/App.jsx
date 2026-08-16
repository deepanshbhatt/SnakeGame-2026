import GameBoard from './components/GameBoard';
import ScoreBoard from './components/ScoreBoard';
import GameOver from './components/GameOver';
import MobileControls from './components/MobileControls';
import { useSnakeGame } from './hooks/useSnakeGame';
import { DIRECTIONS } from './utils/gameConstants';

export default function App() {
  const { snake, food, score, hiscore, isGameOver, hasStarted, gridSize, setDirection } =
    useSnakeGame();

  return (
    <div
      className="flex min-h-screen w-full flex-col items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-6"
      style={{ backgroundImage: "url('/assets/images/bg.jpg')" }}
    >
      <ScoreBoard score={score} hiscore={hiscore} />

      <div className="relative">
        <GameBoard snake={snake} food={food} gridSize={gridSize} />

        {!hasStarted && !isGameOver && (
          <div className="absolute inset-0 flex items-center justify-center rounded-md bg-black/40 p-6 text-center text-lg font-semibold text-white">
            Press an arrow key (or use the controls below) to start
          </div>
        )}

        {isGameOver && (
          <GameOver
            score={score}
            hiscore={hiscore}
            onRestart={() => setDirection(DIRECTIONS.ArrowDown)}
          />
        )}
      </div>

      <MobileControls onDirection={setDirection} />
    </div>
  );
}
