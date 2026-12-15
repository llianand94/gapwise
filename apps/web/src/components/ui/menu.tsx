'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

/** The "⋮" button with a dropdown; closes on outside click and Escape. */
export function RowMenu({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="rounded px-3 py-1 text-2xl leading-none text-slate-500 hover:bg-slate-100"
      >
        ⋮
      </button>
      {open && (
        // no close-on-click here: it would unmount a form before the browser submits it
        <div className="absolute right-0 z-10 mt-1 min-w-32 rounded-lg border border-slate-200 bg-white py-1 shadow-md">
          {children}
        </div>
      )}
    </div>
  );
}

export const menuItemClass = 'block w-full px-3 py-1.5 text-left text-sm hover:bg-slate-100';
