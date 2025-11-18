/**
 * Status Badge Component
 */

import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: 'activo' | 'inactivo' | 'pagado' | 'pendiente' | 'vencido';
  className?: string;
}

const statusConfig = {
  activo: {
    label: 'Activo',
    className: 'bg-primary/20 text-primary',
  },
  inactivo: {
    label: 'Inactivo',
    className: 'bg-muted text-muted-foreground',
  },
  pagado: {
    label: 'Pagado',
    className: 'bg-primary/20 text-primary',
  },
  pendiente: {
    label: 'Pendiente',
    className: 'bg-secondary/20 text-secondary',
  },
  vencido: {
    label: 'Vencido',
    className: 'bg-destructive/20 text-destructive',
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
