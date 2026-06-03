import { Sparkles } from 'lucide-react';

export default function EmptyState({
  title = 'Your rewritten text will appear here',
  description = 'Enter text on the left, choose a mode, and click Rewrite to get started.',
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center animate-fade-in">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
        <Sparkles className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm font-medium text-primary">{title}</p>
        <p className="mt-1 max-w-xs text-xs text-muted">{description}</p>
      </div>
    </div>
  );
}
