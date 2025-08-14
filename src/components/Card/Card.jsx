import { useState } from "react";
import { formatDate } from "../../utils/dateUtils";

const Card = ({ item, onEdit, style, laneIndex }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleEdit = (newName) => {
    if (newName.trim() && newName !== item.name) {
      onEdit(item.id, newName);
    }
    setIsEditing(false);
  };

  const laneColors = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500', 
    'bg-yellow-500', 'bg-pink-500', 'bg-indigo-500', 'bg-gray-500'
  ];

  const colorClass = laneColors[laneIndex % laneColors.length];

  return (
    <div
      className={`absolute ${colorClass} text-white rounded shadow-md cursor-text transition-all duration-200 hover:shadow-lg z-10 px-2 py-1`}
      style={style}
      title={`${item.name}\n${formatDate(new Date(item.start))} - ${formatDate(new Date(item.end))}`}
      onDoubleClick={() => setIsEditing(true)}
    >
      {isEditing ? (
        <input
          type="text"
          defaultValue={item.name}
          className="bg-transparent text-white placeholder-gray-200 border-none outline-none text-xs w-full"
          onBlur={(e) => handleEdit(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleEdit(e.target.value);
            }
          }}
          autoFocus
        />
      ) : (
        <span className="text-xs font-medium truncate">{item.name}</span>
      )}
    </div>
  );
};

export default Card;