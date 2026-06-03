import { Loader2 } from 'lucide-react';
import { useApp } from '../../hooks/useApp.js';
import { cn } from '../../utils/cn.js';

export default function LoadingOverlay({ className }) {
  const { isLoading } = useApp();

  if (!isLoading) return null;

  return (
    <div
      className={cn(
        'absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-b-xl',
        'bg-surface-panel/80 backdrop-blur-[2px]',
        className
      )}
      aria-live="polite"
      aria-busy="true"
    >
      <Loader2 className="h-8 w-8 animate-spin text-accent" />
      <p className="text-sm font-medium text-secondary">Rewriting your text…</p>
    </div>
  );
}
