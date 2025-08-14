import { formatDate } from "../../utils/dateUtils";

const TimelineNavigation = ({ current, onPrev, onNext, zoom, onZoomChange }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-white border-b">
      <div className="flex items-center gap-4">
        <button
          onClick={onPrev}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          ← Previous Week
        </button>
        <h2 className="text-lg font-semibold">

        </h2>
        <button
          onClick={onNext}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Next Week →
        </button>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-gray-700">Zoom:</label>
        <button
          onClick={() => onZoomChange(Math.max(0.5, zoom - 0.25))}
          className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm"
        >
          −
        </button>
        <span className="text-sm text-gray-600 min-w-[3rem] text-center">
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={() => onZoomChange(Math.min(3, zoom + 0.25))}
          className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default TimelineNavigation;