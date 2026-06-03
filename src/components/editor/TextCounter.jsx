import { cn } from '../../utils/cn.js';

export default function TextCounter({ words, characters, maxChars, className }) {
  const nearLimit = maxChars && characters > maxChars * 0.9;
  const overLimit = maxChars && characters > maxChars;

  return (
    <div
      className={cn(
        'flex items-center gap-3 text-xs text-muted',
        className
      )}
    >
      <span>
        <span className="font-medium text-secondary">{words}</span> words
      </span>
      <span className="text-[var(--border-default)]">|</span>
      <span className={cn(overLimit && 'text-[var(--color-error)]', nearLimit && !overLimit && 'text-amber-600 dark:text-amber-400')}>
        <span className="font-medium text-secondary">{characters}</span>
        {maxChars ? ` / ${maxChars}` : ''} characters
      </span>
    </div>
  );
}
