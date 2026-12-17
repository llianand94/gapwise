import Link from 'next/link';
import type { ComponentProps } from 'react';

const variants = {
  primary: 'bg-accent text-white hover:bg-accent-hover',
  secondary: 'border border-slate-300 hover:bg-slate-100',
  danger: 'border border-red-200 text-red-600 hover:bg-red-50',
};

const sizes = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2',
};

type Style = {
  variant?: keyof typeof variants;
  /** Defaults to md for primary and sm for secondary. */
  size?: keyof typeof sizes;
};

function style({ variant = 'secondary', size, className = '' }: Style & { className?: string }) {
  const resolved = size ?? (variant === 'primary' ? 'md' : 'sm');
  return `inline-flex items-center justify-center rounded ${variants[variant]} ${sizes[resolved]} ${className}`;
}

export function Button({ variant, size, className, ...props }: ComponentProps<'button'> & Style) {
  return <button className={style({ variant, size, className })} {...props} />;
}

/** A link that looks like a Button. */
export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & Style) {
  return <Link className={style({ variant, size, className })} {...props} />;
}
