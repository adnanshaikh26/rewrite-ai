import { MODE_LIST } from '../../constants/modes.js';
import { useApp } from '../../hooks/useApp.js';
import { cn } from '../../utils/cn.js';

export default function ModeTabs() {
  const { mode, setMode, isLoading, resetError } = useApp();

  const handleSelect = (id) => {
    if (isLoading) return;
    setMode(id);
    resetError();
  };

  return (
    <div
      role="tablist"
      aria-label="Rewrite mode"
      className="flex flex-wrap gap-1.5"
    >
      {MODE_LIST.map((item) => {
        const isActive = mode === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled={isLoading}
            onClick={() => handleSelect(item.id)}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
              'disabled:cursor-not-allowed disabled:opacity-50',
              isActive
                ? 'bg-accent text-white shadow-sm'
                : 'bg-surface-muted text-secondary hover:bg-surface-muted/80 hover:text-primary'
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
