export type DayStatus = 'complete' | 'incomplete' | 'current' | 'future';

export interface Challenge {
  totalDays: number;
  type: string;
  groupName: string;
  days: DayStatus[];
  missableDays: number;
}

function validateChallenge(challenge: Challenge): Challenge {
  if (!challenge.groupName || challenge.groupName.trim().length === 0) {
    throw new Error('Challenge group must have a name');
  }
  if (challenge.missableDays < 0) {
    throw new Error('Missable days must be greater than or equal to 0');
  }
  if (challenge.days.length !== challenge.totalDays) {
    throw new Error('Days array length must match totalDays');
  }
  return challenge;
}

export const CHALLENGES: Challenge[] = [
  validateChallenge({
    totalDays: 7,
    type: 'impromptu',
    groupName: 'Morning Speakers',
    days: ['complete', 'complete', 'complete', 'incomplete', 'complete', 'current', 'future'],
    missableDays: 1,
  }),
  validateChallenge({
    totalDays: 14,
    type: 'persuasive',
    groupName: 'Debate Club',
    days: [
      'complete', 'complete', 'complete', 'complete', 'complete', 'incomplete', 'complete',
      'complete', 'complete', 'current', 'future', 'future', 'future', 'future',
    ],
    missableDays: 2,
  }),
  validateChallenge({
    totalDays: 5,
    type: 'storytelling',
    groupName: 'Story Circle',
    days: ['complete', 'complete', 'complete', 'future', 'future'],
    missableDays: 1,
  }),
];

/** Returns true if today's challenge is already finished (no 'current' day remains). */
export function isTodayDone(challenge: Challenge): boolean {
  return !challenge.days.includes('current');
}

/** Returns the 1-indexed current day number. If today is done, returns the last non-future day. */
export function getCurrentDay(challenge: Challenge): number {
  const idx = challenge.days.indexOf('current');
  if (idx !== -1) return idx + 1;
  const lastDone = challenge.days.reduce(
    (last, d, i) => (d !== 'future' ? i : last),
    0
  );
  return lastDone + 1;
}

/** Counts consecutive 'complete' days ending at (or just before) the current day. */
export function getStreak(challenge: Challenge): number {
  const currentIdx = challenge.days.indexOf('current');
  // If there's a 'current' day, count backwards from just before it.
  // If today is done (no 'current'), count backwards from the last non-future day.
  let end: number;
  if (currentIdx !== -1) {
    end = currentIdx - 1;
  } else {
    end = challenge.days.reduce(
      (last, d, i) => (d !== 'future' ? i : last),
      -1
    );
  }
  let streak = 0;
  for (let i = end; i >= 0; i--) {
    if (challenge.days[i] === 'complete') {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

/** Counts how many more days can be missed before being kicked. */
export function getMissedRemaining(challenge: Challenge): number {
  const missed = challenge.days.filter((d) => d === 'incomplete').length;
  return Math.max(0, challenge.missableDays - missed);
}

/**
 * Weekly activity computed from all challenges.
 * A day is "done" if at least one challenge was completed that day.
 * Each challenge's current day maps to today (Saturday), then we walk backwards.
 */
function computeWeeklyDays() {
  const LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const TODAY_INDEX = 5; // Saturday (0-based, Mon=0)

  return LABELS.map((label, weekdayIndex) => {
    const daysAgo = TODAY_INDEX - weekdayIndex;

    // Future days (Sunday)
    if (daysAgo < 0) return { label, done: false };

    // Check if any challenge has 'complete' at this day offset
    const done = CHALLENGES.some((challenge) => {
      const todayIdx = getCurrentDay(challenge) - 1; // 0-based index of today
      const dayIdx = todayIdx - daysAgo;
      if (dayIdx < 0 || dayIdx >= challenge.days.length) return false;
      return challenge.days[dayIdx] === 'complete';
    });

    return { label, done };
  });
}

export const WEEKLY_DAYS = computeWeeklyDays();

/**
 * Consecutive days where at least one challenge was completed,
 * counting back from today across all available challenge history (not limited to one week).
 */
export function getDayStreak(): number {
  const maxLookback = Math.max(...CHALLENGES.map((c) => getCurrentDay(c)));
  let streak = 0;

  for (let daysAgo = 0; daysAgo < maxLookback; daysAgo++) {
    const anyComplete = CHALLENGES.some((challenge) => {
      const todayIdx = getCurrentDay(challenge) - 1;
      const dayIdx = todayIdx - daysAgo;
      if (dayIdx < 0 || dayIdx >= challenge.days.length) return false;
      return challenge.days[dayIdx] === 'complete';
    });

    if (anyComplete) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

/** Days active this week (from WEEKLY_DAYS). */
export function getWeeklyProgress(): { done: number; total: number } {
  const done = WEEKLY_DAYS.filter((d) => d.done).length;
  return { done, total: WEEKLY_DAYS.length };
}

/** Total number of challenge days completed across all challenges for this user. */
export function getTotalChallengesCompleted(): number {
  return CHALLENGES.reduce(
    (total, c) => total + c.days.filter((d) => d === 'complete').length,
    0
  ) + PAST_CHALLENGES.reduce(
    (total, c) => total + c.days.filter((d) => d === 'complete').length,
    0
  );
}

/** Total days where at least one challenge (current or past) was completed. */
export function getTotalDaysActive(): number {
  const allChallenges = [...CHALLENGES, ...PAST_CHALLENGES];
  const maxLookback = Math.max(...allChallenges.map((c) => getCurrentDay(c)));
  let count = 0;

  for (let daysAgo = 0; daysAgo < maxLookback; daysAgo++) {
    const anyComplete = allChallenges.some((challenge) => {
      const todayIdx = getCurrentDay(challenge) - 1;
      const dayIdx = todayIdx - daysAgo;
      if (dayIdx < 0 || dayIdx >= challenge.days.length) return false;
      return challenge.days[dayIdx] === 'complete';
    });
    if (anyComplete) count++;
  }

  return count;
}

/** Past (fully completed or ended) challenges. */
export const PAST_CHALLENGES: Challenge[] = [
  {
    totalDays: 5,
    type: 'impromptu',
    groupName: 'Sunrise Speakers',
    days: ['complete', 'complete', 'complete', 'complete', 'complete'],
    missableDays: 1,
  },
  {
    totalDays: 7,
    type: 'debate',
    groupName: 'Quick Thinkers',
    days: ['complete', 'complete', 'incomplete', 'complete', 'complete', 'complete', 'incomplete'],
    missableDays: 2,
  },
];

export interface LeaderboardEntry {
  name: string;
  initials: string;
  challengesCompleted: number;
  isCurrentUser: boolean;
}

export const LEADERBOARD: LeaderboardEntry[] = [
  { name: 'Sarah M.', initials: 'SM', challengesCompleted: 52, isCurrentUser: false },
  { name: 'James K.', initials: 'JK', challengesCompleted: 41, isCurrentUser: false },
  { name: 'Priya R.', initials: 'PR', challengesCompleted: 33, isCurrentUser: false },
  { name: 'Marco T.', initials: 'MT', challengesCompleted: 28, isCurrentUser: false },
  { name: 'Lena W.', initials: 'LW', challengesCompleted: 24, isCurrentUser: false },
  { name: 'David C.', initials: 'DC', challengesCompleted: 19, isCurrentUser: false },
  { name: 'Alex', initials: 'A', challengesCompleted: getTotalChallengesCompleted(), isCurrentUser: true },
].sort((a, b) => b.challengesCompleted - a.challengesCompleted);

/** Global rank of current user as a top percentage. */
export function getGlobalRank(): string {
  const userIndex = LEADERBOARD.findIndex((u) => u.isCurrentUser);
  if (userIndex === -1) return 'N/A';
  const percentile = Math.round(((userIndex + 1) / LEADERBOARD.length) * 100);
  return `Top ${percentile}%`;
}

/** Number of times the current user has been in the top 5 of the leaderboard. */
export function getTimesInTop5(): number {
  const userIndex = LEADERBOARD.findIndex((u) => u.isCurrentUser);
  if (userIndex === -1 || userIndex >= 5) return 0;
  // User is currently in top 5, count this as 1; otherwise 0
  // For historical tracking this would come from a backend — using initial value for now
  return TIMES_IN_TOP_5_HISTORY + (userIndex < 5 ? 1 : 0);
}

/** Historical count of times in top 5 (prior to current standing). */
const TIMES_IN_TOP_5_HISTORY = 0;
