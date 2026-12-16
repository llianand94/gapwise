import type { ApplicationStatus } from '@gapwise/shared';
import { StatusBadge } from './status-badge';

const STEPS = ['applied', 'interview', 'offer'] as const;

/** applied → interview → offer; rejected and withdrawn end the pipeline, so they get a badge. */
export function ApplicationStepper({ status }: { status: ApplicationStatus }) {
  const current = STEPS.indexOf(status as (typeof STEPS)[number]);
  if (current === -1) return <StatusBadge status={status} />;

  return (
    <ol className="flex items-center px-1" aria-label={`Status: ${status}`}>
      {STEPS.map((step, index) => {
        const reached = index <= current;
        return (
          <li key={step} className="flex items-center">
            {index > 0 && (
              <span
                className={`mx-2 h-0.5 w-10 ${reached ? 'bg-accent' : 'bg-slate-200'}`}
                aria-hidden
              />
            )}
            <span className="flex items-center gap-1.5">
              <span
                className={`size-3 rounded-full ${
                  index === current
                    ? 'bg-accent ring-4 ring-accent-ring'
                    : reached
                      ? 'bg-accent'
                      : 'border-2 border-slate-300 bg-white'
                }`}
                aria-hidden
              />
              <span
                className={`text-sm ${
                  index === current ? 'font-medium text-accent-text' : 'text-slate-500'
                }`}
              >
                {step}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
