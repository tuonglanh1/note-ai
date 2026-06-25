"use client";

import { useState, useRef, useEffect } from "react";
import { saveNote, extractTags } from "@/lib/storage";
import { X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NoteEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
}

export default function NoteEditor({ isOpen, onClose, onSave }: NoteEditorProps) {
  const [content, setContent] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => textareaRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSave = () => {
    if (!content.trim()) return;
    const tags = extractTags(content);
    saveNote(content.trim(), tags);
    setContent("");
    onSave();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 z-40" 
            onClick={onClose} 
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute bottom-0 left-0 right-0 bg-white dark:bg-slate-900 rounded-t-3xl p-5 z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] flex flex-col h-[70vh]"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-slate-800 dark:text-white">New Note</h2>
              <button onClick={onClose} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind? Use #tags to categorize..."
              className="w-full flex-1 resize-none bg-transparent outline-none text-slate-700 dark:text-slate-200 text-[17px] leading-relaxed placeholder:text-slate-400"
            />
            
            <div className="mt-4 flex justify-between items-center">
              <div className="flex gap-2 flex-wrap max-w-[70%]">
                {extractTags(content).map((tag, i) => (
                  <span key={i} className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-md">
                    #{tag}
                  </span>
                ))}
              </div>
              <button 
                onClick={handleSave}
                disabled={!content.trim()}
                className="bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 p-4 rounded-full disabled:opacity-50 disabled:bg-slate-300 dark:disabled:bg-slate-600 transition-colors shadow-md"
              >
                <Send className="w-5 h-5 ml-1" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
