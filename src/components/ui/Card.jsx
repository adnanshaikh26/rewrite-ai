import { cn } from '../../utils/cn.js';

export default function Card({ children, className, ...props }) {
  return (
    <div className={cn('panel-card flex flex-col', className)} {...props}>
      {children}
    </div>
  );
}
