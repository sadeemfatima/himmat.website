import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Create',
    body: 'Add a title, goal, timeline, and description.',
  },
  {
    number: '02',
    title: 'Share',
    body: 'Publish to Explore and invite supporters.',
  },
  {
    number: '03',
    title: 'Deliver',
    body: 'Track progress and share milestone updates.',
  },
];

const FAQ_ITEMS = [
  {
    id: 'faq-safe',
    question: 'Is my payment safe?',
    answer: 'Yes. Payments are demo only — no real money moves.',
  },
  {
    id: 'faq-goal',
    question: 'What if a goal is not reached?',
    answer: 'In this demo, totals stay saved locally in your browser.',
  },
  {
    id: 'faq-who',
    question: 'Who can start a campaign?',
    answer: 'Any university student, lab team, or campus startup in Pakistan.',
  },
  {
    id: 'faq-cost',
    question: 'How much does it cost?',
    answer: 'Nothing. Himmat is free to use in demo mode.',
  },
];

export function HowItWorksPage() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  function toggleFaq(id: string) {
    setOpenFaqId((prev) => (prev === id ? null : id));
  }

  return (
    <div>
      <section className="bg-white border-b border-[#E5E7EB] py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
          <div className="space-y-2">
            <h1 className="font-display text-[30px] sm:text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827]">
              How it works
            </h1>
            <p className="text-[16px] text-[#6B7280]">
              Three steps from prototype idea to campus funding.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 list-none p-0 m-0">
            {STEPS.map((step) => (
              <li
                key={step.number}
                className="bg-white rounded-lg border border-[#E5E7EB] p-6 space-y-2"
              >
                <span className="font-display text-[14px] font-semibold text-[#0B6B4F] tabular-nums">
                  {step.number}
                </span>
                <h2 className="font-display text-[18px] leading-[1.3] font-semibold tracking-[-0.02em] text-[#111827]">
                  {step.title}
                </h2>
                <p className="text-[16px] leading-[1.55] text-[#6B7280]">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
          <h2 className="font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111827]">
            Frequently asked questions
          </h2>

          <div className="max-w-[760px] bg-white rounded-lg border border-[#E5E7EB] divide-y divide-[#E5E7EB] overflow-hidden">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full flex items-center justify-between gap-4 min-h-[56px] px-6 py-4 text-left text-[16px] font-medium text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={18}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className={`shrink-0 text-[#6B7280] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#111827]' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-6 pb-5 pt-2 text-[16px] leading-[1.55] text-[#6B7280] border-t border-[#E5E7EB]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/explore"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium whitespace-nowrap transition-colors"
            >
              <span>Explore projects</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <Link
              to="/start"
              className="inline-flex items-center min-h-[44px] px-2 text-[14px] font-medium text-[#0B6B4F] hover:text-[#08523D] underline underline-offset-4 whitespace-nowrap transition-colors"
            >
              Start a campaign
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
