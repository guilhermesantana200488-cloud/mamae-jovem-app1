import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BottomNav, type TabType } from '@/components/BottomNav';
import { HomeTab } from '@/components/HomeTab';
import { AulasTab } from '@/components/AulasTab';
import { FerramentasTab } from '@/components/FerramentasTab';
import { PerfilTab } from '@/components/PerfilTab';
import { LessonViewer } from '@/components/LessonViewer';
import { LoginScreen } from '@/components/LoginScreen';
import type { Module, Lesson } from '@/data/courseData';

interface UserData {
  email: string;
  name: string;
}

const Index = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  // Check localStorage on mount
  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    const storedName = localStorage.getItem('userName');
    
    if (storedEmail && storedName) {
      setUser({ email: storedEmail, name: storedName });
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (email: string, name: string) => {
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userName', name);
    setUser({ email, name });
  };

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    setUser(null);
    setActiveTab('home');
  };

  const handleModuleSelect = (module: Module) => {
    setActiveTab('aulas');
  };

  const handleLessonSelect = (module: Module, lesson: Lesson) => {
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

  const renderTab = () => {
    switch (activeTab) {
      case 'home':
        return <HomeTab onModuleSelect={handleModuleSelect} userName={user?.name || 'Mamãe'} />;
      case 'aulas':
        return <AulasTab />;
      case 'ferramentas':
        return <FerramentasTab />;
      case 'perfil':
        return <PerfilTab userName={user?.name || 'Mamãe'} userEmail={user?.email || ''} onLogout={handleLogout} />;
      default:
        return <HomeTab onModuleSelect={handleModuleSelect} userName={user?.name || 'Mamãe'} />;
    }
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="text-4xl"
        >
          💕
        </motion.div>
      </div>
    );
  }

  // Show login if no user
  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        <motion.main
          key={activeTab}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
        >
          {renderTab()}
        </motion.main>
      </AnimatePresence>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Lesson Viewer Modal */}
      <AnimatePresence>
        {selectedLesson && selectedModule && (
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
      </AnimatePresence>
    </div>
  );
};

export default Index;
