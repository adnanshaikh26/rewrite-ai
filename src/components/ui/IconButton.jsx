import { cn } from '../../utils/cn.js';

export default function IconButton({
  children,
  label,
  className,
  ...props
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        'inline-flex h-9 w-9 items-center justify-center rounded-lg',
        'text-secondary transition-colors duration-200',
        'hover:bg-surface-muted hover:text-primary',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
