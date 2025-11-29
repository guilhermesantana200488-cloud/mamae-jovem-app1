import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { COURSE_DATA, type Module } from '@/data/courseData';
import { ModuleCard } from './ModuleCard';

interface HomeTabProps {
  onModuleSelect: (module: Module) => void;
  userName?: string;
}

export function HomeTab({ onModuleSelect, userName = 'Mamãe' }: HomeTabProps) {
  // Get first name only
  const firstName = userName.split(' ')[0];
  
  return (
    <div className="min-h-screen pb-24 pt-6">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-6 mb-8"
      >
        <div className="flex items-center gap-2 mb-1">
          <h1 className="font-fredoka text-2xl font-semibold text-foreground">
            Olá, {firstName}
          </h1>
          <motion.div
            animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Sparkles className="w-6 h-6 text-accent" />
          </motion.div>
        </div>
        <p className="text-muted-foreground font-nunito">
          Pronta para aprender algo novo hoje?
        </p>
      </motion.header>

      {/* Welcome Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mx-6 mb-8"
      >
        <div className="bg-gradient-to-br from-primary to-secondary rounded-[28px] p-6 text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-card/10 rounded-full -mr-10 -mt-10" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-card/10 rounded-full -ml-8 -mb-8" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Heart className="w-5 h-5" fill="currentColor" />
              <span className="text-sm font-medium opacity-90">Dica do dia</span>
            </div>
            <p className="font-fredoka text-lg leading-relaxed">
              Você está fazendo um ótimo trabalho. Lembre-se de cuidar de você também! 💕
            </p>
          </div>
        </div>
      </motion.div>

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="px-6 mb-4"
      >
        <h2 className="font-fredoka text-lg font-semibold text-foreground">
          Seus Módulos
        </h2>
        <p className="text-sm text-muted-foreground">
          Deslize para explorar
        </p>
      </motion.div>

      {/* Horizontal Carousel */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 px-6 pb-4">
          {COURSE_DATA.map((module, index) => (
            <ModuleCard
              key={module.id}
              module={module}
              index={index}
              onClick={() => onModuleSelect(module)}
            />
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="px-6 mt-8"
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="card-glass p-5">
            <span className="text-3xl mb-2 block">📚</span>
            <p className="font-fredoka text-2xl font-semibold text-foreground">
              {COURSE_DATA.reduce((acc, m) => acc + m.lessons.length, 0)}
            </p>
            <p className="text-sm text-muted-foreground">Aulas disponíveis</p>
          </div>
          <div className="card-glass p-5">
            <span className="text-3xl mb-2 block">🎯</span>
            <p className="font-fredoka text-2xl font-semibold text-foreground">
              3
            </p>
            <p className="text-sm text-muted-foreground">Ferramentas bônus</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
