import { cn } from '../../utils/cn.js';

export default function Badge({ children, className, variant = 'default' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variant === 'default' &&
          'bg-surface-muted text-secondary dark:bg-slate-700 dark:text-slate-300',
        variant === 'accent' && 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
        className
      )}
    >
      {children}
    </span>
  );
}
