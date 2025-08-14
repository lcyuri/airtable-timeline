
const getMonday = (date) => {
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(date.setDate(diff));
};

export const getBusinessDays = (weekDate) => {
  const monday = getMonday(new Date(weekDate));
  const days = [];

  for (let i = 0; i < 5; i++) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    days.push(date);
  }

  return days;
};

// Normalize date to midnight
export const normalize = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const formatDate = (date) => {
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  });
};

