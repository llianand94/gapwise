'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/page';
import { SkillForm } from './skill-form';

/** "Add skill" button that unfolds the form; it folds back once saved or cancelled. */
export function SkillAdd() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {!open && (
        <Button variant="primary" onClick={() => setOpen(true)}>
          Add skill
        </Button>
      )}
      {open && (
        <Card className="basis-full">
          <SkillForm onDone={() => setOpen(false)} />
        </Card>
      )}
    </>
  );
}
