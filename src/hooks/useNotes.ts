"use client";

import { useState, useEffect } from "react";
import { Note, getNotes } from "@/lib/storage";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Reload function to refresh notes from storage
  const reloadNotes = () => {
    setNotes(getNotes().sort((a, b) => b.createdAt - a.createdAt)); // Newest first
  };

  useEffect(() => {
    reloadNotes();
    setIsLoaded(true);
  }, []);

  return { notes, isLoaded, reloadNotes };
}
