import { Check } from 'lucide-react';

export type DonateStepKey = 'amount' | 'payment' | 'done';

const STEPS: { key: DonateStepKey; label: string; number: number }[] = [
  { key: 'amount', label: 'Amount', number: 1 },
  { key: 'payment', label: 'Payment', number: 2 },
  { key: 'done', label: 'Done', number: 3 },
];

export function DonateSteps({ activeStep }: { activeStep: DonateStepKey }) {
  const activeIndex = STEPS.findIndex((step) => step.key === activeStep);

  return (
    <nav
      aria-label="Donation progress"
      className="bg-white rounded-lg border border-[#E5E7EB] px-4 py-4 sm:px-6"
    >
      <ol className="flex items-center justify-between gap-2 sm:gap-4 list-none p-0 m-0">
        {STEPS.map((step, index) => {
          const isCompleted =
            index < activeIndex || (activeStep === 'done' && index === activeIndex);
          const isCurrent = index === activeIndex && activeStep !== 'done';

          return (
            <li
              key={step.key}
              aria-current={isCurrent ? 'step' : undefined}
              className="flex-1 flex items-center gap-2 sm:gap-3 min-w-0"
            >
              <span
                className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-[14px] font-medium shrink-0 tabular-nums transition-colors ${
                  isCompleted
                    ? 'bg-[#0B6B4F] text-white'
                    : isCurrent
                      ? 'bg-[#111827] text-white'
                      : 'bg-[#F7F8FA] border border-[#E5E7EB] text-[#6B7280]'
                }`}
              >
                {isCompleted ? (
                  <Check size={14} strokeWidth={2} aria-hidden="true" />
                ) : (
                  step.number
                )}
              </span>

              <span
                className={`text-[14px] whitespace-nowrap ${
                  isCompleted || isCurrent
                    ? 'font-medium text-[#111827]'
                    : 'font-normal text-[#6B7280]'
                }`}
              >
                {step.label}
              </span>

              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`hidden sm:block flex-1 h-[1px] ${
                    index < activeIndex ? 'bg-[#0B6B4F]' : 'bg-[#E5E7EB]'
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
