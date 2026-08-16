import { GRID_SIZE } from '../utils/gameConstants';

const VARIANT_CLASSES = {
  head: 'bg-gradient-to-br from-rose-300 to-yellow-200 border-2 border-neutral-900 rounded-[9px] scale-[1.02]',
  body: 'bg-purple-700 border-[0.25vmin] border-white rounded-xl',
  food: 'bg-gradient-to-b from-red-600 to-purple-700 border-[0.25vmin] border-black rounded-lg',
};

function Cell({ x, y, variant }) {
  return (
    <div
      className={VARIANT_CLASSES[variant]}
      style={{ gridRowStart: y, gridColumnStart: x }}
    />
  );
}

export default function GameBoard({ snake, food, gridSize = GRID_SIZE }) {
  return (
    <div
      className="grid aspect-square w-[90vmin] max-w-[560px] border-2 border-black bg-gradient-to-b from-green-200 to-yellow-100"
      style={{
        gridTemplateRows: `repeat(${gridSize}, 1fr)`,
        gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
      }}
    >
      {snake.map((segment, index) => (
        <Cell
          key={index === 0 ? 'head' : `body-${index}`}
          x={segment.x}
          y={segment.y}
          variant={index === 0 ? 'head' : 'body'}
        />
      ))}
      <Cell x={food.x} y={food.y} variant="food" />
    </div>
  );
}
