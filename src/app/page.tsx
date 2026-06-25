"use client";

import { useState } from "react";
import { Plus, Calendar, Clock, Trash2, ChevronLeft, ChevronRight, Sparkles, Loader2 } from "lucide-react";
import { format, isSameDay, addDays, subDays } from "date-fns";
import { useNotes } from "@/hooks/useNotes";
import { useAIWeeklySummary } from "@/hooks/useAIWeeklySummary";
import NoteEditor from "@/components/NoteEditor";
import { deleteNote } from "@/lib/storage";
import Link from "next/link";

export default function Home() {
  const { notes, isLoaded, reloadNotes } = useNotes();
  const { isGenerating } = useAIWeeklySummary();
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const filteredNotes = notes.filter(n => isSameDay(new Date(n.createdAt), selectedDate));

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this note?")) {
      deleteNote(id);
      reloadNotes();
    }
  };

  return (
    <main className="flex-1 flex flex-col p-5 relative overflow-hidden">
      <header className="py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
            {isSameDay(selectedDate, new Date()) ? "Today" : format(selectedDate, "MMM d")}
          </h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
            {format(selectedDate, "EEEE, yyyy")}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/summary" className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 cursor-pointer shadow-sm border border-indigo-100 dark:border-indigo-800 transition-colors hover:bg-indigo-100">
            {isGenerating ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Sparkles className="w-5 h-5" />
            )}
          </Link>
          <button 
            onClick={() => setSelectedDate(prev => subDays(prev, 1))}
            className="w-10 h-10 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-500 cursor-pointer shadow-sm border border-slate-200 dark:border-slate-800"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setSelectedDate(prev => addDays(prev, 1))}
            className="w-10 h-10 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-500 cursor-pointer shadow-sm border border-slate-200 dark:border-slate-800"
            disabled={isSameDay(selectedDate, new Date())}
            style={{ opacity: isSameDay(selectedDate, new Date()) ? 0.5 : 1 }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-4">
        {!isLoaded ? (
          <div className="m-auto text-slate-400">Loading...</div>
        ) : filteredNotes.length === 0 ? (
          <div className="m-auto text-center text-slate-400 flex flex-col items-center gap-3 opacity-60">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <Plus className="w-8 h-8 text-slate-300 dark:text-slate-600" />
            </div>
            <p className="text-sm">No notes for this day. Start writing!</p>
          </div>
        ) : (
          filteredNotes.map((note) => (
            <div key={note.id} className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-[0_2px_10px_rgb(0,0,0,0.04)] border border-slate-100 dark:border-slate-700/50 flex flex-col relative group">
              <p className="text-slate-700 dark:text-slate-200 whitespace-pre-wrap leading-relaxed text-[17px]">{note.content}</p>
              
              {note.tags.length > 0 && (
                <div className="flex gap-2 mt-4 flex-wrap">
                  {note.tags.map(tag => (
                    <span key={tag} className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-lg">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
              
              <div className="flex justify-between items-center mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/50">
                <span className="text-sm font-medium text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {format(note.createdAt, "h:mm a")}
                </span>
                
                <button 
                  onClick={() => handleDelete(note.id)}
                  className="text-slate-300 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <footer className="mt-auto pt-4 pb-6 z-10 bg-gradient-to-t from-slate-100 dark:from-slate-900 to-transparent">
        <button 
          onClick={() => setIsEditorOpen(true)}
          className="w-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-2xl py-4 font-semibold flex items-center justify-center gap-2 shadow-[0_8px_30px_rgb(0,0,0,0.12)] active:scale-[0.98] transition-transform text-lg"
        >
          <Plus className="w-5 h-5" />
          Write Note
        </button>
      </footer>

      <NoteEditor 
        isOpen={isEditorOpen} 
        onClose={() => setIsEditorOpen(false)} 
        onSave={reloadNotes}
      />
    </main>
  );
}
