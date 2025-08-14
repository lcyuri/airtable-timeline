import { useMemo, useRef, useState } from "react";
import { assignLanes } from "../../utils/assignLanes";
import { normalize } from "../../utils/dateUtils";
import Card from "../Card/Card";

const TimelineGrid = ({ days, dayWidth, items, onItemEdit, zoom }) => {
  const gridRef = useRef(null);

  const lanes = useMemo(() => assignLanes(items), [items]);


  const getItemsInView = () => {
    const itemsInView = [];

    lanes.forEach((lane, laneIndex) => {
      lane.forEach(item => {
        const start = normalize(new Date(item.start));
        const end = normalize(new Date(item.end));

        const weekStart = days[0];
        const weekEnd = days[days.length - 1];

       if (end >= weekStart && start <= weekEnd) {
          const itemStart = start >= weekStart ? start : weekStart;
          const itemEnd = end <= weekEnd ? end : weekEnd;
          
          const startDayIndex = days.findIndex(day => day.getTime() === itemStart.getTime());
          const endDayIndex = days.findIndex(day => day.getTime() === itemEnd.getTime());
          
          if (startDayIndex !== -1) {
            const actualEndIndex = endDayIndex !== -1 ? endDayIndex : days.length - 1;
            const width = ((actualEndIndex - startDayIndex + 1) / days.length) * 100;
            const left = (startDayIndex / days.length) * 100;
            
            itemsInView.push({
              ...item,
              laneIndex,
              style: {
                left: `${left}%`,
                width: `${Math.max(width, 10)}%`,
                top: `${laneIndex * 60 + 10}px`,
                height: '40px'
              }
            });
          }
        }
      });
    });

    return itemsInView;
  };

  const itemsInView = getItemsInView();
  const gridHeight = Math.max(300, lanes.length * 60 + 60);

  return (
    <div
      ref={gridRef}
      className="relative bg-gray-50"
      style={{
        height: `${gridHeight * zoom}px`,
        minHeight: '300px'
      }}
    >
      {days.map((day, index) => (
        <div
          key={day.toDateString()}
          className="absolute bg-white"
          style={{
            left: `${dayWidth * index}%`,
            width: `${dayWidth}%`,
            height: '100%',
            borderLeft: index === 0 ? 'none' : '1px solid #e5e7eb',
          }}
        />
      ))}

      {lanes.map((_, laneIndex) => (
        <div
          key={laneIndex}
          className="absolute left-0 right-0 border-t border-gray-200"
          style={{ top: `${laneIndex * 60 * zoom}px` }}
        />
      ))}

      {itemsInView.map(item => (
        <Card
          key={item.id}
          item={item}
          onEdit={onItemEdit}
          style={{
            ...item.style,
            top: `${parseInt(item.style.top) * zoom}px`
          }}
          laneIndex={item.laneIndex}
        />
      ))}
    </div>
  );
};

export default TimelineGrid;