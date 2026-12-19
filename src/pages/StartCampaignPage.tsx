import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Check } from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/seedProjects';
import { COVER_COLOR_OPTIONS } from '../types/himmat';
import type { ProjectCategory } from '../types/himmat';
import { useHimmat } from '../context/HimmatContext';
import { ProjectImage } from '../components/ProjectImage';
import { ProgressBar } from '../components/ProgressBar';

type CampaignField = 'title' | 'category' | 'goal' | 'days' | 'university' | 'description';
type CampaignErrors = Partial<Record<CampaignField, string>>;

const MIN_TITLE = 8;
const MIN_GOAL = 10000;
const MIN_DAYS = 7;
const MAX_DAYS = 60;
const MIN_DESCRIPTION = 50;

export function StartCampaignPage() {
  const { user, createCampaign } = useHimmat();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProjectCategory | ''>('');
  const [goalInput, setGoalInput] = useState('');
  const [daysInput, setDaysInput] = useState('30');
  const [university, setUniversity] = useState(user?.university ?? '');
  const [description, setDescription] = useState('');
  const [coverColor, setCoverColor] = useState(COVER_COLOR_OPTIONS[0].hex);
  const [errors, setErrors] = useState<CampaignErrors>({});

  const titleRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLSelectElement>(null);
  const goalRef = useRef<HTMLInputElement>(null);
  const daysRef = useRef<HTMLInputElement>(null);
  const universityRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);

  const descLength = description.trim().length;
  const parsedDays = Number(daysInput.trim());
  const previewDays =
    Number.isFinite(parsedDays) && parsedDays > 0 ? Math.round(parsedDays) : 30;

  function clearFieldError(field: CampaignField) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: CampaignErrors = {};
    const trimmedTitle = title.trim();
    const cleanedGoal = goalInput.replace(/,/g, '').trim();
    const goalNum = Number(cleanedGoal);
    const cleanedDays = daysInput.trim();
    const daysNum = Number(cleanedDays);
    const trimmedUni = university.trim();
    const trimmedDesc = description.trim();

    if (!trimmedTitle) {
      nextErrors.title = 'Enter a project title.';
    } else if (trimmedTitle.length < MIN_TITLE) {
      nextErrors.title = `At least ${MIN_TITLE} characters.`;
    }

    if (!category) {
      nextErrors.category = 'Choose a category.';
    }

    if (!cleanedGoal) {
      nextErrors.goal = 'Enter a funding goal.';
    } else if (!Number.isFinite(goalNum) || goalNum <= 0) {
      nextErrors.goal = 'Enter a valid number.';
    } else if (goalNum < MIN_GOAL) {
      nextErrors.goal = `Minimum Rs ${MIN_GOAL.toLocaleString('en-PK')}.`;
    }

    if (!cleanedDays) {
      nextErrors.days = 'Enter duration in days.';
    } else if (!Number.isInteger(daysNum) || daysNum < MIN_DAYS || daysNum > MAX_DAYS) {
      nextErrors.days = `Use ${MIN_DAYS} to ${MAX_DAYS} days.`;
    }

    if (!trimmedUni) {
      nextErrors.university = 'Enter your university.';
    } else if (trimmedUni.length < 2) {
      nextErrors.university = 'At least 2 characters.';
    }

    if (!trimmedDesc) {
      nextErrors.description = 'Enter a project description.';
    } else if (trimmedDesc.length < MIN_DESCRIPTION) {
      nextErrors.description = `${MIN_DESCRIPTION - trimmedDesc.length} more characters needed.`;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.title) titleRef.current?.focus();
      else if (nextErrors.category) categoryRef.current?.focus();
      else if (nextErrors.goal) goalRef.current?.focus();
      else if (nextErrors.days) daysRef.current?.focus();
      else if (nextErrors.university) universityRef.current?.focus();
      else if (nextErrors.description) descriptionRef.current?.focus();
      return;
    }

    const created = createCampaign({
      title: trimmedTitle,
      category: category as ProjectCategory,
      goalPkr: goalNum,
      daysLeft: daysNum,
      university: trimmedUni,
      description: trimmedDesc,
      coverColor,
    });

    navigate('/dashboard', {
      state: { publishedTitle: created.title, publishedId: created.id },
    });
  }

  return (
    <section className="bg-[#F7F8FA] py-12 lg:py-16 min-h-[calc(100vh-72px)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 text-left">
          <h1 className="font-display text-[30px] sm:text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827]">
            Start a campaign
          </h1>
          <p className="text-[16px] text-[#6B7280]">
            Add your project details and preview how your card appears.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white rounded-lg border border-[#E5E7EB] p-6 sm:p-8 space-y-6 text-left"
          >
            <div className="space-y-2">
              <label
                htmlFor="campaign-title"
                className="block text-[14px] font-medium text-[#111827]"
              >
                Title
              </label>
              <input
                ref={titleRef}
                id="campaign-title"
                type="text"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  clearFieldError('title');
                }}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? 'campaign-title-error' : undefined}
                placeholder="Solar soil sensor"
                className={`w-full min-h-[44px] px-3.5 rounded-lg border text-[16px] text-[#111827] placeholder:text-[#6B7280] bg-white ${
                  errors.title ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
                }`}
              />
              {errors.title && (
                <p
                  id="campaign-title-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.title}</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  htmlFor="campaign-category"
                  className="block text-[14px] font-medium text-[#111827]"
                >
                  Category
                </label>
                <select
                  ref={categoryRef}
                  id="campaign-category"
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value as ProjectCategory | '');
                    clearFieldError('category');
                  }}
                  aria-invalid={Boolean(errors.category)}
                  aria-describedby={errors.category ? 'campaign-category-error' : undefined}
                  className={`w-full min-h-[44px] px-3 rounded-lg border text-[14px] text-[#111827] bg-white cursor-pointer ${
                    errors.category ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
                  }`}
                >
                  <option value="">Select category</option>
                  {PROJECT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p
                    id="campaign-category-error"
                    role="alert"
                    className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                  >
                    <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{errors.category}</span>
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="campaign-university"
                  className="block text-[14px] font-medium text-[#111827]"
                >
                  University
                </label>
                <input
                  ref={universityRef}
                  id="campaign-university"
                  type="text"
                  value={university}
                  onChange={(event) => {
                    setUniversity(event.target.value);
                    clearFieldError('university');
                  }}
                  aria-invalid={Boolean(errors.university)}
                  aria-describedby={errors.university ? 'campaign-uni-error' : undefined}
                  placeholder="NUST, Islamabad"
                  className={`w-full min-h-[44px] px-3.5 rounded-lg border text-[16px] text-[#111827] placeholder:text-[#6B7280] bg-white ${
                    errors.university ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
                  }`}
                />
                {errors.university && (
                  <p
                    id="campaign-uni-error"
                    role="alert"
                    className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                  >
                    <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{errors.university}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  htmlFor="campaign-goal"
                  className="block text-[14px] font-medium text-[#111827]"
                >
                  Goal (PKR)
                </label>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="absolute left-3.5 text-[14px] font-medium text-[#6B7280]"
                  >
                    Rs
                  </span>
                  <input
                    ref={goalRef}
                    id="campaign-goal"
                    type="text"
                    inputMode="numeric"
                    value={goalInput}
                    onChange={(event) => {
                      setGoalInput(event.target.value);
                      clearFieldError('goal');
                    }}
                    aria-invalid={Boolean(errors.goal)}
                    aria-describedby={errors.goal ? 'campaign-goal-error' : undefined}
                    placeholder="Min 10000"
                    className={`w-full min-h-[44px] pl-10 pr-3.5 rounded-lg border text-[16px] text-[#111827] tabular-nums placeholder:text-[#6B7280] bg-white ${
                      errors.goal ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
                    }`}
                  />
                </div>
                {errors.goal && (
                  <p
                    id="campaign-goal-error"
                    role="alert"
                    className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                  >
                    <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{errors.goal}</span>
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="campaign-days"
                  className="block text-[14px] font-medium text-[#111827]"
                >
                  Days
                </label>
                <input
                  ref={daysRef}
                  id="campaign-days"
                  type="number"
                  min={MIN_DAYS}
                  max={MAX_DAYS}
                  value={daysInput}
                  onChange={(event) => {
                    setDaysInput(event.target.value);
                    clearFieldError('days');
                  }}
                  aria-invalid={Boolean(errors.days)}
                  aria-describedby={errors.days ? 'campaign-days-error' : undefined}
                  placeholder="7–60"
                  className={`w-full min-h-[44px] px-3.5 rounded-lg border text-[16px] text-[#111827] tabular-nums bg-white placeholder:text-[#6B7280] ${
                    errors.days ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
                  }`}
                />
                {errors.days && (
                  <p
                    id="campaign-days-error"
                    role="alert"
                    className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                  >
                    <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{errors.days}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="campaign-description"
                  className="block text-[14px] font-medium text-[#111827]"
                >
                  Description
                </label>
                <span
                  aria-live="polite"
                  className={`text-[14px] tabular-nums ${
                    descLength >= MIN_DESCRIPTION ? 'text-[#0B6B4F] font-medium' : 'text-[#6B7280]'
                  }`}
                >
                  {descLength}/{MIN_DESCRIPTION}
                </span>
              </div>
              <textarea
                ref={descriptionRef}
                id="campaign-description"
                rows={4}
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value);
                  clearFieldError('description');
                }}
                aria-invalid={Boolean(errors.description)}
                aria-describedby={errors.description ? 'campaign-desc-error' : undefined}
                placeholder="What are you building?"
                className={`w-full px-3.5 py-2.5 rounded-lg border text-[16px] leading-[1.55] text-[#111827] placeholder:text-[#6B7280] bg-white resize-y ${
                  errors.description ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
                }`}
              />
              {errors.description && (
                <p
                  id="campaign-desc-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.description}</span>
                </p>
              )}
            </div>

            <fieldset className="space-y-2 border-0 p-0 m-0">
              <legend className="text-[14px] font-medium text-[#111827] mb-2">
                Accent tag
              </legend>
              <div className="flex flex-wrap items-center gap-2">
                {COVER_COLOR_OPTIONS.map((swatch) => {
                  const active = coverColor === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => setCoverColor(swatch.hex)}
                      aria-pressed={active}
                      aria-label={`Choose ${swatch.name}`}
                      className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border cursor-pointer transition-colors ${
                        active ? 'border-[#0B6B4F] ring-2 ring-[#0B6B4F] ring-offset-1' : 'border-[#E5E7EB]'
                      }`}
                      style={{ backgroundColor: swatch.hex, color: swatch.textHex }}
                    >
                      {active && <Check size={16} strokeWidth={2} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center min-h-[44px] px-6 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium transition-colors cursor-pointer"
            >
              Publish campaign
            </button>
          </form>

          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-3 text-left">
            <p className="text-[14px] font-medium text-[#6B7280]">Live preview</p>
            <article className="bg-white rounded-lg border border-[#E5E7EB] overflow-hidden">
              <ProjectImage
                src=""
                alt="Live campaign cover preview"
                fallbackTitle={title.trim() || 'Project title'}
                coverColor={coverColor}
                category={category || 'Engineering'}
              />

              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <p className="text-[14px] text-[#6B7280]">{category || 'Category'}</p>
                  <h2 className="font-display text-[18px] leading-[1.3] font-semibold tracking-[-0.02em] text-[#111827]">
                    {title.trim() || 'Project title'}
                  </h2>
                  <p className="text-[14px] text-[#6B7280]">
                    {user?.fullName ?? 'You'}
                  </p>
                </div>

                <div className="space-y-2 tabular-nums">
                  <ProgressBar label="Campaign preview funding progress" percent={0} />
                  <div className="flex items-baseline justify-between text-[14px]">
                    <span className="font-medium text-[#111827]">PKR 0</span>
                    <span className="font-medium text-[#0B6B4F]">0%</span>
                  </div>
                  <p className="text-[14px] text-[#6B7280]">{previewDays} days left</p>
                </div>
              </div>
            </article>
          </aside>
        </div>
      </div>
    </section>
  );
}
