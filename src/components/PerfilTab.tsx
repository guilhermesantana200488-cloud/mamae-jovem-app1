import { motion } from 'framer-motion';
import { User, Bell, Moon, HelpCircle, Heart, ExternalLink, Mail, LogOut } from 'lucide-react';

interface PerfilTabProps {
  userName?: string;
  userEmail?: string;
  onLogout?: () => void;
}

const settingsGroups = [
  {
    title: 'Conta',
    items: [
      { icon: User, label: 'Meu perfil', description: 'Nome, foto e dados' },
      { icon: Bell, label: 'Notificações', description: 'Lembretes e avisos' },
      { icon: Moon, label: 'Aparência', description: 'Tema claro ou escuro' },
    ],
  },
  {
    title: 'Suporte',
    items: [
      { icon: HelpCircle, label: 'Central de ajuda', description: 'Dúvidas frequentes' },
      { icon: Mail, label: 'Fale conosco', description: 'Envie sua mensagem' },
    ],
  },
];

export function PerfilTab({ userName = 'Mamãe', userEmail = '', onLogout }: PerfilTabProps) {
  const firstName = userName.split(' ')[0];
  const userInitial = firstName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen pb-24 pt-6">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-6 mb-6"
      >
        <h1 className="font-fredoka text-2xl font-semibold text-foreground">
          Perfil
        </h1>
      </motion.header>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mx-6 mb-8"
      >
        <div className="card-glass p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground text-2xl font-fredoka font-bold">
              {userInitial}
            </div>
            <div>
              <h2 className="font-fredoka text-xl font-semibold text-foreground">
                {firstName}
              </h2>
              <p className="text-sm text-muted-foreground">
                {userEmail || 'Membro desde Nov 2024'}
              </p>
            </div>
          </div>
          
          {/* Progress Summary */}
          <div className="mt-5 pt-5 border-t border-border">
            <div className="flex items-center justify-around">
              <div className="text-center">
                <p className="font-fredoka text-2xl font-bold text-foreground">0</p>
                <p className="text-xs text-muted-foreground">Aulas completas</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="font-fredoka text-2xl font-bold text-foreground">0</p>
                <p className="text-xs text-muted-foreground">Dias seguidos</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="font-fredoka text-2xl font-bold text-primary">✨</p>
                <p className="text-xs text-muted-foreground">Iniciante</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Settings Groups */}
      <div className="px-6 space-y-6">
        {settingsGroups.map((group, groupIndex) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + groupIndex * 0.1 }}
          >
            <h3 className="font-fredoka text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              {group.title}
            </h3>
            <div className="card-glass overflow-hidden divide-y divide-border">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                      <Icon className="w-5 h-5 text-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground text-sm">
                        {item.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}

        {/* Logout Button */}
        {onLogout && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <button
              onClick={onLogout}
              className="w-full card-glass flex items-center gap-4 p-4 hover:bg-destructive/10 transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                <LogOut className="w-5 h-5 text-destructive" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-destructive text-sm">
                  Sair da conta
                </p>
                <p className="text-xs text-muted-foreground">
                  Desconectar do app
                </p>
              </div>
            </button>
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="px-6 mt-10 text-center"
      >
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <span className="text-sm">Feito com</span>
          <Heart className="w-4 h-4 text-primary" fill="currentColor" />
          <span className="text-sm">para você</span>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          Mãe Jovem Conectada © 2024 • v1.0.0
        </p>
      </motion.div>
    </div>
  );
}
