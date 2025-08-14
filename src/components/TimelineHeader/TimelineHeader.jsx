const TimelineHeader = ({ days }) => {
  const dayWidth = 100 / days.length;

  return (
    <div className="relative h-12 bg-gray-100 border-b">
      {days.map((day, index) => (
        <div
          key={day.toDateString()}
          className="absolute flex items-center justify-center text-sm font-medium text-gray-700"
          style={{
            left: `${dayWidth * index}%`,
            width: `${dayWidth}%`,
            height: '100%',
            borderLeft: index === 0 ? 'none' : '1px solid #ccc',
          }}
        >
          {day.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
          })}
        </div>
      ))}
    </div>
  );
};

export default TimelineHeader;