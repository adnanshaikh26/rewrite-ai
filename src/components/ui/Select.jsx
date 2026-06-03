import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn.js';

export default function Select({
  label,
  value,
  onChange,
  options = [],
  className,
  disabled,
  id,
}) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <label
          htmlFor={selectId}
          className="text-xs font-medium text-secondary"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={cn(
            'w-full appearance-none rounded-lg border bg-surface-panel py-2 pl-3 pr-9 text-sm text-primary',
            'border-[var(--border-default)] transition-colors duration-200',
            'hover:border-slate-300 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'dark:hover:border-slate-600'
          )}
        >
          {options.map((opt) => (
            <option key={opt.id ?? opt.value} value={opt.id ?? opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          aria-hidden
        />
      </div>
    </div>
  );
}
