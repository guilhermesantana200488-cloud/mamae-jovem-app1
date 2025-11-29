import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, ArrowRight, Loader2 } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (email: string, name: string) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [step, setStep] = useState<'name' | 'email' | 'loading'>('name');
  const [error, setError] = useState('');

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Por favor, digite seu nome');
      return;
    }
    setError('');
    setStep('email');
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Por favor, digite um e-mail válido');
      return;
    }
    setError('');
    setStep('loading');
    
    // Simulate loading
    setTimeout(() => {
      onLogin(email.trim(), name.trim());
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center p-6">
      {/* Background dots pattern */}
      <div className="absolute inset-0 dots-pattern opacity-50" />
      
      {/* Decorative circles */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute -top-20 -right-20 w-64 h-64 bg-accent rounded-full blur-3xl"
      />
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.3 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute -bottom-32 -left-32 w-80 h-80 bg-primary rounded-full blur-3xl"
      />
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.2 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute top-1/3 -left-20 w-48 h-48 bg-secondary rounded-full blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-sm"
      >
        {/* Logo/Brand Section */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', bounce: 0.4 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-[24px] mb-6 shadow-lg">
            <Heart className="w-10 h-10 text-primary-foreground" fill="currentColor" />
          </div>
          <h1 className="font-fredoka text-3xl font-semibold text-foreground mb-2">
            Mãe Jovem
          </h1>
          <p className="text-muted-foreground font-nunito">
            Conectada
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-[32px] p-8 shadow-lg border border-border/50"
        >
          <AnimatePresence mode="wait">
            {step === 'loading' ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-8"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-6"
                >
                  <Loader2 className="w-8 h-8 text-accent-foreground" />
                </motion.div>
                <h3 className="font-fredoka text-xl text-foreground mb-2">
                  Preparando tudo...
                </h3>
                <p className="text-muted-foreground text-sm">
                  Seu kit está sendo desbloqueado 💕
                </p>
              </motion.div>
            ) : step === 'name' ? (
              <motion.form
                key="name"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleNameSubmit}
              >
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium text-muted-foreground">Área da Aluna</span>
                </div>

                <h2 className="font-fredoka text-2xl text-foreground mb-2">
                  Como podemos te chamar?
                </h2>
                <p className="text-muted-foreground text-sm mb-6">
                  Digite seu nome ou apelido 💜
                </p>

                <div className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Seu nome..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-6 py-4 bg-muted rounded-[20px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-lg font-nunito"
                      autoFocus
                    />
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-destructive text-sm mt-2 ml-2"
                      >
                        {error}
                      </motion.p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-[20px] font-fredoka text-lg font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    Continuar
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </motion.form>
            ) : (
              <motion.form
                key="email"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleEmailSubmit}
              >
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium text-muted-foreground">Área da Aluna</span>
                </div>

                <h2 className="font-fredoka text-2xl text-foreground mb-2">
                  Olá, {name}! 👋
                </h2>
                <p className="text-muted-foreground text-sm mb-6">
                  Digite seu e-mail para acessar seu kit completo
                </p>

                <div className="space-y-4">
                  <div>
                    <input
                      type="email"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-6 py-4 bg-muted rounded-[20px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-lg font-nunito"
                      autoFocus
                    />
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-destructive text-sm mt-2 ml-2"
                      >
                        {error}
                      </motion.p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-[20px] font-fredoka text-lg font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    Acessar meu Kit
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>

                  <button
                    type="button"
                    onClick={() => setStep('name')}
                    className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    ← Voltar
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-xs text-muted-foreground mt-8"
        >
          Seu acesso é pessoal e intransferível 💕
        </motion.p>
      </motion.div>
    </div>
  );
}
