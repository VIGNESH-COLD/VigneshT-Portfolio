import { useCallback, useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface DayCell {
  dateKey: string;
  label: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface MonthBlock {
  key: string;
  label: string;
  weeks: (DayCell | null)[][];
}

interface LeetCodeBadge {
  id: string;
  displayName: string;
  icon: string;
  creationDate: string;
}

interface LeetCodeHeatmapState {
  username: string;
  totalSolved: number;
  maxStreak: number;
  activeDays: number;
  yearSubmissions: number;
  months: MonthBlock[];
}

const VERIFIED_BADGES: LeetCodeBadge[] = [
  {
    id: '10923913',
    displayName: '200 Days Badge 2026',
    icon: 'https://assets.leetcode.com/static_assets/others/200_1080_1080.png',
    creationDate: '2026-10-24',
  },
  {
    id: '10525773',
    displayName: '100 Days Badge 2026',
    icon: 'https://assets.leetcode.com/static_assets/others/100_1080_1080.png',
    creationDate: '2026-07-16',
  },
  {
    id: '9536104',
    displayName: '50 Days Badge 2026',
    icon: 'https://assets.leetcode.com/static_assets/others/50_1080_1080.png',
    creationDate: '2026-02-22',
  },
  {
    id: '8976671',
    displayName: '100 Days Badge 2025',
    icon: 'https://assets.leetcode.com/static_assets/others/lg25100.png',
    creationDate: '2025-12-21',
  },
  {
    id: '8495667',
    displayName: '50 Days Badge 2025',
    icon: 'https://assets.leetcode.com/static_assets/others/lg2550.png',
    creationDate: '2025-10-25',
  },
];

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function toUtcDayKey(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function getLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}

function computeCalendarMetrics(calendar?: Record<string, number>) {
  if (!calendar) {
    return { activeDays: 0, yearSubmissions: 0, maxStreak: 0 };
  }

  const dayCounts = new Map<number, number>();
  let yearSubmissions = 0;

  for (const [ts, rawCount] of Object.entries(calendar)) {
    const count = Number(rawCount);
    if (count > 0) {
      const dayIdx = Math.floor(Number(ts) / 86400);
      dayCounts.set(dayIdx, (dayCounts.get(dayIdx) ?? 0) + count);
      yearSubmissions += count;
    }
  }

  const sortedDays = [...dayCounts.keys()].sort((a, b) => a - b);
  let best = sortedDays.length > 0 ? 1 : 0;
  let run = 1;
  for (let i = 1; i < sortedDays.length; i++) {
    if (sortedDays[i] === sortedDays[i - 1] + 1) {
      run += 1;
      if (run > best) best = run;
    } else {
      run = 1;
    }
  }

  return {
    activeDays: sortedDays.length,
    yearSubmissions,
    maxStreak: best,
  };
}

function buildLeetCodeYearMonths(calendar?: Record<string, number>): MonthBlock[] {
  const byDateKey = new Map<string, number>();
  if (calendar) {
    for (const [ts, rawCount] of Object.entries(calendar)) {
      const key = toUtcDayKey(Number(ts) * 1000);
      byDateKey.set(key, (byDateKey.get(key) ?? 0) + Number(rawCount));
    }
  }

  const now = new Date();
  const endYear = now.getUTCFullYear();
  const endMonth = now.getUTCMonth();
  const todayUtcMs = Date.UTC(endYear, endMonth, now.getUTCDate());

  const months: MonthBlock[] = [];
  for (let offset = 11; offset >= 0; offset--) {
    const d = new Date(Date.UTC(endYear, endMonth - offset, 1));
    const year = d.getUTCFullYear();
    const month = d.getUTCMonth();
    const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

    const weeks: (DayCell | null)[][] = [];
    let currentWeek: (DayCell | null)[] = Array(7).fill(null);

    for (let day = 1; day <= daysInMonth; day++) {
      const cellMs = Date.UTC(year, month, day);
      if (cellMs > todayUtcMs) break;

      const cellDate = new Date(cellMs);
      const weekday = cellDate.getUTCDay();
      const dateKey = toUtcDayKey(cellMs);
      const count = byDateKey.get(dateKey) ?? 0;

      currentWeek[weekday] = {
        dateKey,
        label: `${MONTH_NAMES[month]} ${day}, ${year}`,
        count,
        level: getLevel(count),
      };

      if (weekday === 6 || day === daysInMonth || cellMs === todayUtcMs) {
        weeks.push(currentWeek);
        currentWeek = Array(7).fill(null);
      }
    }

    if (weeks.length > 0) {
      months.push({
        key: `${year}-${month}`,
        label: MONTH_NAMES[month],
        weeks,
      });
    }
  }

  return months;
}

const VERIFIED_BASELINE: LeetCodeHeatmapState = {
  username: PROFILE.leetcodeUsername || 'VIGNESH_T_07',
  totalSolved: 422,
  maxStreak: 171,
  activeDays: 268,
  yearSubmissions: 957,
  months: buildLeetCodeYearMonths(),
};

const CACHE_KEY_PREFIX = 'vignesh-leetcode-heatmap-cache:';

function getCacheKey(handle: string): string {
  return `${CACHE_KEY_PREFIX}${handle.trim().toLowerCase()}`;
}

function loadCachedHeatmap(handle: string): LeetCodeHeatmapState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(getCacheKey(handle));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LeetCodeHeatmapState>;
    if (
      !parsed ||
      typeof parsed.totalSolved !== 'number' ||
      !Array.isArray(parsed.months) ||
      parsed.months.length === 0
    ) {
      return null;
    }
    return {
      username: typeof parsed.username === 'string' ? parsed.username : handle.trim(),
      totalSolved: parsed.totalSolved,
      maxStreak: typeof parsed.maxStreak === 'number' ? parsed.maxStreak : 171,
      activeDays: typeof parsed.activeDays === 'number' ? parsed.activeDays : 268,
      yearSubmissions: typeof parsed.yearSubmissions === 'number' ? parsed.yearSubmissions : 957,
      months: parsed.months,
    };
  } catch {
    return null;
  }
}

function saveCachedHeatmap(handle: string, state: LeetCodeHeatmapState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getCacheKey(handle), JSON.stringify(state));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

const BADGES_CACHE_KEY_PREFIX = 'vignesh-leetcode-badges-cache:';

function loadCachedBadges(handle: string): LeetCodeBadge[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${BADGES_CACHE_KEY_PREFIX}${handle.trim().toLowerCase()}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LeetCodeBadge[];
    if (!Array.isArray(parsed) || parsed.length === 0) return null;
    return parsed.filter((b) => b && typeof b.displayName === 'string' && typeof b.icon === 'string');
  } catch {
    return null;
  }
}

function saveCachedBadges(handle: string, badges: LeetCodeBadge[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      `${BADGES_CACHE_KEY_PREFIX}${handle.trim().toLowerCase()}`,
      JSON.stringify(badges)
    );
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

async function fetchLiveLeetCodeBadges(handle: string): Promise<LeetCodeBadge[]> {
  const clean = handle.trim();
  const res = await fetch(
    `https://alfa-leetcode-api.onrender.com/${encodeURIComponent(clean)}/badges`,
    { cache: 'no-store' }
  );
  if (!res.ok) throw new Error('Failed to fetch LeetCode badges');

  const data = await res.json();
  const rawList = Array.isArray(data?.badges) ? data.badges : [];
  if (rawList.length === 0) throw new Error('No badges returned');

  return rawList.map((b: Record<string, unknown>, i: number) => {
    const iconStr = String(b.icon ?? '');
    const icon = iconStr.startsWith('http') ? iconStr : `https://leetcode.com${iconStr}`;
    return {
      id: String(b.id ?? i),
      displayName: String(b.displayName ?? b.name ?? 'LeetCode Badge'),
      icon,
      creationDate: String(b.creationDate ?? ''),
    };
  });
}

async function fetchLiveLeetCodeHeatmap(handle: string): Promise<LeetCodeHeatmapState> {
  const clean = handle.trim();
  const res = await fetch(
    `https://leetcode-api-faisalshohag.vercel.app/${encodeURIComponent(clean)}`,
    { cache: 'no-store' }
  );
  if (!res.ok) throw new Error('Failed to fetch LeetCode calendar');

  const data = await res.json();
  if (!data || typeof data.totalSolved !== 'number' || !data.submissionCalendar) {
    throw new Error('Invalid LeetCode payload');
  }

  const calMetrics = computeCalendarMetrics(data.submissionCalendar);
  return {
    username: clean,
    totalSolved: Number(data.totalSolved),
    maxStreak: calMetrics.maxStreak || 171,
    activeDays: calMetrics.activeDays || 268,
    yearSubmissions: calMetrics.yearSubmissions || 957,
    months: buildLeetCodeYearMonths(data.submissionCalendar),
  };
}

export function LeetCodeDashboard() {
  const handle = PROFILE.leetcodeUsername || 'VIGNESH_T_07';
  const [live, setLive] = useState<LeetCodeHeatmapState>(
    () => loadCachedHeatmap(handle) ?? VERIFIED_BASELINE
  );
  const [badges, setBadges] = useState<LeetCodeBadge[]>(
    () => loadCachedBadges(handle) ?? VERIFIED_BADGES
  );

  const syncHeatmap = useCallback(async () => {
    try {
      const next = await fetchLiveLeetCodeHeatmap(handle);
      setLive(next);
      saveCachedHeatmap(handle, next);
    } catch {
      // Keep previous latest cached data (or baseline if none cached yet)
    }
  }, [handle]);

  const syncBadges = useCallback(async () => {
    try {
      const next = await fetchLiveLeetCodeBadges(handle);
      setBadges(next);
      saveCachedBadges(handle, next);
    } catch {
      // Keep cached or verified badges on transient rate limit / error
    }
  }, [handle]);

  useEffect(() => {
    void syncHeatmap();
    void syncBadges();

    const onFocusOrVisible = () => {
      if (document.visibilityState === 'visible') {
        void syncHeatmap();
      }
    };
    window.addEventListener('focus', onFocusOrVisible);
    document.addEventListener('visibilitychange', onFocusOrVisible);

    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void syncHeatmap();
      }
    }, 60_000);

    return () => {
      window.removeEventListener('focus', onFocusOrVisible);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
      window.clearInterval(interval);
    };
  }, [syncHeatmap]);

  return (
    <div id="problem-solving" className="lc-card scroll-mt-24 p-4 sm:p-6 lg:p-8">
          <div className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-center lg:gap-6">
            <div className="lc-monolith flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: 'var(--status-ok)' }}
                  />
                  <h3
                    className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    LEETCODE
                  </h3>
                </div>
                <p
                  className="mt-2 font-display-kanit text-5xl font-black leading-none tabular-nums"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {live.totalSolved}
                </p>
                <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.12em]" style={{ color: 'var(--text-secondary)' }}>
                  PROBLEMS SOLVED
                </p>
              </div>

              <div className="space-y-1.5 border-t pt-3 font-mono-tech text-xs" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-muted)' }}>Past year</span>
                  <strong className="tabular-nums" style={{ color: 'var(--text-primary)' }}>{live.yearSubmissions}</strong>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-muted)' }}>Active days</span>
                  <strong className="tabular-nums" style={{ color: 'var(--text-primary)' }}>{live.activeDays}</strong>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-muted)' }}>Max streak</span>
                  <strong className="tabular-nums" style={{ color: 'var(--text-primary)' }}>{live.maxStreak}</strong>
                </div>
                <a
                  href={`https://leetcode.com/u/${encodeURIComponent(live.username)}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs hover:underline"
                  style={{ color: 'var(--accent-primary-text)' }}
                >
                  @{live.username}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="overflow-x-auto pb-1">
              <div
                className="lc-grid"
                role="img"
                aria-label="12-month LeetCode submission calendar heatmap"
              >
                {live.months.map((month) => (
                  <div key={month.key} className="flex flex-col items-center gap-2">
                    <div className="flex gap-[3px]">
                      {month.weeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex flex-col gap-[4px]">
                          {week.map((cell, dIdx) => {
                            if (!cell) {
                              return <span key={dIdx} className="h-[11px] w-[11px]" />;
                            }
                            const bg =
                              cell.level === 0
                                ? 'rgba(148, 163, 184, 0.2)'
                                : cell.level === 1
                                ? '#0e6027'
                                : cell.level === 2
                                ? '#19873c'
                                : cell.level === 3
                                ? '#1fd05a'
                                : '#39ef78';

                            return (
                              <span
                                key={cell.dateKey}
                                data-level={cell.level}
                                title={`${cell.label}: ${cell.count} submission${cell.count === 1 ? '' : 's'}`}
                                className="lc-voxel"
                                style={{ backgroundColor: bg }}
                              />
                            );
                          })}
                        </div>
                      ))}
                    </div>
                    <span
                      className="font-mono-tech text-[11px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {month.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {badges.length > 0 && (
            <div
              className="mt-5 border-t pt-4"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <p
                className="mb-3 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: 'var(--text-muted)' }}
              >
                EARNED BADGES · {badges.length}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {badges.map((badge) => (
                  <div
                    key={badge.id}
                    title={
                      badge.creationDate
                        ? `${badge.displayName} (${badge.creationDate})`
                        : badge.displayName
                    }
                    className="inline-flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-transform duration-150 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <img
                      src={badge.icon}
                      alt={badge.displayName}
                      loading="lazy"
                      decoding="async"
                      className="h-8 w-8 shrink-0 object-contain"
                    />
                    <div className="leading-tight">
                      <p
                        className="font-mono-tech text-[11px] font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {badge.displayName}
                      </p>
                      {badge.creationDate && (
                        <p
                          className="font-mono-tech text-[10px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {badge.creationDate}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
  );
}
