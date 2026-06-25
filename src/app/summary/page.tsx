"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, Sparkles } from "lucide-react";
import Link from "next/link";
import { getSummaries, WeeklySummary } from "@/lib/summaryStorage";
import { format } from "date-fns";

export default function SummaryPage() {
  const [summaries, setSummaries] = useState<WeeklySummary[]>([]);

  useEffect(() => {
    setSummaries(getSummaries().sort((a, b) => b.createdAt - a.createdAt));
  }, []);

  return (
    <main className="flex-1 flex flex-col p-5 bg-gradient-to-b from-indigo-50/50 to-white dark:from-slate-900 dark:to-slate-950 min-h-screen">
      <header className="py-4 flex items-center gap-4">
        <Link href="/" className="w-10 h-10 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-500 shadow-sm border border-slate-200 dark:border-slate-700">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            AI Insights
          </h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-6">
        {summaries.length === 0 ? (
          <div className="m-auto text-slate-400 text-center">
            <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-indigo-300 dark:text-indigo-600" />
            </div>
            <p className="font-medium text-slate-600 dark:text-slate-300">Chưa có báo cáo AI nào.</p>
            <p className="text-sm mt-2 opacity-70">Báo cáo sẽ tự động tạo vào 8:00 AM mỗi sáng Thứ 2.</p>
          </div>
        ) : (
          summaries.map((summary) => (
            <div key={summary.id} className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-indigo-100 dark:border-slate-700 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
              
              <h2 className="font-bold text-lg text-slate-800 dark:text-slate-100 mb-1">
                Tuần {format(summary.startDate, "dd/MM")} - {format(summary.endDate, "dd/MM")}
              </h2>
              <p className="text-xs text-slate-400 mb-4">
                Tạo lúc: {format(summary.createdAt, "h:mm a, dd/MM/yyyy")}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-5">
                {summary.categories.map((cat, i) => (
                  <span key={i} className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/40 px-3 py-1.5 rounded-full border border-indigo-100 dark:border-indigo-800/50">
                    {cat}
                  </span>
                ))}
              </div>
              
              <div className="whitespace-pre-wrap text-slate-700 dark:text-slate-300 text-[15.5px] leading-relaxed">
                {summary.content}
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
