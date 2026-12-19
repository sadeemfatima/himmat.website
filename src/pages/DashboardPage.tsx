import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Heart, Plus, Receipt } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import {
  formatPkr,
  getFundingPercent,
  getProjectFundingStatus,
} from '../data/seedProjects';
import { ProgressBar } from '../components/ProgressBar';

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

interface PublishState {
  publishedTitle?: string;
  publishedId?: string;
}

export function DashboardPage() {
  const { userCampaigns, userDonations } = useHimmat();
  const location = useLocation();
  const publishState = (location.state as PublishState | null) ?? null;

  const totalDonated = userDonations.reduce((sum, item) => sum + item.amountPkr, 0);

  return (
    <div>
      <section className="bg-white border-b border-[#E5E7EB] py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-display text-[30px] sm:text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827] text-left">
              Dashboard
            </h1>
            <Link
              to="/start"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors"
            >
              <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Start a campaign</span>
            </Link>
          </div>

          {publishState?.publishedTitle && (
            <div
              role="status"
              aria-live="polite"
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] px-4 py-3 text-left"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} strokeWidth={1.75} className="text-[#0B6B4F] shrink-0" aria-hidden="true" />
                <p className="text-[14px] text-[#111827]">
                  <span className="font-medium">Published:</span> {publishState.publishedTitle}
                </p>
              </div>
              {publishState.publishedId && (
                <Link
                  to={`/projects/${publishState.publishedId}`}
                  className="inline-flex items-center gap-1 min-h-[44px] text-[14px] font-medium text-[#0B6B4F] underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>View</span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              )}
            </div>
          )}

          <div
            aria-label="Account summary stats"
            className="grid grid-cols-1 md:grid-cols-3 border border-[#E5E7EB] rounded-lg divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]"
          >
            <div className="p-6 text-center space-y-1">
              <p className="font-display text-[36px] leading-[1.1] font-semibold tracking-[-0.02em] text-[#111827] tabular-nums">
                {userCampaigns.length}
              </p>
              <p className="text-[14px] text-[#6B7280]">Campaigns</p>
            </div>
            <div className="p-6 text-center space-y-1">
              <p className="font-display text-[36px] leading-[1.1] font-semibold tracking-[-0.02em] text-[#111827] tabular-nums">
                {formatPkr(totalDonated)}
              </p>
              <p className="text-[14px] text-[#6B7280]">Donated</p>
            </div>
            <div className="p-6 text-center space-y-1">
              <p className="font-display text-[36px] leading-[1.1] font-semibold tracking-[-0.02em] text-[#111827] tabular-nums">
                {userDonations.length}
              </p>
              <p className="text-[14px] text-[#6B7280]">Donations</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-12 lg:py-16 min-h-[420px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
          <div className="space-y-6">
            <h2 className="font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111827]">
              Your campaigns
            </h2>

            {userCampaigns.length === 0 ? (
              <div className="bg-white rounded-lg border border-[#E5E7EB] p-8 space-y-2 max-w-[480px]">
                <p className="text-[16px] font-medium text-[#111827]">
                  No campaigns yet
                </p>
                <p className="text-[14px] text-[#6B7280]">
                  Use Start a campaign above to launch one.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userCampaigns.map((campaign) => {
                  const percent = getFundingPercent(campaign.raisedPkr, campaign.goalPkr);
                  const status = getProjectFundingStatus(campaign);
                  return (
                    <article
                      key={campaign.id}
                      className="card-hover bg-white rounded-lg border border-[#E5E7EB] p-6 space-y-4"
                    >
                      <div className="space-y-1">
                        <p className="text-[14px] text-[#6B7280]">{campaign.category}</p>
                        <h3 className="font-display text-[18px] leading-[1.3] font-semibold tracking-[-0.02em] text-[#111827] truncate">
                          <Link
                            to={`/projects/${campaign.id}`}
                            className="hover:text-[#0B6B4F] transition-colors"
                          >
                            {campaign.title}
                          </Link>
                        </h3>
                      </div>

                      <div className="space-y-2 tabular-nums">
                        <ProgressBar
                          label={`Funding progress for ${campaign.title}`}
                          percent={percent}
                        />
                        <div className="flex items-baseline justify-between gap-2 text-[14px]">
                          <span className="font-medium text-[#111827]">
                            {formatPkr(campaign.raisedPkr)}
                          </span>
                          <span className="font-medium text-[#0B6B4F]">{percent}%</span>
                        </div>
                        <p className="text-[14px] text-[#6B7280]">
                          {status.isClosed ? status.shortReason : `${campaign.daysLeft} days left`}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        {status.isClosed ? (
                          <button
                            type="button"
                            disabled
                            aria-disabled="true"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] text-[#6B7280] text-[14px] font-medium whitespace-nowrap cursor-not-allowed"
                          >
                            <CheckCircle2 size={16} strokeWidth={1.75} aria-hidden="true" />
                            <span>Funded</span>
                          </button>
                        ) : (
                          <Link
                            to={`/projects/${campaign.id}/donate`}
                            className="btn-donate flex-1 px-4 rounded-lg text-[15px] whitespace-nowrap"
                          >
                            <Heart size={16} strokeWidth={2.25} aria-hidden="true" className="shrink-0" />
                            <span>Donate</span>
                          </Link>
                        )}
                        <Link
                          to={`/projects/${campaign.id}`}
                          className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F7F8FA] text-[#111827] text-[14px] font-medium whitespace-nowrap transition-colors"
                        >
                          View
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111827]">
              Donation history
            </h2>

            {userDonations.length === 0 ? (
              <div className="bg-white rounded-lg border border-[#E5E7EB] p-8 space-y-4 max-w-[480px]">
                <div className="w-10 h-10 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] flex items-center justify-center text-[#111827]">
                  <Receipt size={18} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="text-[16px] font-medium text-[#111827]">
                    No donations yet
                  </p>
                  <p className="text-[14px] text-[#6B7280]">
                    Your receipts will appear here.
                  </p>
                </div>
                <Link
                  to="/explore"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F7F8FA] text-[#111827] text-[14px] font-medium whitespace-nowrap transition-colors"
                >
                  <span>Explore projects</span>
                  <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-[#E5E7EB] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <caption className="sr-only">Donation history</caption>
                    <thead>
                      <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-[14px] font-medium text-[#6B7280]">
                        <th scope="col" className="px-6 py-3">Date</th>
                        <th scope="col" className="px-6 py-3">Project</th>
                        <th scope="col" className="px-6 py-3">Method</th>
                        <th scope="col" className="px-6 py-3 text-right">Amount</th>
                        <th scope="col" className="px-6 py-3 text-right">Receipt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB] text-[14px] tabular-nums">
                      {userDonations.map((donation) => (
                        <tr key={donation.id} className="hover:bg-[#F7F8FA]">
                          <td className="px-6 py-3 text-[#6B7280] whitespace-nowrap">
                            {formatShortDate(donation.createdAt)}
                          </td>
                          <td className="px-6 py-3 font-medium text-[#111827] max-w-[260px]">
                            <Link
                              to={`/projects/${donation.projectId}`}
                              className="inline-flex items-center min-h-[44px] hover:text-[#0B6B4F] truncate max-w-full"
                            >
                              {donation.projectTitle}
                            </Link>
                          </td>
                          <td className="px-6 py-3 text-[#6B7280] whitespace-nowrap">
                            {donation.paymentMethod}
                          </td>
                          <td className="px-6 py-3 font-medium text-[#0B6B4F] text-right whitespace-nowrap">
                            {formatPkr(donation.amountPkr)}
                          </td>
                          <td className="px-6 py-3 text-right whitespace-nowrap">
                            <Link
                              to={`/thank-you/${donation.receiptNumber}`}
                              className="inline-flex items-center min-h-[44px] px-1 font-mono text-[14px] font-medium text-[#0B6B4F] underline underline-offset-4"
                            >
                              {donation.receiptNumber}
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
