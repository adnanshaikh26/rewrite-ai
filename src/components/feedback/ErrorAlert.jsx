import { AlertCircle, X } from 'lucide-react';
import { useApp } from '../../hooks/useApp.js';
import { cn } from '../../utils/cn.js';

export default function ErrorAlert({ className }) {
  const { error, resetError } = useApp();

  if (!error) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={cn(
        'mx-4 mb-3 flex items-start gap-3 rounded-lg border px-4 py-3 sm:mx-5',
        'border-red-200 bg-red-50 text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200',
        className
      )}
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <p className="flex-1 text-sm">{error}</p>
      <button
        type="button"
        onClick={resetError}
        className="shrink-0 rounded p-0.5 opacity-70 transition-opacity hover:opacity-100"
        aria-label="Dismiss error"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
