import { CheckCircle2, Info, X } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useHimmat();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 w-[min(calc(100vw-3rem),360px)]"
    >
      {toasts.map((toast) => {
        const isSuccess = toast.tone === 'success';
        return (
          <div
            key={toast.id}
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="flex items-center justify-between gap-3 bg-[#111827] text-white border border-[#1F2937] rounded-lg px-4 py-2.5 shadow-[0_4px_12px_rgba(17,24,39,0.12)]"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {isSuccess ? (
                <CheckCircle2
                  size={18}
                  strokeWidth={1.75}
                  className="text-white shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Info
                  size={18}
                  strokeWidth={1.75}
                  className="text-[#D1D5DB] shrink-0"
                  aria-hidden="true"
                />
              )}
              <p className="text-[14px] font-medium leading-snug text-white text-left">
                {toast.text}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 rounded-lg text-[#D1D5DB] hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
            >
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
