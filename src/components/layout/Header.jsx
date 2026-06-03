import { Sparkles } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle.jsx';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-default)] bg-surface-panel/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-indigo-600 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-primary">
              RewriteAI
            </h1>
            <p className="hidden text-xs text-muted sm:block">
              AI-powered writing assistant
            </p>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
