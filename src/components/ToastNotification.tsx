import React from 'react';
import { useShop } from '../context/ShopContext';
import { CheckCircle2, ShoppingBag, Heart, Info, X } from 'lucide-react';

export const ToastNotification: React.FC = () => {
  const { toasts, removeToast } = useShop();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[9999] flex flex-col gap-3 max-w-[380px] w-full pointer-events-none">
      {toasts.map((toast) => {
        let IconComponent = Info;
        let iconColorClass = 'text-accent-gold';

        if (toast.type === 'success') {
          IconComponent = CheckCircle2;
          iconColorClass = 'text-status-success';
        }

        return (
          <div
            key={toast.id}
            className="animate-[fadeIn_0.3s_ease-out] pointer-events-auto bg-white border border-border-light shadow-lg rounded-2xl p-4 pr-5 flex items-start gap-3.5"
          >
            <IconComponent size={20} className={`mt-[2px] shrink-0 ${iconColorClass}`} />
            <div className="flex-1">
              <div className="font-heading font-semibold text-[0.95rem] text-text-primary mb-0.5">
                {toast.title}
              </div>
              <div className="text-[0.825rem] text-text-secondary">
                {toast.message}
              </div>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-text-muted p-0.5 rounded transition-colors hover:bg-gray-100 hover:text-text-primary"
              aria-label="Close notification"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
