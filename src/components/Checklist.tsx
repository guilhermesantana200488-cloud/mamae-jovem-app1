import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Clock, RotateCcw } from 'lucide-react';
import { CHECKLIST_DATA, type ChecklistItem } from '@/data/courseData';

interface ChecklistProps {
  onClose: () => void;
}

export function Checklist({ onClose }: ChecklistProps) {
  const [items, setItems] = useState<ChecklistItem[]>(CHECKLIST_DATA);

  const toggleItem = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const resetAll = () => {
    setItems(items.map(item => ({ ...item, completed: false })));
  };

  const completedCount = items.filter(i => i.completed).length;
  const totalTime = items.reduce((acc, i) => acc + parseInt(i.time), 0);
  const completedTime = items.filter(i => i.completed).reduce((acc, i) => acc + parseInt(i.time), 0);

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
          <h1 className="font-fredoka text-lg font-semibold">Checklist da Casa</h1>
          <button
            onClick={resetAll}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Progress */}
      <div className="px-6 py-4">
        <div className="card-glass p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Progresso</span>
            <span className="font-fredoka text-lg font-semibold text-primary">
              {completedCount}/{items.length}
            </span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(completedCount / items.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="flex items-center justify-center gap-2 mt-3 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{completedTime} de {totalTime} min concluídos</span>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="px-6 pb-24 space-y-3">
        <AnimatePresence>
          {items.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => toggleItem(item.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${
                item.completed 
                  ? 'bg-green-500/10 border-2 border-green-500/30' 
                  : 'card-glass'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                item.completed 
                  ? 'bg-green-500' 
                  : 'bg-muted border-2 border-border'
              }`}>
                {item.completed && <Check className="w-4 h-4 text-white" />}
              </div>
              <span className={`flex-1 text-left text-sm ${
                item.completed ? 'line-through text-muted-foreground' : 'text-foreground'
              }`}>
                {item.text}
              </span>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                {item.time}
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
