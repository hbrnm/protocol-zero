import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--accent)] text-[var(--accent-fg)] hover:opacity-90 border border-transparent',
  secondary:
    'bg-[var(--surface)] text-[var(--fg)] border border-[var(--border)] hover:bg-[var(--surface-subtle)]',
  ghost:
    'bg-transparent text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-subtle)] border border-transparent',
  danger:
    'bg-[var(--alert-bg)] text-[var(--alert)] border border-[var(--alert)]/30 hover:opacity-90',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-xs font-medium rounded-lg',
  md: 'h-11 px-4 text-sm font-medium rounded-lg',
  icon: 'h-11 w-11 rounded-lg flex items-center justify-center',
};

export function Button({
  variant = 'secondary',
  size = 'md',
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]/40 disabled:pointer-events-none disabled:opacity-40 cursor-pointer',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
