import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type BadgeTone = 'neutral' | 'optimal' | 'standard' | 'alert';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-[var(--surface-subtle)] text-[var(--muted)] border-[var(--border)]',
  optimal: 'bg-[var(--optimal-bg)] text-[var(--optimal)] border-[var(--optimal)]/25',
  standard: 'bg-[var(--standard-bg)] text-[var(--standard)] border-[var(--standard)]/25',
  alert: 'bg-[var(--alert-bg)] text-[var(--alert)] border-[var(--alert)]/25',
};

export function Badge({ tone = 'neutral', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium tracking-tight',
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}
