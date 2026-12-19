import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatPkr } from '../data/seedProjects';
import { useHimmat } from '../context/HimmatContext';
import { SpotlightCard } from '../components/SpotlightCard';
import { ProjectCard } from '../components/ProjectCard';

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Post a project',
    body: 'Set a goal in PKR, choose a deadline, and share what your team is building.',
  },
  {
    number: '02',
    title: 'Collect pledges',
    body: 'Backers support campuses using demo JazzCash, Easypaisa, or card receipts.',
  },
  {
    number: '03',
    title: 'Share progress',
    body: 'Post milestone updates as prototypes move from lab tests to real use.',
  },
];

export function HomePage() {
  const { projects } = useHimmat();
  const spotlightProject = projects.find((item) => item.isSpotlight) ?? projects[0];
  const gridProjects = projects.slice(0, 6);

  const totalPledged = projects.reduce((sum, item) => sum + item.raisedPkr, 0);
  const totalBackers = projects.reduce((sum, item) => sum + item.backersCount, 0);

  const stats = [
    { value: formatPkr(totalPledged), label: 'Pledged in demo totals' },
    { value: String(projects.length), label: 'Active university projects' },
    { value: String(totalBackers), label: 'Total backers' },
  ];

  return (
    <div>
      {/* Split hero */}
      <section className="bg-white flex items-center min-h-[440px] lg:min-h-[520px] py-12 lg:py-20">
        <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 text-left">
              <h1 className="font-display text-[32px] lg:text-[40px] leading-[1.15] font-semibold tracking-[-0.02em] text-[#111827] max-w-[22ch]">
                Fund student projects built on Pakistani campuses.
              </h1>

              <p className="text-[16px] leading-[1.6] text-[#6B7280] max-w-[46ch]">
                Discover working prototypes from engineering, health, education, software, and design teams across Pakistan.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/explore"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium whitespace-nowrap transition-colors"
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

            <div className="lg:col-span-6">
              {spotlightProject && <SpotlightCard project={spotlightProject} />}
            </div>
          </div>
        </div>
      </section>

      {/* Row of three plain stats */}
      <section
        aria-label="Platform statistics"
        className="bg-[#F7F8FA] border-y border-[#E5E7EB] py-12 lg:py-16"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="pt-6 md:pt-0 first:pt-0 md:px-8 first:md:pl-0 last:md:pr-0 text-center md:text-center space-y-1"
              >
                <p className="font-display text-[36px] leading-[1.1] font-semibold tracking-[-0.02em] text-[#111827] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-[14px] text-[#6B7280]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grid of project cards */}
      <section aria-labelledby="projects-heading" className="bg-white py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="projects-heading"
              className="font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111827] text-left"
            >
              Active campaigns
            </h2>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 min-h-[44px] text-[14px] font-medium text-[#0B6B4F] hover:text-[#08523D] underline underline-offset-4 whitespace-nowrap transition-colors"
            >
              <span>View all projects</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Three-step How it works */}
      <section
        aria-labelledby="how-it-works-heading"
        className="bg-[#F7F8FA] border-t border-[#E5E7EB] py-16 lg:py-24"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="how-it-works-heading"
              className="font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111827] text-left"
            >
              How it works
            </h2>
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-1.5 min-h-[44px] text-[14px] font-medium text-[#0B6B4F] hover:text-[#08523D] underline underline-offset-4 whitespace-nowrap transition-colors"
            >
              <span>Read FAQ</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 list-none p-0 m-0">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <li
                key={step.number}
                className="bg-white rounded-lg border border-[#E5E7EB] p-6 space-y-3 text-left"
              >
                <span className="font-display text-[14px] font-semibold text-[#0B6B4F] tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-display text-[18px] leading-[1.3] font-semibold tracking-[-0.02em] text-[#111827]">
                  {step.title}
                </h3>
                <p className="text-[16px] leading-[1.55] text-[#6B7280]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
