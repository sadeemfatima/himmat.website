import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, CreditCard, Heart, Info, Smartphone } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import {
  formatPkr,
  getFundingPercent,
  getProjectFundingStatus,
} from '../data/seedProjects';
import type { PaymentMethod } from '../types/himmat';
import { ProjectImage } from '../components/ProjectImage';
import { ProgressBar } from '../components/ProgressBar';
import { DonateSteps } from '../components/DonateSteps';

const PRESET_AMOUNTS = [500, 1000, 2500, 5000];
const MIN_DONATION = 100;
const MAX_DONATION = 1000000;

const PAYMENT_METHODS: PaymentMethod[] = ['JazzCash', 'Easypaisa', 'Card'];

type DonateField = 'amount' | 'accountNumber';
type DonateErrors = Partial<Record<DonateField, string>>;

function formatCardDisplay(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatMobileDisplay(value: string): string {
  return value.replace(/\D/g, '').slice(0, 11);
}

export function DonatePage() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { getProjectById, projects, addDonation } = useHimmat();

  const defaultOpenProject =
    projects.find((item) => !getProjectFundingStatus(item).isClosed) ?? projects[0];
  const [selectedProjectId, setSelectedProjectId] = useState(
    id ?? defaultOpenProject?.id ?? '',
  );

  const project = id ? getProjectById(id) : getProjectById(selectedProjectId);

  const [amountInput, setAmountInput] = useState('1000');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('JazzCash');
  const [accountNumber, setAccountNumber] = useState('');
  const [hideName, setHideName] = useState(false);
  const [engagedPaymentStep, setEngagedPaymentStep] = useState(false);
  const [errors, setErrors] = useState<DonateErrors>({});

  const amountRef = useRef<HTMLInputElement>(null);
  const accountRef = useRef<HTMLInputElement>(null);

  if (!project) {
    return (
      <section className="bg-[#F7F8FA] py-16 lg:py-24">
        <div className="max-w-[600px] mx-auto px-4 sm:px-6 text-left space-y-4">
          <h1 className="font-display text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827]">
            Project not found
          </h1>
          <p className="text-[16px] text-[#6B7280]">
            Choose an active campaign to donate.
          </p>
          <Link
            to="/explore"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium transition-colors"
          >
            Explore projects
          </Link>
        </div>
      </section>
    );
  }

  const fundingStatus = getProjectFundingStatus(project);
  const parsedAmount = Number(amountInput.replace(/,/g, '').trim());
  const hasValidPreviewAmount =
    Number.isFinite(parsedAmount) && parsedAmount >= MIN_DONATION && parsedAmount <= MAX_DONATION;
  const activeStep = hasValidPreviewAmount && engagedPaymentStep ? 'payment' : 'amount';

  const currentPercent = getFundingPercent(project.raisedPkr, project.goalPkr);
  const projectedRaised = hasValidPreviewAmount
    ? project.raisedPkr + Math.round(parsedAmount)
    : project.raisedPkr;
  const projectedPercent = getFundingPercent(projectedRaised, project.goalPkr);

  const isCard = paymentMethod === 'Card';
  const accountLabel = isCard ? 'Card number' : `${paymentMethod} number`;
  const accountPlaceholder = isCard ? '16 digits' : '03XXXXXXXXX';

  function clearFieldError(field: DonateField) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleMethodChange(nextMethod: PaymentMethod) {
    const switchingCategory =
      (paymentMethod === 'Card') !== (nextMethod === 'Card');
    setPaymentMethod(nextMethod);
    setEngagedPaymentStep(true);
    clearFieldError('accountNumber');
    if (switchingCategory) {
      setAccountNumber('');
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!project || fundingStatus.isClosed) return;

    const nextErrors: DonateErrors = {};
    const trimmedAmount = amountInput.replace(/,/g, '').trim();
    const numericAmount = Number(trimmedAmount);

    if (!trimmedAmount) {
      nextErrors.amount = 'Enter an amount.';
    } else if (!Number.isFinite(numericAmount) || !/^\d+(\.\d{1,2})?$/.test(trimmedAmount)) {
      nextErrors.amount = 'Enter a valid amount in PKR.';
    } else if (numericAmount < MIN_DONATION) {
      nextErrors.amount = `Minimum is Rs ${MIN_DONATION}.`;
    } else if (numericAmount > MAX_DONATION) {
      nextErrors.amount = `Maximum is Rs ${MAX_DONATION.toLocaleString('en-PK')}.`;
    }

    const digitsOnly = accountNumber.replace(/\D/g, '');
    if (!digitsOnly) {
      nextErrors.accountNumber = isCard
        ? 'Enter a 16-digit card number.'
        : `Enter your ${paymentMethod} number.`;
    } else if (isCard) {
      if (digitsOnly.length !== 16) {
        nextErrors.accountNumber = `Enter 16 digits (${digitsOnly.length} entered).`;
      }
    } else if (!/^03\d{9}$/.test(digitsOnly)) {
      nextErrors.accountNumber = 'Use format 03XXXXXXXXX (11 digits).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.amount) {
        amountRef.current?.focus();
      } else if (nextErrors.accountNumber) {
        setEngagedPaymentStep(true);
        accountRef.current?.focus();
      }
      return;
    }

    const receipt = addDonation({
      projectId: project.id,
      amountPkr: numericAmount,
      paymentMethod,
      rawAccountNumber: digitsOnly,
      anonymous: hideName,
    });

    if (receipt) {
      navigate(`/thank-you/${receipt.receiptNumber}`, { replace: true });
    }
  }

  return (
    <section className="bg-[#F7F8FA] py-12 lg:py-16 min-h-[calc(100vh-72px)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 text-left">
          <h1 className="font-display text-[30px] sm:text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827]">
            Donate
          </h1>
          <p
            role="note"
            className="inline-flex items-center gap-2 rounded-lg bg-white border border-[#E5E7EB] px-3.5 py-2 text-[14px] text-[#6B7280]"
          >
            <Info size={16} strokeWidth={1.75} className="text-[#111827] shrink-0" aria-hidden="true" />
            <span>Demo only — no real money moves.</span>
          </p>
        </div>

        <DonateSteps activeStep={activeStep} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {fundingStatus.isClosed ? (
            <div className="lg:col-span-7 bg-white rounded-lg border border-[#E5E7EB] p-8 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-1.5 text-[14px] font-medium text-[#6B7280]">
                <CheckCircle2 size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Funded</span>
              </div>
              <p className="text-[16px] text-[#6B7280]">{fundingStatus.explanation}</p>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <Link
                  to="/explore"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium whitespace-nowrap transition-colors"
                >
                  Explore projects
                </Link>
                <Link
                  to={`/projects/${project.id}`}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F7F8FA] text-[#111827] text-[14px] font-medium whitespace-nowrap transition-colors"
                >
                  View project
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 bg-white rounded-lg border border-[#E5E7EB] p-6 sm:p-8 space-y-6 text-left"
            >
              {!id && (
                <div className="space-y-2 pb-6 border-b border-[#E5E7EB]">
                  <label
                    htmlFor="donate-project"
                    className="block text-[14px] font-medium text-[#111827]"
                  >
                    Project
                  </label>
                  <select
                    id="donate-project"
                    value={project.id}
                    onChange={(event) => setSelectedProjectId(event.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-lg border border-[#E5E7EB] bg-white text-[14px] text-[#111827] cursor-pointer"
                  >
                    {projects.map((item) => {
                      const itemStatus = getProjectFundingStatus(item);
                      return (
                        <option key={item.id} value={item.id}>
                          {item.title} {itemStatus.isClosed ? '(Funded)' : ''}
                        </option>
                      );
                    })}
                  </select>
                </div>
              )}

              <div className="space-y-3">
                <label
                  htmlFor="donate-amount"
                  className="block font-display text-[18px] font-semibold tracking-[-0.02em] text-[#111827]"
                >
                  Amount (PKR)
                </label>

                <div
                  role="group"
                  aria-label="Preset donation amounts"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                >
                  {PRESET_AMOUNTS.map((preset) => {
                    const selected = Number(amountInput.replace(/,/g, '')) === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setAmountInput(String(preset));
                          clearFieldError('amount');
                        }}
                        aria-pressed={selected}
                        className={`min-h-[48px] px-3 rounded-lg border text-[14px] tabular-nums cursor-pointer whitespace-nowrap ${
                          selected
                            ? 'btn-donate-chip-active'
                            : 'bg-white border-[#E5E7EB] text-[#111827] font-medium hover:border-[#6B7280] transition-colors'
                        }`}
                      >
                        Rs {preset.toLocaleString('en-PK')}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-1.5">
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 text-[14px] font-medium text-[#6B7280]"
                    >
                      Rs
                    </span>
                    <input
                      ref={amountRef}
                      id="donate-amount"
                      type="text"
                      inputMode="numeric"
                      value={amountInput}
                      onChange={(event) => {
                        setAmountInput(event.target.value);
                        clearFieldError('amount');
                      }}
                      aria-invalid={Boolean(errors.amount)}
                      aria-describedby={errors.amount ? 'donate-amount-error' : undefined}
                      placeholder="Min 100"
                      className={`w-full min-h-[44px] pl-10 pr-4 rounded-lg border text-[16px] font-medium text-[#111827] tabular-nums bg-white ${
                        errors.amount ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
                      }`}
                    />
                  </div>
                  {errors.amount && (
                    <p
                      id="donate-amount-error"
                      role="alert"
                      className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                    >
                      <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{errors.amount}</span>
                    </p>
                  )}
                </div>
              </div>

              <fieldset
                onFocus={() => setEngagedPaymentStep(true)}
                className="space-y-4 border-0 p-0 m-0 pt-6 border-t border-[#E5E7EB]"
              >
                <legend className="font-display text-[18px] font-semibold tracking-[-0.02em] text-[#111827] mb-3">
                  Payment method
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {PAYMENT_METHODS.map((method) => {
                    const selected = paymentMethod === method;
                    const Icon = method === 'Card' ? CreditCard : Smartphone;
                    return (
                      <label
                        key={method}
                        className={`flex items-center justify-center gap-2 min-h-[44px] px-3 rounded-lg border cursor-pointer transition-colors ${
                          selected
                            ? 'border-[#0B6B4F] bg-[#F7F8FA] text-[#111827]'
                            : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#6B7280] hover:text-[#111827]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={selected}
                          onChange={() => handleMethodChange(method)}
                          className="h-4 w-4 accent-[#0B6B4F] shrink-0"
                        />
                        <Icon size={16} strokeWidth={1.75} className="hidden sm:block shrink-0" aria-hidden="true" />
                        <span className="text-[14px] font-medium whitespace-nowrap">{method}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="donate-account"
                    className="block text-[14px] font-medium text-[#111827]"
                  >
                    {accountLabel}
                  </label>
                  <input
                    ref={accountRef}
                    id="donate-account"
                    type="text"
                    inputMode="numeric"
                    value={accountNumber}
                    onFocus={() => setEngagedPaymentStep(true)}
                    onChange={(event) => {
                      const formatted = isCard
                        ? formatCardDisplay(event.target.value)
                        : formatMobileDisplay(event.target.value);
                      setAccountNumber(formatted);
                      clearFieldError('accountNumber');
                    }}
                    aria-invalid={Boolean(errors.accountNumber)}
                    aria-describedby={errors.accountNumber ? 'donate-account-error' : undefined}
                    placeholder={accountPlaceholder}
                    className={`w-full min-h-[44px] px-3.5 rounded-lg border text-[16px] text-[#111827] tabular-nums bg-white placeholder:text-[#6B7280] ${
                      errors.accountNumber ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
                    }`}
                  />
                  {errors.accountNumber && (
                    <p
                      id="donate-account-error"
                      role="alert"
                      className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                    >
                      <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{errors.accountNumber}</span>
                    </p>
                  )}
                </div>
              </fieldset>

              <label className="flex items-center gap-2.5 min-h-[44px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={hideName}
                  onChange={(event) => setHideName(event.target.checked)}
                  className="h-4 w-4 rounded border-[#E5E7EB] accent-[#0B6B4F] shrink-0"
                />
                <span className="text-[14px] font-medium text-[#111827]">
                  Hide my name
                </span>
              </label>

              <button
                type="submit"
                className="btn-donate w-full px-6 rounded-lg text-[16px] tabular-nums"
              >
                <Heart size={18} strokeWidth={2.25} aria-hidden="true" className="shrink-0" />
                <span>
                  {hasValidPreviewAmount
                    ? `Donate Rs ${Math.round(parsedAmount).toLocaleString('en-PK')}`
                    : 'Donate now'}
                </span>
              </button>
            </form>
          )}

          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-lg border border-[#E5E7EB] overflow-hidden text-left">
            <ProjectImage
              src={project.imageUrl}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              coverColor={project.coverColor}
              category={project.category}
            />
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <p className="text-[14px] text-[#6B7280]">{project.category}</p>
                <h2 className="font-display text-[18px] leading-[1.3] font-semibold tracking-[-0.02em] text-[#111827]">
                  {project.title}
                </h2>
                <p className="text-[14px] text-[#6B7280]">{project.creator}</p>
              </div>

              <div className="space-y-2 tabular-nums">
                <ProgressBar
                  label={`Funding progress for ${project.title}`}
                  percent={hasValidPreviewAmount && !fundingStatus.isClosed ? projectedPercent : currentPercent}
                />
                <div className="flex items-baseline justify-between gap-2 text-[14px]">
                  <span className="font-medium text-[#111827]">
                    {formatPkr(project.raisedPkr)}
                  </span>
                  <span className="font-medium text-[#0B6B4F]">
                    {hasValidPreviewAmount && !fundingStatus.isClosed
                      ? `${projectedPercent}%`
                      : `${currentPercent}%`}
                  </span>
                </div>
                <p className="text-[14px] text-[#6B7280]">
                  Goal {formatPkr(project.goalPkr)} ·{' '}
                  {fundingStatus.isClosed ? fundingStatus.shortReason : `${project.daysLeft} days left`}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
