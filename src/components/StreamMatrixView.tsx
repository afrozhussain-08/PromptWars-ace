import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, MinusCircle } from 'lucide-react';
import { STREAM_OPTIONS } from '../data/streams';
import { CAREER_TRACKS } from '../data/careerTracks';
import type { CareerTrackId, StreamId } from '../types/career';

interface StreamMatrixViewProps {
  onSelectTrackAndOpenRoadmap: (trackId: CareerTrackId) => void;
}

export function StreamMatrixView({
  onSelectTrackAndOpenRoadmap,
}: StreamMatrixViewProps) {
  const [selectedStreamId, setSelectedStreamId] = useState<StreamId>('science-pcm');

  const selectedStream =
    STREAM_OPTIONS.find((s) => s.id === selectedStreamId) ?? STREAM_OPTIONS[0];

  const accessSummary = CAREER_TRACKS.map((track) => ({
    track,
    status: selectedStream.careerAccess[track.id],
  }));

  const directCount = accessSummary.filter((a) => a.status === 'direct').length;
  const bridgeCount = accessSummary.filter((a) => a.status === 'bridge').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-12">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <p className="text-sm font-medium text-blue-700">
          After Class 10 · Stream Decision Matrix
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
          Which stream keeps the careers you care about open?
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Most Class 10 regret happens because students choose a stream by peer pressure
          instead of checking subject eligibility. Select any Class 11–12 stream below
          to inspect subjects, entrance exams, and exact career access.
        </p>
      </div>

      {/* Interactive Stream Selector Bar */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 p-1.5 bg-slate-100 rounded-xl"
        role="tablist"
        aria-label="Class 11 and 12 streams"
      >
        {STREAM_OPTIONS.map((stream) => {
          const isActive = stream.id === selectedStreamId;
          return (
            <button
              key={stream.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedStreamId(stream.id)}
              className={`px-3 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                isActive
                  ? 'bg-white text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {stream.shortName}
            </button>
          );
        })}
      </div>

      {/* Two-Column Stream Detail Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Stream Details */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs text-slate-500 tabular-nums">
              {directCount} direct tracks · {bridgeCount} bridgeable tracks
            </p>
            <h2 className="text-2xl font-bold text-slate-950">
              {selectedStream.name}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {selectedStream.summary}
            </p>
          </div>

          <div className="pt-5 border-t border-slate-200 space-y-4">
            <div>
              <h3 className="text-xs font-semibold text-slate-500">
                Core Subjects
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {selectedStream.coreSubjects.join(' · ')}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500">
                Strong 5th / Elective Choices
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                {selectedStream.popularElectives.join(' · ')}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500">
                Who This Fits Best
              </h3>
              <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                {selectedStream.whoItFits}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500">
                Major Entrance Exams Unlocked
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {selectedStream.keyEntranceExams.join(' · ')}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500">
                Common College Degrees
              </h3>
              <ul className="mt-1.5 space-y-1 text-sm text-slate-700">
                {selectedStream.popularDegrees.map((degree) => (
                  <li key={degree}>• {degree}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <p className="text-xs font-semibold text-slate-900">
              Common Myth to Ignore
            </p>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              {selectedStream.mythBuster}
            </p>
          </div>
        </section>

        {/* Right: Career Door Matrix */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
            <div>
              <h2 className="text-xl font-bold text-slate-950">
                Which career tracks stay open with {selectedStream.shortName}?
              </h2>
              <p className="mt-0.5 text-sm text-slate-600">
                Click any eligible track to inspect its full Class 10 to first-job roadmap.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-200">
            {accessSummary.map(({ track, status }) => {
              const isDirect = status === 'direct';
              const isBridge = status === 'bridge';

              return (
                <div
                  key={track.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 max-w-xl">
                    <div className="flex items-center gap-2 text-xs font-medium">
                      {isDirect && (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Direct Eligibility
                        </span>
                      )}
                      {isBridge && (
                        <span className="inline-flex items-center gap-1 text-amber-700">
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          Open via Bridge Degree or Portfolio
                        </span>
                      )}
                      {!isDirect && !isBridge && (
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <MinusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          Usually Requires PCM or PCB
                        </span>
                      )}
                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <span className="font-mono text-slate-500 tabular-nums">
                        {track.indiaSalaryRange}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-950">
                      {track.title}
                    </h3>
                    <p className="text-sm text-slate-600">{track.tagline}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTrackAndOpenRoadmap(track.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-blue-700 border border-slate-200 rounded-lg hover:bg-blue-50/50 hover:border-blue-300 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    See Roadmap
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Quick Side-by-Side Comparison Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-950">
            At-a-glance Stream vs. Career Comparison
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Direct = standard college entrance path. Bridge = accessible via alternative degrees, CUET, or strong portfolio.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3.5 px-5 whitespace-nowrap">Stream</th>
                {CAREER_TRACKS.map((track) => (
                  <th key={track.id} className="py-3.5 px-4 whitespace-nowrap">
                    {track.shortTitle}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {STREAM_OPTIONS.map((stream) => {
                const isSelected = stream.id === selectedStreamId;
                return (
                  <tr
                    key={stream.id}
                    onClick={() => setSelectedStreamId(stream.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-blue-50/40' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-3.5 px-5 font-semibold text-slate-900 whitespace-nowrap">
                      {stream.shortName}
                    </td>
                    {CAREER_TRACKS.map((track) => {
                      const access = stream.careerAccess[track.id];
                      return (
                        <td key={track.id} className="py-3.5 px-4 whitespace-nowrap text-xs">
                          {access === 'direct' && (
                            <span className="font-medium text-emerald-700">Direct</span>
                          )}
                          {access === 'bridge' && (
                            <span className="font-medium text-amber-700">Bridge</span>
                          )}
                          {access === 'restricted' && (
                            <span className="text-slate-400">Restricted</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
