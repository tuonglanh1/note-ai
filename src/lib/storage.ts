export interface Note {
  id: string;
  content: string;
  tags: string[];
  createdAt: number; // Unix timestamp
}

const STORAGE_KEY = "ai_notes_data";

export const getNotes = (): Note[] => {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to load notes", error);
    return [];
  }
};

export const saveNote = (content: string, tags: string[]): Note => {
  const notes = getNotes();
  const newNote: Note = {
    id: crypto.randomUUID(),
    content,
    tags,
    createdAt: Date.now(),
  };
  notes.push(newNote);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  return newNote;
};

export const deleteNote = (id: string): void => {
  const notes = getNotes();
  const filtered = notes.filter((n) => n.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

// Helper to extract tags from content (e.g. #idea #work)
export const extractTags = (text: string): string[] => {
  const regex = /#[\w\u00C0-\u024F\u1E00-\u1EFF]+/g;
  const matches = text.match(regex);
  return matches ? matches.map((t) => t.substring(1)) : [];
};
