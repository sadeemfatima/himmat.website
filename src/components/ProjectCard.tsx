import { Link } from 'react-router-dom';
import { CheckCircle2, Heart, Star } from 'lucide-react';
import {
  formatPkr,
  getFundingPercent,
  getProjectFundingStatus,
} from '../data/seedProjects';
import type { Project } from '../types/himmat';
import { useHimmat } from '../context/HimmatContext';
import { ProjectImage } from './ProjectImage';
import { ProgressBar } from './ProgressBar';

export function ProjectCard({ project }: { project: Project }) {
  const { isSaved, toggleSaveProject } = useHimmat();
  const saved = isSaved(project.id);
  const percent = getFundingPercent(project.raisedPkr, project.goalPkr);
  const status = getProjectFundingStatus(project);

  return (
    <article className="card-hover bg-white rounded-lg border border-[#E5E7EB] overflow-hidden flex flex-col justify-between text-left">
      <div>
        <Link to={`/projects/${project.id}`} className="block overflow-hidden bg-[#F7F8FA]">
          <ProjectImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            coverColor={project.coverColor}
            category={project.category}
          />
        </Link>

        <div className="p-6 pb-4 space-y-2">
          <p className="text-[14px] text-[#6B7280]">{project.category}</p>
          <h3 className="font-display text-[18px] leading-[1.3] font-semibold tracking-[-0.02em] text-[#111827]">
            <Link
              to={`/projects/${project.id}`}
              className="hover:text-[#0B6B4F] transition-colors"
            >
              {project.title}
            </Link>
          </h3>
          <p className="text-[14px] text-[#6B7280]">{project.creator}</p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2 space-y-4">
        <div className="space-y-2 tabular-nums">
          <ProgressBar
            label={`Funding progress for ${project.title}`}
            percent={percent}
          />
          <div className="flex items-baseline justify-between gap-2 text-[14px]">
            <span className="font-medium text-[#111827]">
              {formatPkr(project.raisedPkr)}
            </span>
            <span className="font-medium text-[#0B6B4F]">{percent}%</span>
          </div>
          <p className="text-[14px] text-[#6B7280]">
            {status.isClosed ? status.shortReason : `${project.daysLeft} days left`}
          </p>
        </div>

        <div className="flex items-center gap-2">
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
              to={`/projects/${project.id}/donate`}
              className="btn-donate flex-1 px-4 rounded-lg text-[15px] whitespace-nowrap"
            >
              <Heart size={16} strokeWidth={2.25} aria-hidden="true" className="shrink-0" />
              <span>Donate</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => toggleSaveProject(project.id)}
            aria-pressed={saved}
            aria-label={
              saved ? `Remove ${project.title} from saved` : `Save ${project.title}`
            }
            className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border transition-colors cursor-pointer shrink-0 ${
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
          </button>
        </div>
      </div>
    </article>
  );
}
