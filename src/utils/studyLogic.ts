import { DAILY_BLOCKS, TechTerm } from '../data/roadmapData';

export interface StudyState {
  currentMonth: number;
  checkedTasks: Record<string, boolean>;
  dailyDoneByDate: Record<string, string[]>;
  platformMetrics: Record<string, string>;
  masteredTermIds: string[];
  customTerms: TechTerm[];
}

export const DEFAULT_STUDY_STATE: StudyState = {
  currentMonth: 1,
  checkedTasks: {},
  dailyDoneByDate: {},
  platformMetrics: {},
  masteredTermIds: [],
  customTerms: [],
};

export function getDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateDailyMinutes(completedBlockIds: string[]): number {
  return DAILY_BLOCKS.reduce((sum, block) => {
    return completedBlockIds.includes(block.id) ? sum + block.durationMinutes : sum;
  }, 0);
}

export function calculateStreak(
  dailyDoneByDate: Record<string, string[]>,
  referenceDate: Date = new Date()
): number {
  let streak = 0;
  const cursor = new Date(referenceDate);

  const todayCount = (dailyDoneByDate[getDateKey(cursor)] ?? []).length;
  if (todayCount === 0) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const key = getDateKey(cursor);
    const count = (dailyDoneByDate[key] ?? []).length;
    if (count > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

export function parseImportedState(rawJson: string): {
  ok: boolean;
  state?: StudyState;
  error?: string;
} {
  try {
    const parsed = JSON.parse(rawJson) as { data?: Partial<StudyState> } & Partial<StudyState>;
    const source = parsed.data ?? parsed;
    if (!source || typeof source !== 'object' || Array.isArray(source)) {
      return { ok: false, error: 'File JSON không đúng định dạng backup.' };
    }

    const currentMonth =
      typeof source.currentMonth === 'number' && Number.isFinite(source.currentMonth)
        ? Math.max(1, Math.min(18, Math.round(source.currentMonth)))
        : 1;

    return {
      ok: true,
      state: {
        currentMonth,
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
      },
    };
  } catch {
    return { ok: false, error: 'Không đọc được file JSON. Kiểm tra lại nội dung file.' };
  }
}
