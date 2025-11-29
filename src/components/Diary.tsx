import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Save, Heart, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface DiaryEntry {
  id: string;
  content: string;
  date: string;
  mood?: string;
}

interface DiaryProps {
  onClose: () => void;
}

const moods = ['😊', '😢', '😤', '🥰', '😴', '💪'];

export function Diary({ onClose }: DiaryProps) {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [currentEntry, setCurrentEntry] = useState('');
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  // Load entries from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('diary_entries');
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  const saveEntry = () => {
    if (!currentEntry.trim()) {
      toast.error('Escreva algo antes de salvar!');
      return;
    }

    const newEntry: DiaryEntry = {
      id: Date.now().toString(),
      content: currentEntry,
      date: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      mood: selectedMood || undefined,
    };

    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    localStorage.setItem('diary_entries', JSON.stringify(updatedEntries));
    setCurrentEntry('');
    setSelectedMood(null);
    toast.success('Registro salvo com carinho! 💕');
  };

  const deleteEntry = (id: string) => {
    const updatedEntries = entries.filter(e => e.id !== id);
    setEntries(updatedEntries);
    localStorage.setItem('diary_entries', JSON.stringify(updatedEntries));
    toast.success('Registro removido');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-background"
    >
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-lg border-b border-border safe-top">
        <div className="flex items-center justify-between px-4 h-14">
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <h1 className="font-fredoka text-lg font-semibold">Diário da Mamãe</h1>
          <div className="w-10" />
        </div>
      </header>

      <div className="px-6 py-4 pb-24 overflow-y-auto h-[calc(100vh-56px)]">
        {/* New Entry */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-6"
        >
          <div className="card-glass p-4">
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-4 h-4 text-primary" fill="currentColor" />
              <span className="text-sm font-medium text-foreground">
                Como você está se sentindo?
              </span>
            </div>
            
            {/* Mood Selector */}
            <div className="flex gap-2 mb-4">
              {moods.map((mood) => (
                <button
                  key={mood}
                  onClick={() => setSelectedMood(selectedMood === mood ? null : mood)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all ${
                    selectedMood === mood 
                      ? 'bg-primary/20 ring-2 ring-primary scale-110' 
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>

            {/* Text Area */}
            <textarea
              value={currentEntry}
              onChange={(e) => setCurrentEntry(e.target.value)}
              placeholder="Escreva aqui o que você quiser... Este é seu espaço seguro. 💕"
              className="w-full h-32 bg-muted/50 rounded-2xl p-4 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />

            {/* Save Button */}
            <button
              onClick={saveEntry}
              className="w-full mt-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground font-medium py-3 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Save className="w-4 h-4" />
              Salvar registro
            </button>
          </div>
        </motion.div>

        {/* Past Entries */}
        {entries.length > 0 && (
          <>
            <h2 className="font-fredoka text-lg font-semibold text-foreground mb-4">
              Seus registros
            </h2>
            <div className="space-y-3">
              {entries.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="card-glass p-4"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {entry.mood && <span className="text-lg">{entry.mood}</span>}
                      <span className="text-xs text-muted-foreground">{entry.date}</span>
                    </div>
                    <button
                      onClick={() => deleteEntry(entry.id)}
                      className="w-8 h-8 rounded-full hover:bg-destructive/10 flex items-center justify-center transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                    </button>
                  </div>
                  <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">
                    {entry.content}
                  </p>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {entries.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center py-12"
          >
            <span className="text-5xl mb-4 block">📝</span>
            <p className="text-muted-foreground">
              Seu diário está vazio.<br />
              Comece escrevendo como você está!
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
