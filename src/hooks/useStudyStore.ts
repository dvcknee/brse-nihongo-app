import { useEffect, useMemo, useState } from 'react';
import { DAILY_BLOCKS, INITIAL_TECH_TERMS, ROADMAP_PHASES, TechTerm } from '../data/roadmapData';
import {
  calculateDailyMinutes,
  calculateStreak,
  DEFAULT_STUDY_STATE,
  getDateKey,
  parseImportedState,
  StudyState,
} from '../utils/studyLogic';

const STORAGE_KEY = 'kakehashi_brse_state_v1';

function loadState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STUDY_STATE;
    const result = parseImportedState(raw);
    return result.ok && result.state ? result.state : DEFAULT_STUDY_STATE;
  } catch {
    return DEFAULT_STUDY_STATE;
  }
}

export function useStudyStore() {
  const [state, setState] = useState<StudyState>(loadState);
  const todayKey = getDateKey();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const setCurrentMonth = (month: number) => {
    const clamped = Math.max(1, Math.min(18, Math.round(month)));
    setState((prev) => ({ ...prev, currentMonth: clamped }));
  };

  const toggleChecklistTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      checkedTasks: {
        ...prev.checkedTasks,
        [taskId]: !prev.checkedTasks[taskId],
      },
    }));
  };

  const toggleDailyBlock = (blockId: string, forceDone?: boolean) => {
    setState((prev) => {
      const current = prev.dailyDoneByDate[todayKey] ?? [];
      const exists = current.includes(blockId);
      const shouldBeDone = forceDone !== undefined ? forceDone : !exists;
      const updated = shouldBeDone
        ? Array.from(new Set([...current, blockId]))
        : current.filter((id) => id !== blockId);
      return {
        ...prev,
        dailyDoneByDate: {
          ...prev.dailyDoneByDate,
          [todayKey]: updated,
        },
      };
    });
  };

  const updatePlatformMetric = (platformId: string, value: string) => {
    setState((prev) => ({
      ...prev,
      platformMetrics: {
        ...prev.platformMetrics,
        [platformId]: value,
      },
    }));
  };

  const toggleMasteredTerm = (termId: string) => {
    setState((prev) => {
      const exists = prev.masteredTermIds.includes(termId);
      return {
        ...prev,
        masteredTermIds: exists
          ? prev.masteredTermIds.filter((id) => id !== termId)
          : [...prev.masteredTermIds, termId],
      };
    });
  };

  const addCustomTerm = (term: Omit<TechTerm, 'id'>) => {
    const newTerm: TechTerm = {
      ...term,
      id: `custom-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      customTerms: [newTerm, ...prev.customTerms],
    }));
  };

  const removeCustomTerm = (termId: string) => {
    setState((prev) => ({
      ...prev,
      customTerms: prev.customTerms.filter((t) => t.id !== termId),
      masteredTermIds: prev.masteredTermIds.filter((id) => id !== termId),
    }));
  };

  const resetAllProgress = () => {
    setState(DEFAULT_STUDY_STATE);
  };

  const exportProgressJson = (): string => {
    return JSON.stringify(
      {
        version: 1,
        exportedAt: new Date().toISOString(),
        data: state,
      },
      null,
      2
    );
  };

  const importProgressJson = (rawJson: string): { ok: boolean; error?: string } => {
    const result = parseImportedState(rawJson);
    if (!result.ok || !result.state) {
      return { ok: false, error: result.error };
    }
    setState(result.state);
    return { ok: true };
  };

  const allTerms = useMemo(
    () => [...state.customTerms, ...INITIAL_TECH_TERMS],
    [state.customTerms]
  );

  const todayCompletedBlocks = state.dailyDoneByDate[todayKey] ?? [];

  const todayMinutes = useMemo(
    () => calculateDailyMinutes(todayCompletedBlocks),
    [todayCompletedBlocks]
  );

  const totalDailyMinutes = useMemo(
    () => DAILY_BLOCKS.reduce((sum, block) => sum + block.durationMinutes, 0),
    []
  );

  const last7Days = useMemo(() => {
    const days: { key: string; label: string; minutes: number; isToday: boolean }[] = [];
    const weekdayLabels = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = getDateKey(d);
      const doneIds = state.dailyDoneByDate[key] ?? [];
      days.push({
        key,
        label: weekdayLabels[d.getDay()],
        minutes: calculateDailyMinutes(doneIds),
        isToday: i === 0,
      });
    }
    return days;
  }, [state.dailyDoneByDate]);

  const streakDays = useMemo(
    () => calculateStreak(state.dailyDoneByDate),
    [state.dailyDoneByDate]
  );

  const totalChecklistCount = useMemo(
    () => ROADMAP_PHASES.reduce((sum, p) => sum + p.checklist.length, 0),
    []
  );

  const completedChecklistCount = useMemo(
    () =>
      ROADMAP_PHASES.reduce(
        (sum, p) => sum + p.checklist.filter((item) => state.checkedTasks[item.id]).length,
        0
      ),
    [state.checkedTasks]
  );

  return {
    state,
    todayKey,
    allTerms,
    todayCompletedBlocks,
    todayMinutes,
    totalDailyMinutes,
    last7Days,
    streakDays,
    totalChecklistCount,
    completedChecklistCount,
    setCurrentMonth,
    toggleChecklistTask,
    toggleDailyBlock,
    updatePlatformMetric,
    toggleMasteredTerm,
    addCustomTerm,
    removeCustomTerm,
    resetAllProgress,
    exportProgressJson,
    importProgressJson,
  };
}
