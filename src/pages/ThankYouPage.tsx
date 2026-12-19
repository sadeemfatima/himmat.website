import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import { formatPkr } from '../data/seedProjects';
import { DonateSteps } from '../components/DonateSteps';

function formatReceiptDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function ThankYouPage() {
  const { receiptNumber } = useParams<{ receiptNumber: string }>();
  const { getDonationByReceipt, getProjectById } = useHimmat();

  const donation = receiptNumber ? getDonationByReceipt(receiptNumber) : undefined;
  const project = donation ? getProjectById(donation.projectId) : undefined;

  if (!donation) {
    return (
      <section className="bg-[#F7F8FA] py-16 lg:py-24">
        <div className="max-w-[560px] mx-auto px-4 sm:px-6 text-left space-y-4">
          <h1 className="font-display text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827]">
            Receipt not found
          </h1>
          <p className="text-[16px] text-[#6B7280]">
            This receipt is not in this browser.
          </p>
          <Link
            to="/explore"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium whitespace-nowrap transition-colors"
          >
            Explore more
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F7F8FA] py-12 lg:py-16 min-h-[calc(100vh-72px)]">
      <div className="max-w-[600px] mx-auto px-4 sm:px-6 space-y-8">
        <DonateSteps activeStep="done" />

        <div className="bg-white rounded-lg border border-[#E5E7EB] p-6 sm:p-8 space-y-6 text-left">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] flex items-center justify-center text-[#0B6B4F]">
              <CheckCircle2 size={20} strokeWidth={1.75} aria-hidden="true" />
            </div>
            <h1 className="font-display text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827]">
              Thank you
            </h1>
            <p className="text-[16px] text-[#6B7280]">
              Your demo pledge is saved in this browser.
            </p>
          </div>

          <div className="rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] px-5 py-2">
            <dl className="divide-y divide-[#E5E7EB] m-0 text-[14px] tabular-nums">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6B7280]">Project</dt>
                <dd className="font-medium text-[#111827] text-right max-w-[30ch]">
                  {project?.title ?? donation.projectTitle}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6B7280]">Amount</dt>
                <dd className="font-medium text-[#0B6B4F] text-right">
                  {formatPkr(donation.amountPkr)}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6B7280]">Method</dt>
                <dd className="font-medium text-[#111827] text-right">
                  {donation.paymentMethod} ({donation.maskedAccount})
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6B7280]">Date</dt>
                <dd className="font-medium text-[#111827] text-right">
                  {formatReceiptDate(donation.createdAt)}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6B7280]">Receipt #</dt>
                <dd className="font-mono font-medium text-[#111827] text-right">
                  {donation.receiptNumber}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <Link
              to="/explore"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium whitespace-nowrap transition-colors"
            >
              <span>Explore more</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <Link
              to={`/projects/${donation.projectId}`}
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F7F8FA] text-[#111827] text-[14px] font-medium whitespace-nowrap transition-colors"
            >
              Back to project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
