import type { PersistedStudentState } from '../types/career';

const STORAGE_KEY = 'waymark_student_plan_v1';

export const DEFAULT_STUDENT_STATE: PersistedStudentState = {
  profile: {
    stage: 'early-college',
    interest: null,
    learningStyle: null,
    priority: null,
    selectedTrackId: 'software-engineering',
    hasCompletedCompass: false,
  },
  milestoneStatuses: {},
  completedProjectIds: [],
  savedOpportunities: [
    {
      opportunityId: 'course-cs50x',
      status: 'preparing',
      note: 'Complete Week 0–3 problem sets this month',
      savedAt: '2026-12-01',
    },
    {
      opportunityId: 'hack-mlh',
      status: 'saved',
      note: 'Find 2 teammates from class for next weekend build',
      savedAt: '2026-12-02',
    },
  ],
  readinessCompletedIds: [],
};

export function loadStudentState(): PersistedStudentState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_STUDENT_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedStudentState>;
    return {
      profile: {
        ...DEFAULT_STUDENT_STATE.profile,
        ...(parsed.profile ?? {}),
      },
      milestoneStatuses: parsed.milestoneStatuses ?? {},
      completedProjectIds: Array.isArray(parsed.completedProjectIds)
        ? parsed.completedProjectIds
        : [],
      savedOpportunities: Array.isArray(parsed.savedOpportunities)
        ? parsed.savedOpportunities
        : DEFAULT_STUDENT_STATE.savedOpportunities,
      readinessCompletedIds: Array.isArray(parsed.readinessCompletedIds)
        ? parsed.readinessCompletedIds
        : [],
    };
  } catch {
    return DEFAULT_STUDENT_STATE;
  }
}

export function saveStudentState(state: PersistedStudentState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / private mode errors gracefully
  }
}

export function clearStudentState(): PersistedStudentState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return {
    ...DEFAULT_STUDENT_STATE,
    savedOpportunities: [],
  };
}
