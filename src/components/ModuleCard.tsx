import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import type { Module } from '@/data/courseData';

interface ModuleCardProps {
  module: Module;
  index: number;
  onClick: () => void;
}

const colorStyles = {
  yellow: 'bg-accent',
  rose: 'bg-primary',
  blue: 'bg-secondary',
};

const textStyles = {
  yellow: 'text-accent-foreground',
  rose: 'text-primary-foreground',
  blue: 'text-secondary-foreground',
};

export function ModuleCard({ module, index, onClick }: ModuleCardProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative flex-shrink-0 w-[260px] h-[320px] ${colorStyles[module.color]} rounded-[32px] p-6 overflow-hidden text-left shadow-yellow`}
    >
      {/* Dots pattern overlay */}
      <div className="absolute inset-0 dots-pattern-light pointer-events-none" />
      
      {/* Content */}
      <div className={`relative z-10 h-full flex flex-col ${textStyles[module.color]}`}>
        {/* Icon */}
        <div className="text-5xl mb-4">{module.icon}</div>
        
        {/* Module number */}
        <span className="text-sm font-nunito opacity-80 mb-2">
          Módulo {index + 1}
        </span>
        
        {/* Title */}
        <h3 className="font-fredoka text-xl font-semibold mb-2 leading-tight">
          {module.title}
        </h3>
        
        {/* Description */}
        <p className="text-sm opacity-90 font-nunito mb-auto leading-relaxed">
          {module.description}
        </p>
        
        {/* Lessons count and arrow */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm font-medium opacity-80">
            {module.lessons.length} aulas
          </span>
          <div className="w-10 h-10 rounded-full bg-card/20 flex items-center justify-center">
            <ChevronRight className="w-5 h-5" />
          </div>
        </div>
      </div>
    </motion.button>
  );
}
