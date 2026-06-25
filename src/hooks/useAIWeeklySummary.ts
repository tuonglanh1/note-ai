"use client";

import { useEffect, useState } from "react";
import { getNotes } from "@/lib/storage";
import { getPreviousWeekRange, shouldTriggerWeeklySummary, getNotesForPreviousWeek } from "@/lib/timeUtils";
import { getLastSummaryTime, saveSummary } from "@/lib/summaryStorage";

export function useAIWeeklySummary() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const checkAndGenerate = async () => {
      const lastSummaryTime = getLastSummaryTime();
      if (!shouldTriggerWeeklySummary(lastSummaryTime)) {
        return;
      }
      
      const range = getPreviousWeekRange();
      const allNotes = getNotes();
      const weeklyNotes = getNotesForPreviousWeek(allNotes, range);
      
      if (weeklyNotes.length === 0) {
        saveSummary({
          id: crypto.randomUUID(),
          startDate: range.start,
          endDate: range.end,
          content: "Bạn không ghi chú gì trong tuần trước. Hãy bắt đầu ghi chép vào tuần này nhé!",
          categories: ["Trống"],
          createdAt: Date.now()
        });
        return;
      }

      setIsGenerating(true);
      setError(null);
      
      try {
        const response = await fetch("/api/summarize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ notes: weeklyNotes })
        });
        
        if (!response.ok) {
          throw new Error("Failed to generate summary");
        }
        
        const data = await response.json();
        
        saveSummary({
          id: crypto.randomUUID(),
          startDate: range.start,
          endDate: range.end,
          content: data.content,
          categories: data.categories,
          createdAt: Date.now()
        });
        
        // Dispatch custom event to notify UI
        window.dispatchEvent(new Event("ai_summary_generated"));
      } catch (err: any) {
        console.error("Error generating summary:", err);
        setError(err.message);
      } finally {
        setIsGenerating(false);
      }
    };
    
    const timeoutId = setTimeout(() => {
      checkAndGenerate();
    }, 2000);
    
    return () => clearTimeout(timeoutId);
  }, []);

  return { isGenerating, error };
}
