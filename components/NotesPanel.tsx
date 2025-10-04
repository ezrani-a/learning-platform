'use client';

import { useEffect, useState } from 'react';

interface NotesPanelProps {
  courseId: string;
  lessonId: string;
}

export default function NotesPanel({ courseId, lessonId }: NotesPanelProps) {
  const storageKey = `notes:${courseId}:${lessonId}`;
  const [notes, setNotes] = useState<string>('');
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const existing = localStorage.getItem(storageKey);
    if (existing) setNotes(existing);
  }, [storageKey]);

  useEffect(() => {
    if (status === 'saving') return;
    const id = setTimeout(() => {
      if (typeof window !== 'undefined') {
        setStatus('saving');
        localStorage.setItem(storageKey, notes);
        setSavedAt(new Date());
        setStatus('saved');
        setTimeout(() => setStatus('idle'), 800);
      }
    }, 500);
    return () => clearTimeout(id);
  }, [notes, storageKey, status]);

  return (
    <div className="card p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <span className="text-yellow-500">🗒️</span> Notes
        </h3>
        <div className="text-xs text-gray-500">
          {status === 'saving' && 'Saving...'}
          {status === 'saved' && savedAt && `Saved ${savedAt.toLocaleTimeString()}`}
        </div>
      </div>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Jot down key ideas, gotchas, and questions..."
        className="w-full h-40 p-4 border rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <div className="text-xs text-gray-500 mt-2">Autosaves locally per lesson</div>
    </div>
  );
}


