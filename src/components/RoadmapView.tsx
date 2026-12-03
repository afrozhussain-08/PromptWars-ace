import { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Copy,
  ExternalLink,
} from 'lucide-react';
import {
  CAREER_TRACKS,
  STAGE_LABELS,
  getCareerTrackById,
} from '../data/careerTracks';
import { OPPORTUNITIES } from '../data/opportunities';
import { STREAM_OPTIONS } from '../data/streams';
import type {
  CareerTrackId,
  EducationStage,
  MilestoneStatus,
  NavSection,
  SavedOpportunity,
} from '../types/career';

interface RoadmapViewProps {
  selectedTrackId: CareerTrackId;
  stage: EducationStage;
  milestoneStatuses: Record<string, MilestoneStatus>;
  completedProjectIds: string[];
  savedOpportunities: SavedOpportunity[];
  onSelectTrack: (trackId: CareerTrackId) => void;
  onSelectStage: (stage: EducationStage) => void;
  onSetMilestoneStatus: (milestoneId: string, status: MilestoneStatus) => void;
  onToggleProjectCompleted: (projectId: string) => void;
  onToggleSaveOpportunity: (opportunityId: string) => void;
  onNavigate: (section: NavSection) => void;
}

const STATUS_CYCLE: Record<MilestoneStatus, MilestoneStatus> = {
  'not-started': 'in-progress',
  'in-progress': 'completed',
  completed: 'not-started',
};

export function RoadmapView({
  selectedTrackId,
  stage,
  milestoneStatuses,
  completedProjectIds,
  savedOpportunities,
  onSelectTrack,
  onSelectStage,
  onSetMilestoneStatus,
  onToggleProjectCompleted,
  onToggleSaveOpportunity,
  onNavigate,
}: RoadmapViewProps) {
  const [activePhaseNumber, setActivePhaseNumber] = useState<number | 'all'>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const track = getCareerTrackById(selectedTrackId);

  const allMilestones = track.phases.flatMap((phase) => phase.milestones);
  const completedCount = allMilestones.filter(
    (m) => milestoneStatuses[m.id] === 'completed'
  ).length;
  const inProgressCount = allMilestones.filter(
    (m) => milestoneStatuses[m.id] === 'in-progress'
  ).length;
  const shippedProjectsCount = track.projects.filter((p) =>
    completedProjectIds.includes(p.id)
  ).length;

  const progressPct =
    allMilestones.length > 0
      ? Math.round((completedCount / allMilestones.length) * 100)
      : 0;

  // Next single actionable milestone
  const nextMilestone =
    allMilestones.find((m) => milestoneStatuses[m.id] === 'in-progress') ??
    allMilestones.find((m) => (milestoneStatuses[m.id] ?? 'not-started') === 'not-started') ??
    null;

  const nextMilestonePhase = nextMilestone
    ? track.phases.find((p) => p.milestones.some((m) => m.id === nextMilestone.id))
    : null;

  const matchedOpportunities = OPPORTUNITIES.filter((opp) =>
    opp.trackIds.includes(track.id)
  ).slice(0, 4);

  const recommendedStreamNames = track.recommendedStreams
    .map((id) => STREAM_OPTIONS.find((s) => s.id === id)?.shortName)
    .filter(Boolean)
    .join(' · ');

  const visiblePhases =
    activePhaseNumber === 'all'
      ? track.phases
      : track.phases.filter((p) => p.phaseNumber === activePhaseNumber);

  const handleCopyEmail = async () => {
    const text = `Subject: ${track.firstJobPlaybook.coldEmailSubject}\n\n${track.firstJobPlaybook.coldEmailBody}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-12">
      {/* Workspace Toolbar: Track + Stage Switcher */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-sm font-medium text-blue-700">
              Step-by-Step Career Roadmap
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              {track.title}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              {track.dayInTheLife}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
              <span>Career Track</span>
              <select
                value={selectedTrackId}
                onChange={(e) => onSelectTrack(e.target.value as CareerTrackId)}
                className="px-3.5 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 cursor-pointer"
              >
                {CAREER_TRACKS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
              <span>Your Current Stage</span>
              <select
                value={stage}
                onChange={(e) => onSelectStage(e.target.value as EducationStage)}
                className="px-3.5 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 cursor-pointer"
              >
                {(Object.keys(STAGE_LABELS) as EducationStage[]).map((key) => (
                  <option key={key} value={key}>
                    {STAGE_LABELS[key].shortLabel}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Fact Strip: Streams, Degrees, Roles, Progress */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-slate-200">
          <div>
            <p className="text-xs font-medium text-slate-500">Recommended Class 11–12</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {recommendedStreamNames}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('streams')}
              className="mt-1 text-xs font-medium text-blue-700 hover:underline cursor-pointer"
            >
              Inspect stream eligibility
            </button>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Common Entry Roles</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {track.entryRoles[0]}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 font-mono tabular-nums">
              {track.indiaSalaryRange} · {track.globalSalaryRange}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Key Entrance Exams</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {track.entranceExams.slice(0, 3).join(' · ')}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              {track.commonDegrees[0]}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Roadmap Completion</span>
              <span className="font-mono text-slate-900 tabular-nums">
                {progressPct}%
              </span>
            </div>
            <div
              className="mt-2 h-2 w-full bg-slate-200 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Roadmap progress"
            >
              <div
                className="h-full bg-blue-700 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-slate-600 font-mono tabular-nums">
              {completedCount}/{allMilestones.length} steps done · {inProgressCount} active ·{' '}
              {shippedProjectsCount}/{track.projects.length} projects
            </p>
          </div>
        </div>
      </section>

      {/* Next Single Action Callout (Eliminates Analysis Paralysis) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {nextMilestone && nextMilestonePhase ? (
          <>
            <div className="space-y-1.5 max-w-3xl">
              <p className="font-mono text-xs text-blue-700 tabular-nums">
                Your Next Single Step · Phase {nextMilestonePhase.phaseNumber}:{' '}
                {nextMilestonePhase.title}
              </p>
              <h2 className="text-xl font-bold text-slate-950">
                {nextMilestone.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {nextMilestone.summary} Deliverable: {nextMilestone.deliverable}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onSetMilestoneStatus(
                    nextMilestone.id,
                    milestoneStatuses[nextMilestone.id] === 'in-progress'
                      ? 'completed'
                      : 'in-progress'
                  )
                }
                className="px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap cursor-pointer"
              >
                {milestoneStatuses[nextMilestone.id] === 'in-progress'
                  ? 'Mark Completed'
                  : 'Start This Step'}
              </button>

              {nextMilestone.resourceUrl.startsWith('http') && (
                <a
                  href={nextMilestone.resourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
                >
                  Open {nextMilestone.resourceName}
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
            <div>
              <p className="text-xs font-medium text-emerald-700">
                All Phases Completed
              </p>
              <h2 className="text-xl font-bold text-slate-950 mt-0.5">
                You completed every milestone in {track.shortTitle}.
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Review your tracked internships and first-job readiness checklist in My Plan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tracker')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open My Plan
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>

      {/* 5-Phase Roadmap Filter & Milestones */}
      <section aria-labelledby="phases-heading" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 id="phases-heading" className="text-2xl font-bold text-slate-950">
              Five-Phase Learning &amp; Action Plan
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Tailored advice shown for:{' '}
              <span className="font-semibold text-slate-900">
                {STAGE_LABELS[stage].label}
              </span>
            </p>
          </div>

          <div
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
            role="tablist"
            aria-label="Filter roadmap phases"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activePhaseNumber === 'all'}
              onClick={() => setActivePhaseNumber('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                activePhaseNumber === 'all'
                  ? 'bg-white text-slate-950 shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              All 5 Phases
            </button>
            {track.phases.map((phase) => (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={activePhaseNumber === phase.phaseNumber}
                onClick={() => setActivePhaseNumber(phase.phaseNumber)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer font-mono tabular-nums ${
                  activePhaseNumber === phase.phaseNumber
                    ? 'bg-white text-slate-950 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Phase {phase.phaseNumber}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {visiblePhases.map((phase) => {
            const phaseDone = phase.milestones.filter(
              (m) => milestoneStatuses[m.id] === 'completed'
            ).length;

            return (
              <div
                key={phase.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <div className="p-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
                      <span className="text-blue-700 font-medium">
                        Phase 0{phase.phaseNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {phaseDone}/{phase.milestones.length} completed
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-950">
                      {phase.title}
                    </h3>
                    <p className="text-sm text-slate-600">{phase.goal}</p>
                  </div>

                  <div className="lg:max-w-sm bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                    <p className="text-xs font-semibold text-slate-900">
                      Guidance for {STAGE_LABELS[stage].shortLabel}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {phase.stageAdvice[stage]}
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-slate-200">
                  {phase.milestones.map((milestone) => {
                    const status: MilestoneStatus =
                      milestoneStatuses[milestone.id] ?? 'not-started';
                    const isCompleted = status === 'completed';
                    const isInProgress = status === 'in-progress';
                    const isStageMatch = milestone.bestForStages.includes(stage);

                    return (
                      <div
                        key={milestone.id}
                        className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                      >
                        <div className="flex items-start gap-4 max-w-3xl">
                          <button
                            type="button"
                            onClick={() =>
                              onSetMilestoneStatus(milestone.id, STATUS_CYCLE[status])
                            }
                            aria-label={`Change status for ${milestone.title}, currently ${status}`}
                            className="mt-0.5 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 rounded"
                          >
                            {isCompleted && (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            )}
                            {isInProgress && (
                              <Clock className="w-5 h-5 text-amber-600" />
                            )}
                            {!isCompleted && !isInProgress && (
                              <Circle className="w-5 h-5 text-slate-300 hover:text-slate-500" />
                            )}
                          </button>

                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                              <span className="font-mono tabular-nums">
                                {milestone.durationWeeks}{' '}
                                {milestone.durationWeeks === 1 ? 'week' : 'weeks'}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{milestone.cost}</span>
                              <span aria-hidden="true">·</span>
                              <span
                                className={
                                  isCompleted
                                    ? 'text-emerald-700 font-medium'
                                    : isInProgress
                                    ? 'text-amber-700 font-medium'
                                    : 'text-slate-500'
                                }
                              >
                                {isCompleted
                                  ? 'Completed'
                                  : isInProgress
                                  ? 'In Progress'
                                  : 'Not Started'}
                              </span>
                              {isStageMatch && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-blue-700 font-medium">
                                    Priority for {STAGE_LABELS[stage].shortLabel}
                                  </span>
                                </>
                              )}
                            </div>

                            <h4
                              className={`text-base font-semibold ${
                                isCompleted
                                  ? 'text-slate-500 line-through'
                                  : 'text-slate-950'
                              }`}
                            >
                              {milestone.title}
                            </h4>

                            <p className="text-sm text-slate-600 leading-relaxed">
                              {milestone.summary}
                            </p>

                            <p className="text-xs text-slate-700">
                              <span className="font-semibold">Proof deliverable:</span>{' '}
                              {milestone.deliverable}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pl-9 lg:pl-0 shrink-0">
                          {milestone.resourceUrl.startsWith('http') ? (
                            <a
                              href={milestone.resourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
                            >
                              {milestone.resourceName}
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <a
                              href={milestone.resourceUrl}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
                            >
                              {milestone.resourceName}
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              onSetMilestoneStatus(milestone.id, STATUS_CYCLE[status])
                            }
                            className="px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50/70 rounded-lg hover:bg-blue-100/70 whitespace-nowrap cursor-pointer"
                          >
                            {status === 'not-started' && 'Start Step'}
                            {status === 'in-progress' && 'Mark Done'}
                            {status === 'completed' && 'Reset'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tiered Portfolio Project Briefs */}
      <section id="projects-section" aria-labelledby="projects-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-700">
              Proof of Work · Which Projects to Build
            </p>
            <h2 id="projects-heading" className="mt-1 text-2xl font-bold text-slate-950">
              Three tiered portfolio projects for {track.shortTitle}
            </h2>
          </div>
          <p className="text-sm text-slate-600 font-mono tabular-nums">
            {shippedProjectsCount} of {track.projects.length} projects shipped
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {track.projects.map((project, index) => {
            const isShipped = completedProjectIds.includes(project.id);
            return (
              <article
                key={project.id}
                className={`bg-white border rounded-xl p-6 flex flex-col justify-between gap-6 ${
                  isShipped ? 'border-emerald-300' : 'border-slate-200'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono font-medium text-blue-700 tabular-nums">
                      0{index + 1} · {project.tier}
                    </span>
                    <span className="font-mono tabular-nums">
                      ~{project.estimatedWeeks} weeks
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-950">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {project.problemStatement}
                  </p>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <p className="text-xs font-semibold text-slate-900">
                      Tools &amp; Stack
                    </p>
                    <p className="text-xs text-slate-600">
                      {project.tools.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <p className="text-xs font-semibold text-slate-900">
                      What to Ship
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {project.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-xs text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">
                        Why recruiters care:{' '}
                      </span>
                      {project.recruiterSignal}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleProjectCompleted(project.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                    isShipped
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {isShipped ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      Project Shipped
                    </>
                  ) : (
                    'Mark Project Shipped'
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Matched Hackathons, Courses & Internships Strip */}
      <section aria-labelledby="matched-opps-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-700">
              Curated Opportunities
            </p>
            <h2 id="matched-opps-heading" className="mt-1 text-2xl font-bold text-slate-950">
              Top courses, hackathons &amp; internships for {track.shortTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('opportunities')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
          >
            Browse all {OPPORTUNITIES.length} opportunities
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {matchedOpportunities.map((opp) => {
            const isSaved = savedOpportunities.some(
              (item) => item.opportunityId === opp.id
            );
            return (
              <div
                key={opp.id}
                className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-blue-700 capitalize">
                      {opp.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{opp.organization}</span>
                    <span aria-hidden="true">·</span>
                    <span>{opp.format}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {opp.compensationOrCost}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-950">
                    {opp.title}
                  </h3>
                  <p className="text-sm text-slate-600">{opp.summary}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleSaveOpportunity(opp.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      isSaved
                        ? 'bg-blue-50 text-blue-800 border-blue-200'
                        : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        Saved in Plan
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                        Save to Plan
                      </>
                    )}
                  </button>

                  <a
                    href={opp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 whitespace-nowrap"
                  >
                    Official Site
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* First Job & Internship Playbook */}
      <section
        id="playbook-section"
        aria-labelledby="playbook-heading"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
      >
        <div className="border-b border-slate-200 pb-5">
          <p className="text-xs font-medium text-blue-700">
            First Job &amp; Internship Playbook
          </p>
          <h2 id="playbook-heading" className="mt-1 text-2xl font-bold text-slate-950">
            How to convert your {track.shortTitle} projects into interviews
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-950">
                What Your 1-Page Resume Must Highlight
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-600 leading-relaxed">
                {track.firstJobPlaybook.resumeFocus.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-200">
              <h3 className="text-sm font-bold text-slate-950">
                What Interviews Actually Test
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-600 leading-relaxed">
                {track.firstJobPlaybook.interviewBreakdown.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-slate-950">
                  Direct Outreach Email Template
                </h3>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 whitespace-nowrap cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy Template
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs font-mono text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-2">
                Subject: {track.firstJobPlaybook.coldEmailSubject}
              </p>

              <pre className="text-xs sm:text-sm text-slate-700 whitespace-pre-wrap font-sans leading-relaxed bg-white border border-slate-200 rounded-lg p-4">
                {track.firstJobPlaybook.coldEmailBody}
              </pre>
            </div>

            <p className="text-xs text-slate-500">
              Tip: Keep outreach under 120 words and always link directly to a live demo,
              GitHub repository, or portfolio case study.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
