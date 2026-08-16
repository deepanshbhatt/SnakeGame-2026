export default function ScoreBoard({ score, hiscore }) {
  return (
    <div className="mb-3 flex items-center justify-center gap-6 font-tegomin text-2xl font-bold text-neutral-900 sm:gap-10 sm:text-3xl md:text-4xl">
      <div>Score: {score}</div>
      <div>HiScore: {hiscore}</div>
    </div>
  );
}
