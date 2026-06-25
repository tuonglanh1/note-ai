export interface WeeklySummary {
  id: string;
  startDate: number;
  endDate: number;
  content: string;
  categories: string[];
  createdAt: number;
}

const SUMMARY_KEY = "ai_notes_summaries";
const LAST_SUMMARY_TIME_KEY = "ai_notes_last_summary_time";

export const getSummaries = (): WeeklySummary[] => {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(SUMMARY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to load summaries", error);
    return [];
  }
};

export const saveSummary = (summary: WeeklySummary): void => {
  const summaries = getSummaries();
  summaries.push(summary);
  localStorage.setItem(SUMMARY_KEY, JSON.stringify(summaries));
  localStorage.setItem(LAST_SUMMARY_TIME_KEY, Date.now().toString());
};

export const getLastSummaryTime = (): number | null => {
  if (typeof window === "undefined") return null;
  const val = localStorage.getItem(LAST_SUMMARY_TIME_KEY);
  return val ? parseInt(val, 10) : null;
};
