import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Play, FileText, Check, ChevronDown } from 'lucide-react';
import { COURSE_DATA, type Module, type Lesson } from '@/data/courseData';
import { LessonViewer } from './LessonViewer';

const colorStyles = {
  yellow: 'bg-accent/20 border-accent',
  rose: 'bg-primary/20 border-primary',
  blue: 'bg-secondary/20 border-secondary',
};

const iconBgStyles = {
  yellow: 'bg-accent',
  rose: 'bg-primary',
  blue: 'bg-secondary',
};

export function AulasTab() {
  const [expandedModule, setExpandedModule] = useState<string | null>(COURSE_DATA[0]?.id || null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);

  const handleLessonClick = (module: Module, lesson: Lesson) => {
    setSelectedModule(module);
    setSelectedLesson(lesson);
  };

  const getCurrentLessonIndex = () => {
    if (!selectedModule || !selectedLesson) return -1;
    return selectedModule.lessons.findIndex(l => l.id === selectedLesson.id);
  };

  const handleNextLesson = () => {
    if (!selectedModule) return;
    const currentIndex = getCurrentLessonIndex();
    if (currentIndex < selectedModule.lessons.length - 1) {
      setSelectedLesson(selectedModule.lessons[currentIndex + 1]);
    }
  };

  const handlePrevLesson = () => {
    if (!selectedModule) return;
    const currentIndex = getCurrentLessonIndex();
    if (currentIndex > 0) {
      setSelectedLesson(selectedModule.lessons[currentIndex - 1]);
    }
  };

  return (
    <>
      <div className="min-h-screen pb-24 pt-6">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-6 mb-6"
        >
          <h1 className="font-fredoka text-2xl font-semibold text-foreground mb-1">
            Conteúdo do Curso
          </h1>
          <p className="text-muted-foreground text-sm">
            {COURSE_DATA.length} módulos • {COURSE_DATA.reduce((acc, m) => acc + m.lessons.length, 0)} aulas
          </p>
        </motion.header>

        {/* Modules Accordion */}
        <div className="px-4 space-y-4">
          {COURSE_DATA.map((module, moduleIndex) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: moduleIndex * 0.1 }}
            >
              {/* Module Header */}
              <button
                onClick={() => setExpandedModule(expandedModule === module.id ? null : module.id)}
                className={`w-full ${colorStyles[module.color]} border-2 rounded-[24px] p-5 text-left transition-all`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${iconBgStyles[module.color]} rounded-2xl flex items-center justify-center text-2xl`}>
                    {module.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground mb-1">
                      Módulo {moduleIndex + 1}
                    </p>
                    <h3 className="font-fredoka text-lg font-semibold text-foreground truncate">
                      {module.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {module.lessons.length} aulas
                    </p>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedModule === module.id ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  </motion.div>
                </div>
              </button>

              {/* Lessons List */}
              <AnimatePresence>
                {expandedModule === module.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-3 space-y-2">
                      {module.lessons.map((lesson, lessonIndex) => (
                        <motion.button
                          key={lesson.id}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: lessonIndex * 0.05 }}
                          onClick={() => handleLessonClick(module, lesson)}
                          className="w-full card-glass p-4 flex items-center gap-4 text-left hover:shadow-lift transition-all"
                        >
                          <div className={`w-10 h-10 rounded-xl ${
                            lesson.completed 
                              ? 'bg-green-500' 
                              : lesson.type === 'video' 
                                ? 'bg-primary/20' 
                                : 'bg-secondary/20'
                          } flex items-center justify-center`}>
                            {lesson.completed ? (
                              <Check className="w-5 h-5 text-white" />
                            ) : lesson.type === 'video' ? (
                              <Play className="w-4 h-4 text-primary" fill="currentColor" />
                            ) : (
                              <FileText className="w-4 h-4 text-secondary" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-foreground text-sm truncate">
                              {lesson.title}
                            </h4>
                            <p className="text-xs text-muted-foreground">
                              {lesson.type === 'video' ? 'Vídeo' : 'Leitura'} • {lesson.duration}
                            </p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lesson Viewer Modal */}
      {selectedLesson && (
        <LessonViewer
          lesson={selectedLesson}
          module={selectedModule}
          onClose={() => {
            setSelectedLesson(null);
            setSelectedModule(null);
          }}
          onNext={handleNextLesson}
          onPrev={handlePrevLesson}
          hasNext={selectedModule ? getCurrentLessonIndex() < selectedModule.lessons.length - 1 : false}
          hasPrev={getCurrentLessonIndex() > 0}
        />
      )}
    </>
  );
}
