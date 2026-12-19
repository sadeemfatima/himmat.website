import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Circle, Heart, Star } from 'lucide-react';
import {
  formatPkr,
  getFundingPercent,
  getProjectFundingStatus,
} from '../data/seedProjects';
import { useHimmat } from '../context/HimmatContext';
import { ProjectImage } from '../components/ProjectImage';
import { ProgressBar } from '../components/ProgressBar';

type OpenSection = 'story' | 'updates' | null;

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getProjectById, isSaved, toggleSaveProject } = useHimmat();
  const [openSection, setOpenSection] = useState<OpenSection>(null);

  const project = id ? getProjectById(id) : undefined;

  if (!project) {
    return (
      <section className="bg-[#F7F8FA] py-16 lg:py-24">
        <div className="max-w-[600px] mx-auto px-4 sm:px-6 text-left space-y-4">
          <h1 className="font-display text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827]">
            Project not found
          </h1>
          <p className="text-[16px] text-[#6B7280]">
            This campaign could not be found.
          </p>
          <Link
            to="/explore"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium whitespace-nowrap transition-colors"
          >
            Explore projects
          </Link>
        </div>
      </section>
    );
  }

  const saved = isSaved(project.id);
  const percent = getFundingPercent(project.raisedPkr, project.goalPkr);
  const status = getProjectFundingStatus(project);

  function toggleSection(section: 'story' | 'updates') {
    setOpenSection((prev) => (prev === section ? null : section));
  }

  return (
    <>
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 rounded-lg overflow-hidden border border-[#E5E7EB] bg-[#F7F8FA]">
              <ProjectImage
                src={project.imageUrl}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                coverColor={project.coverColor}
                category={project.category}
              />
            </div>

            <div className="lg:col-span-5 bg-white rounded-lg border border-[#E5E7EB] p-6 space-y-6 text-left">
              <div className="space-y-2">
                <p className="text-[14px] text-[#6B7280]">
                  {project.category} · {project.university}
                </p>
                <h1 className="font-display text-[30px] sm:text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827]">
                  {project.title}
                </h1>
                <p className="text-[14px] text-[#6B7280]">
                  By <span className="font-medium text-[#111827]">{project.creator}</span>
                </p>
                <p className="text-[16px] leading-[1.55] text-[#6B7280] pt-1">
                  {project.description}
                </p>
              </div>

              <div className="space-y-3 tabular-nums">
                <ProgressBar
                  label={`Funding progress for ${project.title}`}
                  percent={percent}
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111827]">
                    {formatPkr(project.raisedPkr)}
                    <span className="font-sans text-[14px] font-normal text-[#6B7280]">
                      {' '}of {formatPkr(project.goalPkr)}
                    </span>
                  </p>
                  <span className="text-[14px] font-medium text-[#0B6B4F]">
                    {percent}%
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#E5E7EB] text-[14px]">
                  <div>
                    <span className="font-medium text-[#111827]">{project.backersCount}</span>{' '}
                    <span className="text-[#6B7280]">backers</span>
                  </div>
                  <div>
                    <span className="font-medium text-[#111827]">
                      {status.isClosed ? '0' : project.daysLeft}
                    </span>{' '}
                    <span className="text-[#6B7280]">days left</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2">
                  {status.isClosed ? (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] text-[#6B7280] text-[14px] font-medium cursor-not-allowed"
                    >
                      <CheckCircle2 size={16} strokeWidth={1.75} aria-hidden="true" />
                      <span>Funded</span>
                    </button>
                  ) : (
                    <Link
                      to={`/projects/${project.id}/donate`}
                      className="btn-donate flex-1 px-6 rounded-lg text-[15px] whitespace-nowrap"
                    >
                      <Heart size={17} strokeWidth={2.25} aria-hidden="true" className="shrink-0" />
                      <span>Donate now</span>
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleSaveProject(project.id)}
                    aria-pressed={saved}
                    aria-label={
                      saved
                        ? `Remove ${project.title} from saved`
                        : `Save ${project.title}`
                    }
                    className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg border text-[14px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      saved
                        ? 'bg-[#0B6B4F] border-[#0B6B4F] text-white hover:bg-[#08523D]'
                        : 'bg-white border-[#E5E7EB] text-[#111827] hover:bg-[#F7F8FA]'
                    }`}
                  >
                    <Star
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className={saved ? 'fill-white text-white' : ''}
                    />
                    <span>{saved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>

                {status.isClosed ? (
                  <p className="text-[14px] text-[#6B7280]">{status.explanation}</p>
                ) : (
                  <p className="text-[14px] text-[#6B7280]">
                    1. Amount · 2. JazzCash, Easypaisa, or card · 3. Receipt
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] border-t border-[#E5E7EB] py-12 lg:py-16 pb-28 lg:pb-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[760px] bg-white rounded-lg border border-[#E5E7EB] divide-y divide-[#E5E7EB] overflow-hidden text-left">
            <div>
              <h2>
                <button
                  id="section-story-btn"
                  type="button"
                  onClick={() => toggleSection('story')}
                  aria-expanded={openSection === 'story'}
                  aria-controls="section-story-panel"
                  className="w-full flex items-center justify-between gap-4 min-h-[56px] px-6 py-4 text-left font-display text-[18px] font-semibold tracking-[-0.02em] text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                >
                  <span>Story</span>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className={`shrink-0 text-[#6B7280] transition-transform duration-150 ${
                      openSection === 'story' ? 'rotate-180 text-[#111827]' : ''
                    }`}
                  />
                </button>
              </h2>
              {openSection === 'story' && (
                <div
                  id="section-story-panel"
                  role="region"
                  aria-labelledby="section-story-btn"
                  className="px-6 pb-6 pt-2 space-y-4 border-t border-[#E5E7EB]"
                >
                  <div className="space-y-3">
                    {project.story.map((paragraph, index) => (
                      <p key={index} className="text-[16px] leading-[1.6] text-[#111827]">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {project.milestones.length > 0 && (
                    <div className="pt-4 border-t border-[#E5E7EB] space-y-2">
                      <h3 className="text-[14px] font-medium text-[#111827]">
                        Milestones
                      </h3>
                      <ul className="space-y-2 list-none p-0 m-0">
                        {project.milestones.map((milestone) => (
                          <li
                            key={milestone.title}
                            className="flex items-start gap-2 text-[14px] text-[#111827]"
                          >
                            {milestone.completed ? (
                              <CheckCircle2
                                size={16}
                                strokeWidth={1.75}
                                className="text-[#0B6B4F] mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <Circle
                                size={16}
                                strokeWidth={1.75}
                                className="text-[#6B7280] mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            <span>
                              {milestone.title}{' '}
                              <span className="text-[#6B7280]">· {milestone.target}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div>
              <h2>
                <button
                  id="section-updates-btn"
                  type="button"
                  onClick={() => toggleSection('updates')}
                  aria-expanded={openSection === 'updates'}
                  aria-controls="section-updates-panel"
                  className="w-full flex items-center justify-between gap-4 min-h-[56px] px-6 py-4 text-left font-display text-[18px] font-semibold tracking-[-0.02em] text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer tabular-nums"
                >
                  <span>Updates ({project.updates.length})</span>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className={`shrink-0 text-[#6B7280] transition-transform duration-150 ${
                      openSection === 'updates' ? 'rotate-180 text-[#111827]' : ''
                    }`}
                  />
                </button>
              </h2>
              {openSection === 'updates' && (
                <div
                  id="section-updates-panel"
                  role="region"
                  aria-labelledby="section-updates-btn"
                  className="px-6 pb-6 pt-2 space-y-4 border-t border-[#E5E7EB]"
                >
                  {project.updates.length === 0 ? (
                    <p className="text-[14px] text-[#6B7280]">No updates yet.</p>
                  ) : (
                    project.updates.map((update, idx) => (
                      <article
                        key={update.id}
                        className={`space-y-1 ${
                          idx > 0 ? 'pt-4 border-t border-[#E5E7EB]' : ''
                        }`}
                      >
                        <p className="text-[14px] text-[#6B7280] tabular-nums">
                          {update.date}
                        </p>
                        <h3 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-[#111827]">
                          {update.title}
                        </h3>
                        <p className="text-[16px] leading-[1.55] text-[#6B7280]">
                          {update.body}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky mobile Donate bar */}
      <div
        aria-label="Quick donate bar"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[#E5E7EB] px-4 py-3"
      >
        <div className="flex items-center justify-between gap-4 max-w-[600px] mx-auto">
          <div className="min-w-0 tabular-nums text-left">
            <p className="text-[14px] font-medium text-[#111827] truncate">
              {formatPkr(project.raisedPkr)} ·{' '}
              <span className="text-[#0B6B4F]">{percent}%</span>
            </p>
            <p className="text-[14px] text-[#6B7280] truncate">
              {status.isClosed ? status.shortReason : `${project.daysLeft} days left`}
            </p>
          </div>

          {status.isClosed ? (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] text-[#6B7280] text-[14px] font-medium whitespace-nowrap shrink-0 cursor-not-allowed"
            >
              <CheckCircle2 size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Funded</span>
            </button>
          ) : (
            <Link
              to={`/projects/${project.id}/donate`}
              className="btn-donate px-5 rounded-lg text-[15px] whitespace-nowrap shrink-0"
            >
              <Heart size={16} strokeWidth={2.25} aria-hidden="true" className="shrink-0" />
              <span>Donate now</span>
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
