import { useEffect, useMemo, useState } from 'react';
import { DAILY_BLOCKS, INITIAL_TECH_TERMS, ROADMAP_PHASES, TechTerm } from '../data/roadmapData';

const STORAGE_KEY = 'kakehashi_brse_state_v1';

export interface StudyState {
  currentMonth: number;
  checkedTasks: Record<string, boolean>;
  dailyDoneByDate: Record<string, string[]>;
  platformMetrics: Record<string, string>;
  masteredTermIds: string[];
  customTerms: TechTerm[];
}

const DEFAULT_STATE: StudyState = {
  currentMonth: 1,
  checkedTasks: {},
  dailyDoneByDate: {},
  platformMetrics: {},
  masteredTermIds: [],
  customTerms: [],
};

function getDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function loadState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    return {
      currentMonth: typeof parsed.currentMonth === 'number' ? parsed.currentMonth : 1,
      checkedTasks: parsed.checkedTasks ?? {},
      dailyDoneByDate: parsed.dailyDoneByDate ?? {},
      platformMetrics: parsed.platformMetrics ?? {},
      masteredTermIds: Array.isArray(parsed.masteredTermIds) ? parsed.masteredTermIds : [],
      customTerms: Array.isArray(parsed.customTerms) ? parsed.customTerms : [],
    };
  } catch {
    return DEFAULT_STATE;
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
    setState(DEFAULT_STATE);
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
    try {
      const parsed = JSON.parse(rawJson) as { data?: Partial<StudyState> } & Partial<StudyState>;
      const source = parsed.data ?? parsed;
      if (!source || typeof source !== 'object') {
        return { ok: false, error: 'File JSON không đúng định dạng backup.' };
      }
      setState({
        currentMonth:
          typeof source.currentMonth === 'number'
            ? Math.max(1, Math.min(18, Math.round(source.currentMonth)))
            : 1,
        checkedTasks:
          source.checkedTasks && typeof source.checkedTasks === 'object' ? source.checkedTasks : {},
        dailyDoneByDate:
          source.dailyDoneByDate && typeof source.dailyDoneByDate === 'object'
            ? source.dailyDoneByDate
            : {},
        platformMetrics:
          source.platformMetrics && typeof source.platformMetrics === 'object'
            ? source.platformMetrics
            : {},
        masteredTermIds: Array.isArray(source.masteredTermIds) ? source.masteredTermIds : [],
        customTerms: Array.isArray(source.customTerms) ? source.customTerms : [],
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Không đọc được file JSON. Kiểm tra lại nội dung file.' };
    }
  };

  const allTerms = useMemo(
    () => [...state.customTerms, ...INITIAL_TECH_TERMS],
    [state.customTerms]
  );

  const todayCompletedBlocks = state.dailyDoneByDate[todayKey] ?? [];

  const todayMinutes = useMemo(() => {
    return DAILY_BLOCKS.reduce((sum, block) => {
      return todayCompletedBlocks.includes(block.id) ? sum + block.durationMinutes : sum;
    }, 0);
  }, [todayCompletedBlocks]);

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
      const minutes = DAILY_BLOCKS.reduce(
        (sum, b) => (doneIds.includes(b.id) ? sum + b.durationMinutes : sum),
        0
      );
      days.push({
        key,
        label: weekdayLabels[d.getDay()],
        minutes,
        isToday: i === 0,
      });
    }
    return days;
  }, [state.dailyDoneByDate]);

  const streakDays = useMemo(() => {
    let streak = 0;
    const d = new Date();
    // If today has 0 blocks yet, check starting from yesterday
    const todayCount = (state.dailyDoneByDate[getDateKey(d)] ?? []).length;
    if (todayCount === 0) {
      d.setDate(d.getDate() - 1);
    }
    while (true) {
      const key = getDateKey(d);
      const count = (state.dailyDoneByDate[key] ?? []).length;
      if (count > 0) {
        streak += 1;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }, [state.dailyDoneByDate]);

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
