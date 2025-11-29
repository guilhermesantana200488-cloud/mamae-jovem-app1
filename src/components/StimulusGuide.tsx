import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { STIMULUS_DATA } from '@/data/courseData';

interface StimulusGuideProps {
  onClose: () => void;
}

const cardColors = [
  'bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30',
  'bg-gradient-to-br from-secondary/20 to-secondary/5 border-secondary/30',
  'bg-gradient-to-br from-accent/30 to-accent/10 border-accent/40',
];

export function StimulusGuide({ onClose }: StimulusGuideProps) {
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
          <h1 className="font-fredoka text-lg font-semibold">Guia de Estímulos</h1>
          <div className="w-10" />
        </div>
      </header>

      <div className="px-6 py-4 pb-24 overflow-y-auto h-[calc(100vh-56px)]">
        {/* Intro */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-6"
        >
          <div className="bg-gradient-to-br from-primary to-secondary rounded-[24px] p-5 text-primary-foreground">
            <h2 className="font-fredoka text-xl font-semibold mb-2">
              Estimulando seu bebê 👶
            </h2>
            <p className="text-sm opacity-90 leading-relaxed">
              Atividades simples para fazer no dia a dia que ajudam no desenvolvimento do seu pequeno de 0 a 6 meses.
            </p>
          </div>
        </motion.div>

        {/* Cards Grid */}
        <div className="space-y-4">
          {STIMULUS_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-[24px] border-2 p-5 ${cardColors[index % cardColors.length]}`}
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl">{item.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-fredoka text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                  </div>
                  <span className="inline-block text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full mb-2">
                    {item.ageRange}
                  </span>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
