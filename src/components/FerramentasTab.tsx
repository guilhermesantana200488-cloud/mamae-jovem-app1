import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckSquare, BookHeart, Baby, ChevronRight, Sparkles } from 'lucide-react';
import { Checklist } from './Checklist';
import { Diary } from './Diary';
import { StimulusGuide } from './StimulusGuide';

type ToolType = 'checklist' | 'diary' | 'stimulus' | null;

const tools = [
  {
    id: 'checklist' as ToolType,
    title: 'Checklist da Casa',
    description: 'Tarefas rápidas de 10 minutos',
    icon: CheckSquare,
    color: 'bg-accent',
    textColor: 'text-accent-foreground',
    emoji: '✅',
  },
  {
    id: 'diary' as ToolType,
    title: 'Diário da Mamãe',
    description: 'Seu espaço para desabafar',
    icon: BookHeart,
    color: 'bg-primary',
    textColor: 'text-primary-foreground',
    emoji: '💕',
  },
  {
    id: 'stimulus' as ToolType,
    title: 'Guia de Estímulos',
    description: 'Atividades para 0-6 meses',
    icon: Baby,
    color: 'bg-secondary',
    textColor: 'text-secondary-foreground',
    emoji: '👶',
  },
];

export function FerramentasTab() {
  const [activeTool, setActiveTool] = useState<ToolType>(null);

  return (
    <>
      <div className="min-h-screen pb-24 pt-6">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-6 mb-6"
        >
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-fredoka text-2xl font-semibold text-foreground">
              Ferramentas
            </h1>
            <Sparkles className="w-5 h-5 text-accent" />
          </div>
          <p className="text-muted-foreground text-sm">
            Bônus interativos para facilitar seu dia
          </p>
        </motion.header>

        {/* Tools Grid */}
        <div className="px-6 space-y-4">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <motion.button
                key={tool.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTool(tool.id)}
                className={`w-full ${tool.color} rounded-[28px] p-6 text-left relative overflow-hidden shadow-card`}
              >
                {/* Dots pattern */}
                <div className="absolute inset-0 dots-pattern-light pointer-events-none" />
                
                <div className={`relative z-10 ${tool.textColor}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-card/20 flex items-center justify-center">
                        <span className="text-3xl">{tool.emoji}</span>
                      </div>
                      <div>
                        <h3 className="font-fredoka text-xl font-semibold mb-1">
                          {tool.title}
                        </h3>
                        <p className="text-sm opacity-90">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-card/20 flex items-center justify-center">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="px-6 mt-8"
        >
          <div className="card-glass p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h4 className="font-fredoka font-semibold text-foreground mb-1">
                  Dica
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Use o Checklist para organizar a casa em poucos minutos e o Diário para cuidar da sua saúde mental. Você merece esse momento!
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tool Modals */}
      <AnimatePresence>
        {activeTool === 'checklist' && (
          <Checklist onClose={() => setActiveTool(null)} />
        )}
        {activeTool === 'diary' && (
          <Diary onClose={() => setActiveTool(null)} />
        )}
        {activeTool === 'stimulus' && (
          <StimulusGuide onClose={() => setActiveTool(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
