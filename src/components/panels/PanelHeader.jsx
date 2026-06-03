import Badge from '../ui/Badge.jsx';
import { cn } from '../../utils/cn.js';

export default function PanelHeader({ title, badge, children, className }) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 border-b border-[var(--border-default)] px-4 py-3 sm:px-5',
        className
      )}
    >
      <h2 className="text-sm font-semibold text-primary">{title}</h2>
      {badge && <Badge variant="accent">{badge}</Badge>}
      {children && (
        <div className="ml-auto flex items-center gap-2">{children}</div>
      )}
    </div>
  );
}
