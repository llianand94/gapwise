'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

/**
 * A dropdown that closes on outside click and Escape. `trigger` draws the button that opens it;
 * `children` may be a function to get a `close` callback.
 */
export function Dropdown({
  trigger,
  children,
  align = 'left',
}: {
  align?: 'left' | 'right';
  trigger: (state: { open: boolean; toggle: () => void }) => ReactNode;
  children: ReactNode | ((close: () => void) => ReactNode);
}) {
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
      {trigger({ open, toggle: () => setOpen(!open) })}
      {open && (
        // no close-on-click here: it would unmount a form before the browser submits it
        <div
          className={`absolute ${align === 'right' ? 'right-0' : 'left-0'} z-10 mt-1 min-w-36 rounded-lg border border-slate-200 bg-white py-1 shadow-md`}
        >
          {typeof children === 'function' ? children(() => setOpen(false)) : children}
        </div>
      )}
    </div>
  );
}

/** The "⋮" button with a dropdown. */
export function RowMenu({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Dropdown
      align="right"
      trigger={({ open, toggle }) => (
        <button
          type="button"
          aria-label={label}
          aria-expanded={open}
          onClick={toggle}
          className="rounded px-3 py-1 text-2xl leading-none text-slate-500 hover:bg-slate-100"
        >
          ⋮
        </button>
      )}
    >
      {children}
    </Dropdown>
  );
}

export const menuItemClass = 'block w-full px-3 py-1.5 text-left text-sm hover:bg-slate-100';
