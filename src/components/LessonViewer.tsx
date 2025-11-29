import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Lesson, Module } from '@/data/courseData';

interface LessonViewerProps {
  lesson: Lesson | null;
  module: Module | null;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  hasNext?: boolean;
  hasPrev?: boolean;
}

export function LessonViewer({ 
  lesson, 
  module, 
  onClose, 
  onNext, 
  onPrev, 
  hasNext, 
  hasPrev 
}: LessonViewerProps) {
  if (!lesson || !module) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-background"
      >
        {/* Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="sticky top-0 z-10 bg-background/95 backdrop-blur-lg border-b border-border safe-top"
        >
          <div className="flex items-center justify-between px-4 h-14">
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
            
            <div className="text-center flex-1 px-4">
              <p className="text-xs text-muted-foreground truncate">
                {module.title}
              </p>
            </div>
            
            <div className="w-10" />
          </div>
        </motion.header>

        {/* Content */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="overflow-y-auto h-[calc(100vh-56px-80px)]"
        >
          {lesson.type === 'video' ? (
            <div className="px-4 pt-4">
              {/* Video Player */}
              <div className="relative aspect-video bg-foreground/5 rounded-[24px] overflow-hidden mb-6">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lift">
                    <Play className="w-7 h-7 text-primary-foreground ml-1" fill="currentColor" />
                  </div>
                </div>
                <p className="absolute bottom-4 left-4 text-sm text-muted-foreground bg-card/80 backdrop-blur px-3 py-1 rounded-full">
                  Player de vídeo (placeholder)
                </p>
              </div>
              
              {/* Video Info */}
              <h1 className="font-fredoka text-2xl font-semibold text-foreground mb-2">
                {lesson.title}
              </h1>
              {lesson.duration && (
                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{lesson.duration}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="px-6 py-6">
              {/* Text Content Header */}
              <h1 className="font-fredoka text-2xl font-semibold text-foreground mb-2">
                {lesson.title}
              </h1>
              {lesson.duration && (
                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{lesson.duration}</span>
                </div>
              )}
              
              {/* Rich Text Content */}
              <article 
                className="prose prose-sm max-w-none
                  prose-headings:font-fredoka prose-headings:text-foreground
                  prose-h2:text-xl prose-h2:text-primary prose-h2:mt-8 prose-h2:mb-4
                  prose-h3:text-lg prose-h3:text-secondary prose-h3:mt-6 prose-h3:mb-3
                  prose-p:text-foreground/90 prose-p:leading-relaxed prose-p:mb-4
                  prose-ul:my-4 prose-ul:space-y-2
                  prose-li:text-foreground/90 prose-li:leading-relaxed
                  prose-strong:text-foreground prose-strong:font-semibold
                "
                dangerouslySetInnerHTML={{ __html: lesson.content || '' }}
              />
            </div>
          )}
        </motion.div>

        {/* Navigation Footer */}
        <motion.footer
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border safe-bottom"
        >
          <div className="flex items-center justify-between px-6 h-20">
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                hasPrev 
                  ? 'bg-muted text-foreground hover:bg-muted/80' 
                  : 'opacity-30 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Anterior</span>
            </button>
            
            <button
              onClick={onNext}
              disabled={!hasNext}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                hasNext 
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                  : 'opacity-30 cursor-not-allowed'
              }`}
            >
              <span className="text-sm font-medium">Próxima</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.footer>
      </motion.div>
    </AnimatePresence>
  );
}
