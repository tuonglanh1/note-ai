import { startOfWeek, subWeeks, isAfter, setHours, setMinutes, setSeconds, setMilliseconds } from "date-fns";
import { Note } from "./storage";

// Calculates the start and end timestamp of the previous week (Monday to Sunday)
export const getPreviousWeekRange = (currentDate: Date = new Date()) => {
  const thisWeekMonday = startOfWeek(currentDate, { weekStarts: 1 });
  const lastWeekMonday = subWeeks(thisWeekMonday, 1);
  
  const start = lastWeekMonday.getTime();
  const end = thisWeekMonday.getTime() - 1;
  
  return { start, end };
};

// Checks if we are past Monday 8:00 AM of the current week, and haven't generated a summary yet
export const shouldTriggerWeeklySummary = (lastSummaryTimestamp: number | null): boolean => {
  const now = new Date();
  const thisWeekMonday = startOfWeek(now, { weekStarts: 1 });
  const targetTime = setMilliseconds(setSeconds(setMinutes(setHours(thisWeekMonday, 8), 0), 0), 0);
  
  if (isAfter(now, targetTime)) {
    if (!lastSummaryTimestamp || lastSummaryTimestamp < targetTime.getTime()) {
      return true;
    }
  }
  return false;
};

// Filters notes that fall within the given timestamp range
export const getNotesForPreviousWeek = (notes: Note[], range: {start: number, end: number}) => {
  return notes.filter(n => n.createdAt >= range.start && n.createdAt <= range.end);
};
