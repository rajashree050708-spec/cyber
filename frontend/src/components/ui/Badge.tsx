import { cn, capitalize } from '@/utils/helpers';
import { STATUS_COLORS } from '@/utils/constants';

interface BadgeProps {
  status: string;
  className?: string;
}

export default function Badge({ status, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        STATUS_COLORS[status] || 'bg-slate-500/20 text-slate-400 border-slate-500/30',
        className
      )}
    >
      {capitalize(status)}
    </span>
  );
}
