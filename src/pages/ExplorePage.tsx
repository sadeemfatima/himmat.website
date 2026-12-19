import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PROJECT_CATEGORIES, getFundingPercent } from '../data/seedProjects';
import type { ProjectCategory } from '../types/himmat';
import { useHimmat } from '../context/HimmatContext';
import { ProjectCard } from '../components/ProjectCard';

type SortOption = 'most-funded' | 'ending-soon' | 'largest-goal';

export function ExplorePage() {
  const { projects } = useHimmat();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('most-funded');

  const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'All';

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = projects.filter((project) => {
      if (selectedCategory !== 'All' && project.category !== selectedCategory) {
        return false;
      }
      if (!query) return true;

      const searchable = [
        project.title,
        project.creator,
        project.teamName,
        project.university,
        project.city,
        project.category,
        project.tagline,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'most-funded') {
        const pctDiff =
          getFundingPercent(b.raisedPkr, b.goalPkr) -
          getFundingPercent(a.raisedPkr, a.goalPkr);
        if (pctDiff !== 0) return pctDiff;
        return b.raisedPkr - a.raisedPkr;
      }
      if (sortBy === 'ending-soon') {
        return a.daysLeft - b.daysLeft;
      }
      return b.goalPkr - a.goalPkr;
    });
  }, [projects, searchQuery, selectedCategory, sortBy]);

  function clearFilters() {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('most-funded');
  }

  return (
    <div>
      <section className="bg-white border-b border-[#E5E7EB] py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-left">
          <div className="space-y-2">
            <h1 className="font-display text-[30px] sm:text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827]">
              Explore projects
            </h1>
            <p className="text-[16px] text-[#6B7280]">
              Browse student prototypes and startups across Pakistani universities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-8 space-y-2">
              <label
                htmlFor="explore-search"
                className="block text-[14px] font-medium text-[#111827]"
              >
                Search
              </label>
              <div className="relative flex items-center">
                <Search
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="absolute left-3.5 text-[#6B7280] pointer-events-none"
                />
                <input
                  id="explore-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Title, creator, or university"
                  className="w-full min-h-[44px] pl-10 pr-12 rounded-lg border border-[#E5E7EB] bg-white text-[14px] text-[#111827] placeholder:text-[#6B7280]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-0.5 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[#6B7280] hover:text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                  >
                    <X size={16} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="md:col-span-4 space-y-2">
              <label
                htmlFor="explore-sort"
                className="block text-[14px] font-medium text-[#111827]"
              >
                Sort by
              </label>
              <select
                id="explore-sort"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value as SortOption)}
                className="w-full min-h-[44px] px-3 rounded-lg border border-[#E5E7EB] bg-white text-[14px] text-[#111827] cursor-pointer"
              >
                <option value="most-funded">Most funded</option>
                <option value="ending-soon">Ending soon</option>
                <option value="largest-goal">Largest goal</option>
              </select>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter by category"
            className="flex flex-wrap items-center gap-2 pt-1"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              aria-pressed={selectedCategory === 'All'}
              className={`min-h-[36px] px-3 rounded-lg text-[14px] font-medium whitespace-nowrap border transition-colors cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-[#0B6B4F] border-[#0B6B4F] text-white'
                  : 'bg-transparent border-[#E5E7EB] text-[#111827] hover:border-[#6B7280]'
              }`}
            >
              All
            </button>
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(active ? 'All' : category)}
                  aria-pressed={active}
                  className={`min-h-[36px] px-3 rounded-lg text-[14px] font-medium whitespace-nowrap border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B6B4F] border-[#0B6B4F] text-white'
                      : 'bg-transparent border-[#E5E7EB] text-[#111827] hover:border-[#6B7280]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-12 lg:py-16 min-h-[420px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p
              aria-live="polite"
              className="text-[14px] text-[#6B7280] tabular-nums"
            >
              <span className="font-medium text-[#111827]">{filteredProjects.length}</span>{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center min-h-[44px] px-2 text-[14px] font-medium text-[#0B6B4F] hover:text-[#08523D] underline underline-offset-4 cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>

          {filteredProjects.length === 0 ? (
            <div className="bg-white rounded-lg border border-[#E5E7EB] p-8 space-y-4 text-left max-w-[480px]">
              <div className="w-10 h-10 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] flex items-center justify-center text-[#111827]">
                <Search size={18} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2 className="font-display text-[18px] font-semibold text-[#111827]">
                  No projects found
                </h2>
                <p className="text-[14px] text-[#6B7280]">
                  Try a different search term or reset your selected category.
                </p>
              </div>
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium whitespace-nowrap transition-colors cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
