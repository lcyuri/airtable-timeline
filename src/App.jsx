import { useState, useMemo } from "react";
import './App.css';
import { getBusinessDays } from "./utils/dateUtils";
import TimelineGrid from "./components/TimelineGrid/TimelineGrid";
import TimelineHeader from "./components/TimelineHeader/TimelineHeader";
import TimelineNavigation from "./components/TimelineNavigation/TimelineNavigation";
import { BUSSINES_DAY, MS_PER_WEEK } from "./constants/calendarConstants";
import { TIMELINE_ITEMS } from "./constants/timelineItems";
import { assignLanes } from "./utils/assignLanes";

const App = () => {
  const [currentWeek, setCurrentWeek] = useState(new Date(TIMELINE_ITEMS[0].start));
  const [items, setItems] = useState(TIMELINE_ITEMS);
  const [zoom, setZoom] = useState(1);

  const nextWeek = () => setCurrentWeek(new Date(currentWeek.getTime() + MS_PER_WEEK));
  const prevWeek = () => setCurrentWeek(new Date(currentWeek.getTime() - MS_PER_WEEK));

  const businessDaysOfWeek = useMemo(() => getBusinessDays(currentWeek), [currentWeek]);
  const dayWidth = 100 / BUSSINES_DAY.length;

  const handleItemEdit = (itemId, newName) => {
    setItems(prev => prev.map(item =>
      item.id === itemId ? { ...item, name: newName } : item
    ));
  };

  const handleItemMove = (itemId, newStart, newEnd) => {
    setItems(prev => prev.map(item =>
      item.id === itemId ? { ...item, start: newStart, end: newEnd } : item
    ));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-6 bg-white border-b">
            <h1 className="text-3xl font-bold text-gray-900">Airtable Timeline</h1>
          </div>

          <TimelineNavigation
            current={currentWeek}
            onPrev={prevWeek}
            onNext={nextWeek}
            zoom={zoom}
            onZoomChange={setZoom}
          />

          <TimelineHeader days={businessDaysOfWeek} />

          <TimelineGrid
            days={businessDaysOfWeek}
            dayWidth={dayWidth}
            items={items}
            onItemEdit={handleItemEdit}
            onItemMove={handleItemMove}
            zoom={zoom}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
