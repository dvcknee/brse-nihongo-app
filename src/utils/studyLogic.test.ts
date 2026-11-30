import { describe, expect, it } from 'vitest';
import {
  calculateDailyMinutes,
  calculateStreak,
  getDateKey,
  parseImportedState,
} from './studyLogic';

describe('getDateKey', () => {
  it('formats dates as zero-padded YYYY-MM-DD', () => {
    expect(getDateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(getDateKey(new Date(2026, 10, 30))).toBe('2026-11-30');
  });
});

describe('calculateDailyMinutes', () => {
  it('sums valid block durations and ignores unknown IDs', () => {
    expect(calculateDailyMinutes(['morning-wk', 'noon-listen'])).toBe(50);
    expect(
      calculateDailyMinutes(['morning-wk', 'noon-listen', 'evening-bunpro', 'evening-satori'])
    ).toBe(120);
    expect(calculateDailyMinutes(['unknown-id'])).toBe(0);
  });
});

describe('calculateStreak', () => {
  it('counts consecutive active days ending today', () => {
    const ref = new Date(2026, 10, 30);
    const map = {
      '2026-11-28': ['morning-wk'],
      '2026-11-29': ['noon-listen'],
      '2026-11-30': ['evening-bunpro'],
    };
    expect(calculateStreak(map, ref)).toBe(3);
  });

  it('preserves streak from yesterday if today has no completed blocks yet', () => {
    const ref = new Date(2026, 10, 30);
    const map = {
      '2026-11-28': ['morning-wk'],
      '2026-11-29': ['morning-wk'],
    };
    expect(calculateStreak(map, ref)).toBe(2);
  });

  it('returns 0 when both today and yesterday have no completed blocks', () => {
    const ref = new Date(2026, 10, 30);
    const map = {
      '2026-11-27': ['morning-wk'],
    };
    expect(calculateStreak(map, ref)).toBe(0);
  });
});

describe('parseImportedState', () => {
  it('parses wrapped backup format and clamps month range', () => {
    const raw = JSON.stringify({
      version: 1,
      data: {
        currentMonth: 25,
        checkedTasks: { 'p1-1': true },
        masteredTermIds: ['term-shiyousho'],
      },
    });
    const res = parseImportedState(raw);
    expect(res.ok).toBe(true);
    expect(res.state?.currentMonth).toBe(18);
    expect(res.state?.checkedTasks['p1-1']).toBe(true);
    expect(res.state?.masteredTermIds).toEqual(['term-shiyousho']);
  });

  it('rejects malformed JSON and non-object payloads', () => {
    expect(parseImportedState('{invalid json').ok).toBe(false);
    expect(parseImportedState('[]').ok).toBe(false);
    expect(parseImportedState('"hello"').ok).toBe(false);
  });
});
