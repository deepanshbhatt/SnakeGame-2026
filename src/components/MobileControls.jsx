import { DIRECTIONS } from '../utils/gameConstants';

const BUTTON_CLASSES =
  'rounded-lg bg-purple-700 py-3 text-xl text-white active:bg-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300';

export default function MobileControls({ onDirection }) {
  return (
    <div className="mx-auto mt-6 grid w-40 grid-cols-3 grid-rows-2 gap-2 select-none sm:w-48 md:hidden">
      <button
        type="button"
        aria-label="Move up"
        onClick={() => onDirection(DIRECTIONS.ArrowUp)}
        className={`col-start-2 row-start-1 ${BUTTON_CLASSES}`}
      >
        ↑
      </button>
      <button
        type="button"
        aria-label="Move left"
        onClick={() => onDirection(DIRECTIONS.ArrowLeft)}
        className={`col-start-1 row-start-2 ${BUTTON_CLASSES}`}
      >
        ←
      </button>
      <button
        type="button"
        aria-label="Move down"
        onClick={() => onDirection(DIRECTIONS.ArrowDown)}
        className={`col-start-2 row-start-2 ${BUTTON_CLASSES}`}
      >
        ↓
      </button>
      <button
        type="button"
        aria-label="Move right"
        onClick={() => onDirection(DIRECTIONS.ArrowRight)}
        className={`col-start-3 row-start-2 ${BUTTON_CLASSES}`}
      >
        →
      </button>
    </div>
  );
}
