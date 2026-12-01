import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'rose' | 'ghost';
}

export function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonProps) {
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    rose: 'btn-rose',
    ghost: 'btn-ghost',
  }[variant];

  return (
    <button className={cn(variantClasses, className)} {...props}>
      {children}
    </button>
  );
}
