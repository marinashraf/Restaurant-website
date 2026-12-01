import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, XCircle, X } from 'lucide-react';
import { useApp } from '@/context/AppStateContext';

const iconMap = {
  success: CheckCircle2,
  info: Info,
  error: XCircle,
};

const styleMap = {
  success: 'border-ember-200 bg-white text-charcoal-800',
  info: 'border-charcoal-200 bg-white text-charcoal-800',
  error: 'border-flame-200 bg-white text-charcoal-800',
};

const accentMap = {
  success: 'text-ember-500',
  info: 'text-charcoal-500',
  error: 'text-flame-500',
};

export default function ToastHost() {
  const { toasts, dismissToast } = useApp();

  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {toasts.map((t) => {
          const Icon = iconMap[t.type];
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className={`pointer-events-auto flex items-center gap-3 rounded-full border px-5 py-3 shadow-card ${styleMap[t.type]}`}
            >
              <Icon className={`h-5 w-5 ${accentMap[t.type]}`} />
              <span className="text-sm font-semibold">{t.message}</span>
              <button
                onClick={() => dismissToast(t.id)}
                className="ml-1 text-charcoal-400 transition hover:text-charcoal-700"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
