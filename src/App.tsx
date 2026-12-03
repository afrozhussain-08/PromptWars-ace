import { useEffect, useState } from 'react';
import { TopBar } from './components/TopBar';
import { CompassView } from './components/CompassView';
import { StreamMatrixView } from './components/StreamMatrixView';
import { RoadmapView } from './components/RoadmapView';
import { OpportunitiesView } from './components/OpportunitiesView';
import { TrackerView } from './components/TrackerView';
import {
  clearStudentState,
  loadStudentState,
  saveStudentState,
} from './utils/storage';
import type {
  ApplicationStatus,
  CareerTrackId,
  EducationStage,
  MilestoneStatus,
  NavSection,
  PersistedStudentState,
  StudentProfile,
} from './types/career';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('compass');
  const [studentState, setStudentState] = useState<PersistedStudentState>(() =>
    loadStudentState()
  );

  useEffect(() => {
    saveStudentState(studentState);
  }, [studentState]);

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProfile = (updates: Partial<StudentProfile>) => {
    setStudentState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...updates,
      },
    }));
  };

  const handleSelectTrackAndOpenRoadmap = (
    trackId: CareerTrackId,
    stage?: EducationStage
  ) => {
    setStudentState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        selectedTrackId: trackId,
        stage: stage ?? prev.profile.stage,
      },
    }));
    handleNavigate('roadmap');
  };

  const handleSetMilestoneStatus = (
    milestoneId: string,
    status: MilestoneStatus
  ) => {
    setStudentState((prev) => ({
      ...prev,
      milestoneStatuses: {
        ...prev.milestoneStatuses,
        [milestoneId]: status,
      },
    }));
  };

  const handleToggleProjectCompleted = (projectId: string) => {
    setStudentState((prev) => {
      const exists = prev.completedProjectIds.includes(projectId);
      return {
        ...prev,
        completedProjectIds: exists
          ? prev.completedProjectIds.filter((id) => id !== projectId)
          : [...prev.completedProjectIds, projectId],
      };
    });
  };

  const handleToggleSaveOpportunity = (opportunityId: string) => {
    setStudentState((prev) => {
      const exists = prev.savedOpportunities.some(
        (item) => item.opportunityId === opportunityId
      );
      if (exists) {
        return {
          ...prev,
          savedOpportunities: prev.savedOpportunities.filter(
            (item) => item.opportunityId !== opportunityId
          ),
        };
      }
      return {
        ...prev,
        savedOpportunities: [
          {
            opportunityId,
            status: 'saved',
            note: '',
            savedAt: new Date().toISOString().slice(0, 10),
          },
          ...prev.savedOpportunities,
        ],
      };
    });
  };

  const handleUpdateOpportunityStatus = (
    opportunityId: string,
    status: ApplicationStatus
  ) => {
    setStudentState((prev) => ({
      ...prev,
      savedOpportunities: prev.savedOpportunities.map((item) =>
        item.opportunityId === opportunityId ? { ...item, status } : item
      ),
    }));
  };

  const handleUpdateOpportunityNote = (opportunityId: string, note: string) => {
    setStudentState((prev) => ({
      ...prev,
      savedOpportunities: prev.savedOpportunities.map((item) =>
        item.opportunityId === opportunityId ? { ...item, note } : item
      ),
    }));
  };

  const handleRemoveSavedOpportunity = (opportunityId: string) => {
    setStudentState((prev) => ({
      ...prev,
      savedOpportunities: prev.savedOpportunities.filter(
        (item) => item.opportunityId !== opportunityId
      ),
    }));
  };

  const handleToggleReadinessItem = (id: string) => {
    setStudentState((prev) => {
      const exists = prev.readinessCompletedIds.includes(id);
      return {
        ...prev,
        readinessCompletedIds: exists
          ? prev.readinessCompletedIds.filter((item) => item !== id)
          : [...prev.readinessCompletedIds, id],
      };
    });
  };

  const handleResetAllProgress = () => {
    setStudentState(clearStudentState());
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <TopBar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        hasCompletedCompass={studentState.profile.hasCompletedCompass}
      />

      <main className="flex-1">
        {activeSection === 'compass' && (
          <CompassView
            profile={studentState.profile}
            onUpdateProfile={handleUpdateProfile}
            onSelectTrackAndOpenRoadmap={handleSelectTrackAndOpenRoadmap}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'streams' && (
          <StreamMatrixView
            onSelectTrackAndOpenRoadmap={handleSelectTrackAndOpenRoadmap}
          />
        )}

        {activeSection === 'roadmap' && (
          <RoadmapView
            selectedTrackId={studentState.profile.selectedTrackId}
            stage={studentState.profile.stage}
            milestoneStatuses={studentState.milestoneStatuses}
            completedProjectIds={studentState.completedProjectIds}
            savedOpportunities={studentState.savedOpportunities}
            onSelectTrack={(trackId) =>
              handleUpdateProfile({ selectedTrackId: trackId })
            }
            onSelectStage={(stage) => handleUpdateProfile({ stage })}
            onSetMilestoneStatus={handleSetMilestoneStatus}
            onToggleProjectCompleted={handleToggleProjectCompleted}
            onToggleSaveOpportunity={handleToggleSaveOpportunity}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'opportunities' && (
          <OpportunitiesView
            defaultTrackId={studentState.profile.selectedTrackId}
            defaultStage={studentState.profile.stage}
            savedOpportunities={studentState.savedOpportunities}
            onToggleSaveOpportunity={handleToggleSaveOpportunity}
          />
        )}

        {activeSection === 'tracker' && (
          <TrackerView
            state={studentState}
            onUpdateOpportunityStatus={handleUpdateOpportunityStatus}
            onUpdateOpportunityNote={handleUpdateOpportunityNote}
            onRemoveSavedOpportunity={handleRemoveSavedOpportunity}
            onToggleReadinessItem={handleToggleReadinessItem}
            onResetAllProgress={handleResetAllProgress}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-600">
          <div>
            <span
              className="font-bold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Waymark
            </span>
            <span className="mx-2 text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>Step-by-step student career compass</span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <button
              type="button"
              onClick={() => handleNavigate('compass')}
              className="hover:text-slate-950 cursor-pointer"
            >
              Path Finder
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('streams')}
              className="hover:text-slate-950 cursor-pointer"
            >
              Class 10 Streams
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('roadmap')}
              className="hover:text-slate-950 cursor-pointer"
            >
              Career Roadmaps
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('opportunities')}
              className="hover:text-slate-950 cursor-pointer"
            >
              Opportunity Hub
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('tracker')}
              className="hover:text-slate-950 cursor-pointer"
            >
              My Plan
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}
