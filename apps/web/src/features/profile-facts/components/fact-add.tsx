'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/page';
import { FactForm } from './fact-form';

/** "Add fact" button that unfolds the form; it folds back once saved or cancelled. */
export function FactAdd() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {!open && (
        <Button variant="primary" onClick={() => setOpen(true)}>
          Add fact
        </Button>
      )}
      {open && (
        <Card className="basis-full">
          <FactForm onDone={() => setOpen(false)} />
        </Card>
      )}
    </>
  );
}
