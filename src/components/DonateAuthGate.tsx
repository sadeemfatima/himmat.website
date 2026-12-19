import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';

interface DonateAuthGateProps {
  returnTo: string;
  projectTitle?: string;
}

export function DonateAuthGate({ returnTo }: DonateAuthGateProps) {
  const redirectState = {
    from: returnTo,
    reason: 'Donate',
  };

  return (
    <section className="bg-[#F7F8FA] py-16 lg:py-24">
      <div className="max-w-[440px] mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-lg border border-[#E5E7EB] p-8 space-y-6 text-left">
          <div className="w-10 h-10 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] flex items-center justify-center text-[#111827]">
            <Lock size={18} strokeWidth={1.75} aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111827]">
              Log in to donate
            </h1>
            <p className="text-[16px] text-[#6B7280]">
              Sign in or create a free account to continue to the donation form.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <Link
              to="/login"
              state={redirectState}
              className="flex-1 inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium whitespace-nowrap transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              state={redirectState}
              className="flex-1 inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F7F8FA] text-[#111827] text-[14px] font-medium whitespace-nowrap transition-colors"
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
