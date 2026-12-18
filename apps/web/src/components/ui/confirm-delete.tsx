'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useSubmit } from '@/lib/use-submit';
import { Button } from './button';

interface Props {
  /** Heading of the dialog, e.g. "Delete skill?". */
  title: string;
  /** What else goes away with it. */
  description?: string;
  /** The server action that deletes; it gets `fields` as form data. */
  action: (formData: FormData) => Promise<unknown>;
  /** Hidden form fields the action needs (ids). */
  fields: Record<string, string>;
  /** Called after a successful delete (the dialog is closed first). */
  onDone?: () => void;
  /** Draws the button that opens the dialog. */
  trigger: (open: () => void) => ReactNode;
}

/**
 * A confirm-before-delete flow: `trigger` opens a modal (a native <dialog>: focus trap, Esc and
 * the backdrop come with it) and the action runs only after "Delete". A failure shows inside it.
 */
export function ConfirmDelete({ title, description, action, fields, onDone, trigger }: Props) {
  const [open, setOpen] = useState(false);
  const { submit, error, pending } = useSubmit(
    action,
    () => {
      setOpen(false);
      onDone?.();
    },
    'Could not delete, try again.',
  );

  return (
    <>
      {trigger(() => setOpen(true))}
      {open &&
        createPortal(
          <Dialog title={title} onClose={() => !pending && setOpen(false)}>
            <form action={submit} className="space-y-4">
              {Object.entries(fields).map(([name, value]) => (
                <input key={name} type="hidden" name={name} value={value} />
              ))}
              <h2 className="text-lg font-medium">{title}</h2>
              {description && <p className="text-sm text-slate-600">{description}</p>}
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="flex justify-end gap-2">
                <Button type="button" disabled={pending} onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button variant="danger" size="sm" disabled={pending}>
                  {pending ? 'Deleting…' : 'Delete'}
                </Button>
              </div>
            </form>
          </Dialog>,
          document.body,
        )}
    </>
  );
}

function Dialog({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // a click on the backdrop lands on the dialog element itself
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="m-auto w-full max-w-md rounded-lg border border-slate-200 bg-white p-5 shadow-xl backdrop:bg-slate-900/40"
    >
      {children}
    </dialog>
  );
}
