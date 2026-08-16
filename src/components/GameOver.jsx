export default function GameOver({ score, hiscore, onRestart }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-md bg-black/70 p-6 text-center text-white">
      <h2 className="font-tegomin text-3xl font-bold sm:text-4xl">Game Over</h2>
      <p className="text-lg sm:text-xl">
        Score: {score} · HiScore: {hiscore}
      </p>
      <button
        type="button"
        onClick={onRestart}
        className="mt-2 rounded-lg bg-purple-700 px-6 py-2 text-lg font-semibold transition-colors hover:bg-purple-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
      >
        Play Again
      </button>
      <p className="text-sm text-neutral-300">or press any arrow key</p>
    </div>
  );
}
