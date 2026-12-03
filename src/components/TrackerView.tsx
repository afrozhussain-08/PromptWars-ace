import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import {
  FIRST_JOB_READINESS_CHECKLIST,
  OPPORTUNITIES,
} from '../data/opportunities';
import { getCareerTrackById, STAGE_LABELS } from '../data/careerTracks';
import type {
  ApplicationStatus,
  NavSection,
  PersistedStudentState,
} from '../types/career';

interface TrackerViewProps {
  state: PersistedStudentState;
  onUpdateOpportunityStatus: (
    opportunityId: string,
    status: ApplicationStatus
  ) => void;
  onUpdateOpportunityNote: (opportunityId: string, note: string) => void;
  onRemoveSavedOpportunity: (opportunityId: string) => void;
  onToggleReadinessItem: (id: string) => void;
  onResetAllProgress: () => void;
  onNavigate: (section: NavSection) => void;
}

const STATUS_OPTIONS: { value: ApplicationStatus; label: string }[] = [
  { value: 'saved', label: 'Saved' },
  { value: 'preparing', label: 'Preparing' },
  { value: 'applied', label: 'Applied' },
  { value: 'interviewing', label: 'Interviewing' },
];

export function TrackerView({
  state,
  onUpdateOpportunityStatus,
  onUpdateOpportunityNote,
  onRemoveSavedOpportunity,
  onToggleReadinessItem,
  onResetAllProgress,
  onNavigate,
}: TrackerViewProps) {
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | 'all'>('all');
  const [confirmingReset, setConfirmingReset] = useState(false);

  const activeTrack = getCareerTrackById(state.profile.selectedTrackId);
  const trackMilestones = activeTrack.phases.flatMap((p) => p.milestones);
  const completedMilestones = trackMilestones.filter(
    (m) => state.milestoneStatuses[m.id] === 'completed'
  ).length;
  const shippedProjects = activeTrack.projects.filter((p) =>
    state.completedProjectIds.includes(p.id)
  ).length;

  const readinessCompleted = state.readinessCompletedIds.length;
  const readinessTotal = FIRST_JOB_READINESS_CHECKLIST.length;
  const readinessPct = Math.round((readinessCompleted / readinessTotal) * 100);

  const hydratedSaved = state.savedOpportunities
    .map((saved) => ({
      saved,
      opportunity: OPPORTUNITIES.find((o) => o.id === saved.opportunityId),
    }))
    .filter(
      (
        entry
      ): entry is {
        saved: PersistedStudentState['savedOpportunities'][number];
        opportunity: (typeof OPPORTUNITIES)[number];
      } => Boolean(entry.opportunity)
    );

  const visibleSaved =
    statusFilter === 'all'
      ? hydratedSaved
      : hydratedSaved.filter((entry) => entry.saved.status === statusFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-sm font-medium text-blue-700">
            Personal Progress &amp; Application Tracker
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            My Plan — {activeTrack.shortTitle}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Stage: {STAGE_LABELS[state.profile.stage].label}. Everything you check off
            or save is stored locally in your browser so you can pick up right where
            you left off.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Saved Progress
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-lg px-3 py-1.5">
              <span className="text-xs font-medium text-slate-700">
                Clear all progress?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmingReset(false);
                }}
                className="px-2.5 py-1 text-xs font-semibold text-white bg-red-600 rounded hover:bg-red-700 cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Summary Metrics Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Roadmap Steps Done</p>
          <p className="mt-2 text-2xl sm:text-3xl font-bold font-mono text-slate-950 tabular-nums">
            {completedMilestones}/{trackMilestones.length}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('roadmap')}
            className="mt-2 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            Continue roadmap
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Portfolio Projects</p>
          <p className="mt-2 text-2xl sm:text-3xl font-bold font-mono text-slate-950 tabular-nums">
            {shippedProjects}/{activeTrack.projects.length}
          </p>
          <p className="mt-2 text-xs text-slate-500">Shipped with proof links</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Tracked Applications</p>
          <p className="mt-2 text-2xl sm:text-3xl font-bold font-mono text-slate-950 tabular-nums">
            {hydratedSaved.length}
          </p>
          <p className="mt-2 text-xs text-slate-500 font-mono tabular-nums">
            {
              hydratedSaved.filter(
                (i) => i.saved.status === 'applied' || i.saved.status === 'interviewing'
              ).length
            }{' '}
            submitted
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">First-Job Readiness</p>
          <p className="mt-2 text-2xl sm:text-3xl font-bold font-mono text-slate-950 tabular-nums">
            {readinessPct}%
          </p>
          <p className="mt-2 text-xs text-slate-500 font-mono tabular-nums">
            {readinessCompleted}/{readinessTotal} milestones checked
          </p>
        </div>
      </section>

      {/* Main Two-Column Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Saved Opportunities & Application Pipeline */}
        <section
          aria-labelledby="pipeline-heading"
          className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden"
        >
          <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 id="pipeline-heading" className="text-xl font-bold text-slate-950">
                Saved Courses, Hackathons &amp; Applications
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Track deadlines, team plans, and application progress in one list.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('opportunities')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add from Hub
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {hydratedSaved.length > 0 && (
            <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex items-center gap-1 overflow-x-auto">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-white text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                All ({hydratedSaved.length})
              </button>
              {STATUS_OPTIONS.map((opt) => {
                const count = hydratedSaved.filter(
                  (e) => e.saved.status === opt.value
                ).length;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setStatusFilter(opt.value)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                      statusFilter === opt.value
                        ? 'bg-white text-slate-950 font-semibold shadow-sm'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {opt.label} ({count})
                  </button>
                );
              })}
            </div>
          )}

          {visibleSaved.length === 0 ? (
            <div className="p-10 text-center space-y-4">
              <p className="text-base font-semibold text-slate-900">
                {hydratedSaved.length === 0
                  ? 'No saved opportunities yet'
                  : 'No items in this status column'}
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                {hydratedSaved.length === 0
                  ? 'Bookmark courses, hackathons, or internships from the Opportunity Hub to build your personal schedule.'
                  : 'Switch status tabs or add more opportunities from the hub.'}
              </p>
              <button
                type="button"
                onClick={() =>
                  hydratedSaved.length === 0
                    ? onNavigate('opportunities')
                    : setStatusFilter('all')
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
              >
                {hydratedSaved.length === 0
                  ? 'Explore Opportunities'
                  : 'Show All Saved Items'}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {visibleSaved.map(({ saved, opportunity }) => (
                <div key={opportunity.id} className="p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-blue-700 capitalize">
                          {opportunity.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{opportunity.organization}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {opportunity.timeline}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-950">
                        {opportunity.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={saved.status}
                        onChange={(e) =>
                          onUpdateOpportunityStatus(
                            opportunity.id,
                            e.target.value as ApplicationStatus
                          )
                        }
                        aria-label={`Application status for ${opportunity.title}`}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 cursor-pointer"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>

                      <a
                        href={opportunity.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${opportunity.title} official site`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onRemoveSavedOpportunity(opportunity.id)}
                        aria-label={`Remove ${opportunity.title} from plan`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 text-slate-500 hover:bg-red-50 hover:text-red-700 hover:border-red-200 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="sr-only" htmlFor={`note-${opportunity.id}`}>
                      Personal note for {opportunity.title}
                    </label>
                    <input
                      id={`note-${opportunity.id}`}
                      type="text"
                      value={saved.note}
                      onChange={(e) =>
                        onUpdateOpportunityNote(opportunity.id, e.target.value)
                      }
                      placeholder="Add personal note (deadline, teammate names, resume link)..."
                      className="w-full px-3.5 py-2 text-xs sm:text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* First-Job Readiness Checklist */}
        <section
          aria-labelledby="readiness-heading"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden"
        >
          <div className="p-6 border-b border-slate-200 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 id="readiness-heading" className="text-xl font-bold text-slate-950">
                First-Job Readiness Checklist
              </h2>
              <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                {readinessCompleted}/{readinessTotal}
              </span>
            </div>

            <p className="text-sm text-slate-600">
              Eight concrete milestones that turn uncertainty into interview calls.
            </p>

            <div
              className="h-2 w-full bg-slate-200 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={readinessPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="First job readiness checklist progress"
            >
              <div
                className="h-full bg-emerald-600 transition-all"
                style={{ width: `${readinessPct}%` }}
              />
            </div>
          </div>

          <div className="divide-y divide-slate-200">
            {FIRST_JOB_READINESS_CHECKLIST.map((item) => {
              const checked = state.readinessCompletedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleReadinessItem(item.id)}
                  className="w-full text-left p-5 flex items-start gap-3.5 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  {checked ? (
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="w-5 h-5 text-slate-300 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-500">
                      {item.category}
                    </p>
                    <p
                      className={`text-sm font-semibold ${
                        checked ? 'text-slate-500 line-through' : 'text-slate-950'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
