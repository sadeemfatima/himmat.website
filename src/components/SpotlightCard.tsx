import { Link } from 'react-router-dom';
import { CheckCircle2, Heart } from 'lucide-react';
import {
  formatPkr,
  getFundingPercent,
  getProjectFundingStatus,
} from '../data/seedProjects';
import type { Project } from '../types/himmat';
import { ProjectImage } from './ProjectImage';
import { ProgressBar } from './ProgressBar';

export function SpotlightCard({ project }: { project: Project }) {
  const percent = getFundingPercent(project.raisedPkr, project.goalPkr);
  const status = getProjectFundingStatus(project);

  return (
    <article className="card-hover w-full max-w-[400px] mx-auto lg:ml-auto lg:mr-0 bg-white rounded-lg border border-[#E5E7EB] overflow-hidden text-left">
      <Link to={`/projects/${project.id}`} className="block overflow-hidden bg-[#F7F8FA]">
        <ProjectImage
          src={project.imageUrl}
          alt={project.imageAlt}
          fallbackTitle={project.title}
          coverColor={project.coverColor}
          category={project.category}
        />
      </Link>

      <div className="p-4 sm:p-5 space-y-3">
        <div className="space-y-1.5">
          <p className="text-[13px] text-[#6B7280]">
            Featured · {project.category} · {project.university}
          </p>
          <h2 className="font-display text-[18px] leading-[1.25] font-semibold tracking-[-0.02em] text-[#111827]">
            <Link
              to={`/projects/${project.id}`}
              className="hover:text-[#0B6B4F] transition-colors"
            >
              {project.title}
            </Link>
          </h2>
          <p className="text-[14px] text-[#6B7280]">{project.creator}</p>
        </div>

        <div className="space-y-1.5 tabular-nums">
          <ProgressBar
            label={`Funding progress for ${project.title}`}
            percent={percent}
          />
          <div className="flex items-baseline justify-between gap-2 text-[14px]">
            <span className="font-medium text-[#111827]">
              {formatPkr(project.raisedPkr)} of {formatPkr(project.goalPkr)}
            </span>
            <span className="font-medium text-[#0B6B4F]">{percent}%</span>
          </div>
          <p className="text-[14px] text-[#6B7280]">
            {project.backersCount} backers ·{' '}
            {status.isClosed ? status.shortReason : `${project.daysLeft} days left`}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-1">
          {status.isClosed ? (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] text-[#6B7280] text-[14px] font-medium whitespace-nowrap cursor-not-allowed"
            >
              <CheckCircle2 size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Funded</span>
            </button>
          ) : (
            <Link
              to={`/projects/${project.id}/donate`}
              className="btn-donate px-5 rounded-lg text-[15px] whitespace-nowrap"
            >
              <Heart size={16} strokeWidth={2.25} aria-hidden="true" className="shrink-0" />
              <span>Donate</span>
            </Link>
          )}
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F7F8FA] text-[#111827] text-[14px] font-medium whitespace-nowrap transition-colors"
          >
            View project
          </Link>
        </div>
      </div>
    </article>
  );
}
