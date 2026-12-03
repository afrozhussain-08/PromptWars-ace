import { useState, useRef } from 'react';
import { ArrowRight, Check, ChevronLeft, RotateCcw } from 'lucide-react';
import {
  CAREER_TRACKS,
  INTEREST_OPTIONS,
  LEARNING_STYLE_OPTIONS,
  PRIORITY_OPTIONS,
  STAGE_LABELS,
  rankCareerTracks,
} from '../data/careerTracks';
import { STREAM_OPTIONS } from '../data/streams';
import type {
  CareerTrackId,
  EducationStage,
  ImmediatePriority,
  LearningStyle,
  NavSection,
  ProblemInterest,
  StudentProfile,
} from '../types/career';
import { MediaImage } from './MediaImage';

interface CompassViewProps {
  profile: StudentProfile;
  onUpdateProfile: (updates: Partial<StudentProfile>) => void;
  onSelectTrackAndOpenRoadmap: (trackId: CareerTrackId, stage?: EducationStage) => void;
  onNavigate: (section: NavSection) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_student_compass_1796305386004.jpg';

export function CompassView({
  profile,
  onUpdateProfile,
  onSelectTrackAndOpenRoadmap,
  onNavigate,
}: CompassViewProps) {
  const [wizardStep, setWizardStep] = useState<number>(
    profile.hasCompletedCompass ? 5 : 1
  );
  const compassRef = useRef<HTMLElement | null>(null);

  const rankedTracks = rankCareerTracks({
    interest: profile.interest,
    learningStyle: profile.learningStyle,
    stage: profile.stage,
  });

  const topRecommendations = rankedTracks.slice(0, 3);

  const scrollToCompass = () => {
    compassRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleStageQuickStart = (stage: EducationStage) => {
    onUpdateProfile({ stage });
    setWizardStep(2);
    scrollToCompass();
  };

  const handleSelectStage = (stage: EducationStage) => {
    onUpdateProfile({ stage });
    setWizardStep(2);
  };

  const handleSelectInterest = (interest: ProblemInterest) => {
    onUpdateProfile({ interest });
    setWizardStep(3);
  };

  const handleSelectLearningStyle = (learningStyle: LearningStyle) => {
    onUpdateProfile({ learningStyle });
    setWizardStep(4);
  };

  const handleSelectPriority = (priority: ImmediatePriority) => {
    const bestTrack = rankCareerTracks({
      interest: profile.interest,
      learningStyle: profile.learningStyle,
      stage: profile.stage,
    })[0];

    onUpdateProfile({
      priority,
      selectedTrackId: bestTrack.track.id,
      hasCompletedCompass: true,
    });
    setWizardStep(5);
  };

  const handleRestartCompass = () => {
    onUpdateProfile({
      interest: null,
      learningStyle: null,
      priority: null,
      hasCompletedCompass: false,
    });
    setWizardStep(1);
  };

  const recommendedStreamForTopTrack = STREAM_OPTIONS.find((s) =>
    topRecommendations[0]?.track.recommendedStreams.includes(s.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-16">
      {/* Asymmetric 2-Column Editorial Hero */}
      <section aria-labelledby="hero-heading">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <p className="text-sm font-medium text-blue-700">
                From Class 10 stream decisions to your first job offer
              </p>

              <h1
                id="hero-heading"
                className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-[1.08]"
              >
                You do not need twenty open tabs to plan your career.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Answer four practical questions to see which stream or career fits you,
                what to study first, which projects prove your skill, and where the
                right hackathons and internships live.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (wizardStep === 5) setWizardStep(1);
                    scrollToCompass();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  Start 2-Minute Path Finder
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('streams')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  After Class 10 Stream Guide
                </button>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-200">
              <p className="text-xs font-medium text-slate-500 mb-3">
                Or jump straight to where you are right now:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(Object.keys(STAGE_LABELS) as EducationStage[]).map((stageKey) => {
                  const stageInfo = STAGE_LABELS[stageKey];
                  const isCurrent = profile.stage === stageKey;
                  return (
                    <button
                      key={stageKey}
                      type="button"
                      onClick={() => handleStageQuickStart(stageKey)}
                      className={`text-left px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-blue-50/70 border-blue-300 text-blue-900'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block font-semibold truncate">
                        {stageInfo.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-white">
              <MediaImage
                src={HERO_IMAGE}
                alt="Sunlit university study desk with an open learning roadmap notebook, laptop, and minimalist brass compass"
                fallbackTitle="Waymark Student Career Compass"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column structured journey strip below hero split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-mono text-xs text-slate-500 tabular-nums">01 · Direction</p>
            <h2 className="mt-1 text-base font-semibold text-slate-900">
              Stream &amp; Career Clarity
            </h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              See which Class 11–12 streams unlock which careers before committing.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-slate-500 tabular-nums">02 · Skills &amp; Projects</p>
            <h2 className="mt-1 text-base font-semibold text-slate-900">
              Ordered 5-Phase Roadmap
            </h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Follow vetted free courses and build tiered projects recruiters trust.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-slate-500 tabular-nums">03 · Real Experience</p>
            <h2 className="mt-1 text-base font-semibold text-slate-900">
              Unified Opportunity Hub
            </h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Filter courses, hackathons, fellowships, and entry-level roles in one place.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-slate-500 tabular-nums">04 · First Offer</p>
            <h2 className="mt-1 text-base font-semibold text-slate-900">
              Application &amp; Job Kit
            </h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Track deadlines, copy proven outreach emails, and check off job readiness.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 4-Step Path Finder */}
      <section
        ref={compassRef}
        id="path-finder"
        aria-labelledby="path-finder-heading"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <p className="font-mono text-xs text-blue-700 tabular-nums">
              {wizardStep <= 4 ? `Step ${wizardStep} of 4` : 'Personalized Matches Ready'}
            </p>
            <h2
              id="path-finder-heading"
              className="mt-1 text-2xl sm:text-3xl font-bold text-slate-950"
            >
              {wizardStep === 1 && 'Where are you in your academic journey?'}
              {wizardStep === 2 && 'What kind of problems do you enjoy working on?'}
              {wizardStep === 3 && 'How do you learn fastest?'}
              {wizardStep === 4 && 'What feels most urgent right now?'}
              {wizardStep === 5 && 'Recommended paths based on your answers'}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {wizardStep > 1 && wizardStep <= 4 && (
              <button
                type="button"
                onClick={() => setWizardStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Back
              </button>
            )}
            {wizardStep === 5 && (
              <button
                type="button"
                onClick={handleRestartCompass}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Retake Path Finder
              </button>
            )}
          </div>
        </div>

        {/* Clean horizontal step bar */}
        {wizardStep <= 4 && (
          <div
            className="grid grid-cols-4 gap-2 my-6"
            role="progressbar"
            aria-valuenow={wizardStep}
            aria-valuemin={1}
            aria-valuemax={4}
            aria-label="Path finder progress"
          >
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`h-1.5 rounded-full transition-colors ${
                  step <= wizardStep ? 'bg-blue-700' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
        )}

        {/* Step 1: Stage */}
        {wizardStep === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {(Object.keys(STAGE_LABELS) as EducationStage[]).map((stageKey) => {
              const info = STAGE_LABELS[stageKey];
              const selected = profile.stage === stageKey;
              return (
                <button
                  key={stageKey}
                  type="button"
                  onClick={() => handleSelectStage(stageKey)}
                  className={`text-left p-5 rounded-lg border transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                    selected
                      ? 'border-blue-700 bg-blue-50/40'
                      : 'border-slate-200 hover:border-slate-400 bg-white'
                  }`}
                >
                  <div>
                    <p className="text-base font-semibold text-slate-900">
                      {info.label}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{info.hint}</p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Step 2: Problem Interest */}
        {wizardStep === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {INTEREST_OPTIONS.map((option) => {
              const selected = profile.interest === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectInterest(option.id)}
                  className={`text-left p-5 rounded-lg border transition-colors cursor-pointer ${
                    selected
                      ? 'border-blue-700 bg-blue-50/40'
                      : 'border-slate-200 hover:border-slate-400 bg-white'
                  }`}
                >
                  <p className="text-base font-semibold text-slate-900">
                    {option.label}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {option.description}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 3: Learning Style */}
        {wizardStep === 3 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {LEARNING_STYLE_OPTIONS.map((option) => {
              const selected = profile.learningStyle === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectLearningStyle(option.id)}
                  className={`text-left p-5 rounded-lg border transition-colors cursor-pointer ${
                    selected
                      ? 'border-blue-700 bg-blue-50/40'
                      : 'border-slate-200 hover:border-slate-400 bg-white'
                  }`}
                >
                  <p className="text-base font-semibold text-slate-900">
                    {option.label}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {option.description}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 4: Immediate Priority */}
        {wizardStep === 4 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {PRIORITY_OPTIONS.map((option) => {
              const selected = profile.priority === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectPriority(option.id)}
                  className={`text-left p-5 rounded-lg border transition-colors cursor-pointer ${
                    selected
                      ? 'border-blue-700 bg-blue-50/40'
                      : 'border-slate-200 hover:border-slate-400 bg-white'
                  }`}
                >
                  <p className="text-base font-semibold text-slate-900">
                    {option.label}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {option.description}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 5: Personalized Recommendations */}
        {wizardStep === 5 && (
          <div className="pt-6 space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
              <span className="font-medium text-slate-900">Your profile:</span>
              <span>{STAGE_LABELS[profile.stage].label}</span>
              {profile.priority && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {PRIORITY_OPTIONS.find((p) => p.id === profile.priority)?.label}
                  </span>
                </>
              )}
            </div>

            {(profile.stage === 'class-10' || profile.priority === 'choose-stream') &&
              recommendedStreamForTopTrack && (
                <div className="p-5 rounded-lg bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-blue-700">
                      Recommended Class 11–12 Stream Starting Point
                    </p>
                    <h3 className="text-lg font-semibold text-slate-950">
                      {recommendedStreamForTopTrack.name}
                    </h3>
                    <p className="text-sm text-slate-600 max-w-2xl">
                      {recommendedStreamForTopTrack.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('streams')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Compare All 6 Streams
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {topRecommendations.map((item, idx) => (
                <div
                  key={item.track.id}
                  className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-medium text-blue-700 tabular-nums">
                        {idx === 0 ? '01 · Best Fit' : `0${idx + 1} · Strong Alternative`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Entry roles: {item.track.entryRoles[0]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {item.track.indiaSalaryRange}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-950">
                      {item.track.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.track.dayInTheLife}
                    </p>

                    <ul className="pt-1 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-700">
                      {item.matchReasons.map((reason) => (
                        <li key={reason} className="inline-flex items-center gap-1.5">
                          <Check
                            className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectTrackAndOpenRoadmap(item.track.id, profile.stage)
                      }
                      className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                        idx === 0
                          ? 'bg-blue-700 text-white hover:bg-blue-800'
                          : 'bg-white text-slate-900 border border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      Open Step-by-Step Roadmap
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Explore All 6 Career Tracks */}
      <section aria-labelledby="all-tracks-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Career Directory
            </p>
            <h2
              id="all-tracks-heading"
              className="mt-1 text-2xl sm:text-3xl font-bold text-slate-950"
            >
              Explore all six structured career tracks
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Every track includes stream eligibility, free starter courses, 3 portfolio
            projects, matched hackathons, and an interview playbook.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAREER_TRACKS.map((track) => {
            const isSelected = profile.selectedTrackId === track.id;
            return (
              <article
                key={track.id}
                className={`bg-white border rounded-xl overflow-hidden flex flex-col justify-between transition-colors ${
                  isSelected ? 'border-blue-700' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  {track.image ? (
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                      <MediaImage
                        src={track.image}
                        alt={track.imageAlt ?? track.title}
                        fallbackTitle={track.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="px-6 pt-6 pb-4 border-b border-slate-100 bg-slate-50/70">
                      <p className="font-mono text-xs text-slate-500 tabular-nums">
                        {track.phases.length} phases · {track.projects.length} portfolio projects
                      </p>
                      <p className="mt-2 text-sm font-medium text-slate-800">
                        Common entry: {track.entryRoles[0]}
                      </p>
                    </div>
                  )}

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono tabular-nums">
                        {track.indiaSalaryRange}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{track.entranceExams[0]}</span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-950">
                      {track.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {track.tagline}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    {isSelected ? 'Active roadmap' : `${track.phases.length} guided phases`}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectTrackAndOpenRoadmap(track.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
                  >
                    View Roadmap
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
