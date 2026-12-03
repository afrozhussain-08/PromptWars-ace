import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Search,
  RotateCcw,
} from 'lucide-react';
import { OPPORTUNITIES } from '../data/opportunities';
import { CAREER_TRACKS, STAGE_LABELS } from '../data/careerTracks';
import type {
  CareerTrackId,
  EducationStage,
  OpportunityCategory,
  SavedOpportunity,
} from '../types/career';

interface OpportunitiesViewProps {
  defaultTrackId: CareerTrackId;
  defaultStage: EducationStage;
  savedOpportunities: SavedOpportunity[];
  onToggleSaveOpportunity: (opportunityId: string) => void;
}

const CATEGORY_TABS: { id: OpportunityCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Opportunities' },
  { id: 'course', label: 'Courses' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'internship', label: 'Internships' },
  { id: 'job', label: 'Entry-Level Jobs' },
];

export function OpportunitiesView({
  defaultTrackId,
  defaultStage,
  savedOpportunities,
  onToggleSaveOpportunity,
}: OpportunitiesViewProps) {
  const [category, setCategory] = useState<OpportunityCategory | 'all'>('all');
  const [trackFilter, setTrackFilter] = useState<CareerTrackId | 'all'>('all');
  const [stageFilter, setStageFilter] = useState<EducationStage | 'all'>('all');
  const [formatFilter, setFormatFilter] = useState<'all' | 'Online' | 'Hybrid' | 'In-Person'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OPPORTUNITIES.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (trackFilter !== 'all' && !item.trackIds.includes(trackFilter)) return false;
      if (stageFilter !== 'all' && !item.eligibleStages.includes(stageFilter)) return false;
      if (formatFilter !== 'all' && item.format !== formatFilter) return false;
      if (q) {
        const haystack =
          `${item.title} ${item.organization} ${item.summary} ${item.prerequisite} ${item.compensationOrCost}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [category, trackFilter, stageFilter, formatFilter, searchQuery]);

  const hasActiveFilters =
    category !== 'all' ||
    trackFilter !== 'all' ||
    stageFilter !== 'all' ||
    formatFilter !== 'all' ||
    searchQuery.trim().length > 0;

  const handleResetFilters = () => {
    setCategory('all');
    setTrackFilter('all');
    setStageFilter('all');
    setFormatFilter('all');
    setSearchQuery('');
  };

  const handleMatchMyProfile = () => {
    setTrackFilter(defaultTrackId);
    setStageFilter(defaultStage);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-sm font-medium text-blue-700">
            Unified Opportunity Hub
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Courses, hackathons, internships &amp; entry-level roles in one place.
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            No more digging across dozens of scattered portals. Filter by your stage
            and career track, verify exact prerequisites, and save opportunities
            directly to your action plan.
          </p>
        </div>

        <button
          type="button"
          onClick={handleMatchMyProfile}
          className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-blue-700 bg-blue-50/80 border border-blue-200 rounded-lg hover:bg-blue-100/70 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Filter for My Stage &amp; Track
        </button>
      </div>

      {/* Category Segmented Bar + Search/Dropdown Filters */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div
          className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
          role="tablist"
          aria-label="Filter opportunities by category"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = category === tab.id;
            const count =
              tab.id === 'all'
                ? OPPORTUNITIES.length
                : OPPORTUNITIES.filter((o) => o.category === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setCategory(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {tab.label}{' '}
                <span className="font-mono text-xs text-slate-400 tabular-nums ml-1">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-5 relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword, org, skill, or stipend..."
              aria-label="Search opportunities"
              className="w-full pl-10 pr-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            />
          </div>

          <div className="lg:col-span-3">
            <select
              value={trackFilter}
              onChange={(e) =>
                setTrackFilter(e.target.value as CareerTrackId | 'all')
              }
              aria-label="Filter by career track"
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 cursor-pointer"
            >
              <option value="all">All Career Tracks</option>
              {CAREER_TRACKS.map((track) => (
                <option key={track.id} value={track.id}>
                  {track.shortTitle}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              value={stageFilter}
              onChange={(e) =>
                setStageFilter(e.target.value as EducationStage | 'all')
              }
              aria-label="Filter by education stage"
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 cursor-pointer"
            >
              <option value="all">All Stages</option>
              {(Object.keys(STAGE_LABELS) as EducationStage[]).map((key) => (
                <option key={key} value={key}>
                  {STAGE_LABELS[key].shortLabel}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              value={formatFilter}
              onChange={(e) =>
                setFormatFilter(
                  e.target.value as 'all' | 'Online' | 'Hybrid' | 'In-Person'
                )
              }
              aria-label="Filter by format"
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 cursor-pointer"
            >
              <option value="all">Any Format</option>
              <option value="Online">Online</option>
              <option value="Hybrid">Hybrid</option>
              <option value="In-Person">In-Person</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <span className="font-mono tabular-nums">
            Showing {filteredItems.length} of {OPPORTUNITIES.length} curated listings
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 font-medium text-blue-700 hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>
      </section>

      {/* Listings or Empty State */}
      {filteredItems.length === 0 ? (
        <section className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
          <h2 className="text-lg font-bold text-slate-950">
            No opportunities match your current filter combination
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Try clearing your stage or format filter—many online hackathons and
            courses are open across all years.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
          >
            Reset All Filters
          </button>
        </section>
      ) : (
        <section
          aria-label="Filtered opportunities list"
          className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200"
        >
          {filteredItems.map((item) => {
            const isSaved = savedOpportunities.some(
              (s) => s.opportunityId === item.id
            );
            const eligibleLabel = item.eligibleStages
              .map((s) => STAGE_LABELS[s].shortLabel)
              .join(', ');

            return (
              <article
                key={item.id}
                className="p-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6 hover:bg-slate-50/60 transition-colors"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-blue-700 capitalize">
                      {item.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700">
                      {item.organization}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.format}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-slate-800 tabular-nums">
                      {item.compensationOrCost}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-950">
                    {item.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>

                  <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                    <span>
                      <strong className="font-semibold text-slate-900">
                        Timeline:
                      </strong>{' '}
                      {item.timeline}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      |
                    </span>
                    <span>
                      <strong className="font-semibold text-slate-900">
                        Eligible:
                      </strong>{' '}
                      {eligibleLabel}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600">
                    <strong className="font-semibold text-slate-900">
                      Before you apply:
                    </strong>{' '}
                    {item.prerequisite}
                  </p>
                </div>

                <div className="flex flex-wrap lg:flex-col items-stretch gap-2.5 shrink-0 lg:min-w-[168px]">
                  <button
                    type="button"
                    onClick={() => onToggleSaveOpportunity(item.id)}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      isSaved
                        ? 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100/70'
                        : 'bg-blue-700 text-white border-blue-700 hover:bg-blue-800'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        Saved in My Plan
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                        Save to My Plan
                      </>
                    )}
                  </button>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
                  >
                    Visit Official Portal
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
