import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useOMS } from '../../context/OMSContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useOMS();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'warning'
            ? AlertTriangle
            : toast.type === 'info'
            ? Info
            : CheckCircle2;
        const colors =
          toast.type === 'warning'
            ? 'border-amber-200 bg-amber-50 text-amber-900'
            : toast.type === 'info'
            ? 'border-blue-200 bg-blue-50 text-blue-900'
            : 'border-emerald-200 bg-emerald-50 text-emerald-900';

        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-sm shadow-lg ${colors}`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="ml-2 rounded p-0.5 opacity-70 hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
