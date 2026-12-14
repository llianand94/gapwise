import type { ComponentProps } from 'react';

const variants = {
  primary: 'bg-foreground text-background px-4 py-2',
  secondary: 'border border-zinc-300 px-3 py-1 text-sm hover:bg-zinc-100',
};

export function Button({
  variant = 'secondary',
  className = '',
  ...props
}: ComponentProps<'button'> & { variant?: keyof typeof variants }) {
  return <button className={`rounded ${variants[variant]} ${className}`} {...props} />;
}
