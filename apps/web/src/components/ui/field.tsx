import type { ComponentProps } from 'react';

const base = 'rounded border border-zinc-300 bg-transparent';
const regular = `${base} w-full px-3 py-2`;
const compact = `${base} px-2 py-1 text-sm`;

type Size = { compact?: boolean };

function style({ compact: isCompact }: Size, className = '') {
  return `${isCompact ? compact : regular} ${className}`;
}

export function Input({ compact, className, ...props }: ComponentProps<'input'> & Size) {
  return <input className={style({ compact }, className)} {...props} />;
}

export function Textarea({ compact, className, ...props }: ComponentProps<'textarea'> & Size) {
  return <textarea className={style({ compact }, className)} {...props} />;
}

export function Select({ compact, className, ...props }: ComponentProps<'select'> & Size) {
  return <select className={style({ compact }, className)} {...props} />;
}
