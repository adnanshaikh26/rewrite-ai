import { cn } from '../../utils/cn.js';

export default function TextArea({
  value,
  onChange,
  placeholder = 'Enter or paste your text here...',
  disabled = false,
  readOnly = false,
  maxLength,
  label,
  className,
  id = 'rewrite-textarea',
}) {
  return (
    <div className={cn('flex flex-1 flex-col', className)}>
      {label && (
        <label htmlFor={id} className="sr-only">
          {label}
        </label>
      )}
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        maxLength={maxLength}
        aria-label={label || 'Text input'}
        className={cn(
          'min-h-[200px] flex-1 resize-none rounded-lg border bg-transparent p-4 text-sm leading-relaxed text-primary',
          'border-[var(--border-default)] placeholder:text-muted',
          'transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20',
          'disabled:cursor-not-allowed disabled:opacity-60',
          readOnly && 'cursor-default bg-surface-muted/30'
        )}
      />
    </div>
  );
}
