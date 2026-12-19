import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import { ProjectCard } from '../components/ProjectCard';

export function SavedPage() {
  const { projects, savedIds } = useHimmat();
  const savedProjects = projects.filter((project) => savedIds.includes(project.id));

  return (
    <div>
      <section className="bg-white border-b border-[#E5E7EB] py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-2 text-left">
          <h1 className="font-display text-[30px] sm:text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827]">
            Saved projects
          </h1>
          <p className="text-[16px] text-[#6B7280]">
            Campaigns you starred for later.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-12 lg:py-16 min-h-[420px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          {savedProjects.length === 0 ? (
            <div className="bg-white rounded-lg border border-[#E5E7EB] p-8 space-y-4 text-left max-w-[480px]">
              <div className="w-10 h-10 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] flex items-center justify-center text-[#111827]">
                <Star size={18} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2 className="font-display text-[18px] font-semibold text-[#111827]">
                  No saved projects
                </h2>
                <p className="text-[14px] text-[#6B7280]">
                  Star a project to keep it here.
                </p>
              </div>
              <Link
                to="/explore"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium whitespace-nowrap transition-colors"
              >
                <span>Explore projects</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
