import { describe, expect, it } from 'vitest';
import {
  DEPARTMENTS,
  ROSTER_ALL,
  ROSTER_TOTAL,
  formatTasks,
  searchRoster,
  sortAgents,
  tokenize,
} from './roster';

describe('roster data integrity', () => {
  it('exposes a non-empty roster with the advertised total', () => {
    expect(ROSTER_TOTAL).toBe(ROSTER_ALL.length);
    expect(ROSTER_TOTAL).toBeGreaterThan(800);
  });

  it('gives every agent the fields the UI renders', () => {
    for (const agent of ROSTER_ALL) {
      expect(agent.id, 'id').toBeTruthy();
      expect(agent.seat, `seat of ${agent.id}`).toMatch(/^\d+[A-F]?$/);
      expect(agent.role, `role of ${agent.id}`).toBeTruthy();
      expect(agent.shortDesc, `shortDesc of ${agent.id}`).toBeTruthy();
      expect(agent.departmentId, `departmentId of ${agent.id}`).toBeTruthy();
      expect(agent.capabilities.length, `capabilities of ${agent.id}`).toBeGreaterThan(0);
    }
  });

  it('keeps every department referenced by an agent', () => {
    const ids = new Set(DEPARTMENTS.map((d) => d.id));
    for (const agent of ROSTER_ALL) {
      expect(ids.has(agent.departmentId as string), agent.departmentId).toBe(true);
    }
  });
});

describe('tokenize', () => {
  it('lowercases, splits on whitespace and strips a trailing plural s', () => {
    expect(tokenize('  Kubernetes   DevOps ')).toEqual(['kubernete', 'devop']);
  });

  it('drops stop words and single characters', () => {
    expect(tokenize('build me a dashboard for the team')).toEqual(['dashboard', 'team']);
  });

  it('returns nothing for blank input', () => {
    expect(tokenize('   ')).toEqual([]);
  });
});

describe('searchRoster', () => {
  it('returns the full list for an empty query', () => {
    expect(searchRoster(ROSTER_ALL, '')).toHaveLength(ROSTER_ALL.length);
  });

  it('finds DevOps and Cloud agents for a two-word query', () => {
    const results = searchRoster(ROSTER_ALL, 'kubernetes devops');
    expect(results.length).toBeGreaterThan(0);
    expect(results.length).toBeLessThan(ROSTER_ALL.length);
    expect(results.filter((a) => a.departmentId === 'cloud').length).toBeGreaterThan(0);
  });

  it('is case-insensitive', () => {
    const lower = searchRoster(ROSTER_ALL, 'security').map((a) => a.id);
    const upper = searchRoster(ROSTER_ALL, 'SECURITY').map((a) => a.id);
    expect(upper).toEqual(lower);
  });

  it('returns an empty list for a term that matches nothing', () => {
    expect(searchRoster(ROSTER_ALL, 'zzzznotarealskill')).toEqual([]);
  });

  it('does not mutate the source list', () => {
    const before = ROSTER_ALL.map((a) => a.id);
    searchRoster(ROSTER_ALL, 'design');
    expect(ROSTER_ALL.map((a) => a.id)).toEqual(before);
  });
});

describe('sortAgents', () => {
  it('sorts by seat number then letter', () => {
    const seats = sortAgents(ROSTER_ALL, 'seat').map((a) => a.seat);
    expect(seats[0]).toMatch(/^0?1/);
  });

  it('sorts by rating descending', () => {
    const ratings = sortAgents(ROSTER_ALL, 'rating').map((a) => a.rating ?? 0);
    const sorted = [...ratings].sort((x, y) => y - x);
    expect(ratings).toEqual(sorted);
  });

  it('sorts by tasks descending', () => {
    const tasks = sortAgents(ROSTER_ALL, 'tasks').map((a) => a.tasks ?? 0);
    const sorted = [...tasks].sort((x, y) => y - x);
    expect(tasks).toEqual(sorted);
  });

  it('sorts roles A–Z', () => {
    const roles = sortAgents(ROSTER_ALL, 'az').map((a) => a.role.toLowerCase());
    const sorted = [...roles].sort((x, y) => x.localeCompare(y));
    expect(roles).toEqual(sorted);
  });

  it('returns a new array', () => {
    const sorted = sortAgents(ROSTER_ALL, 'rating');
    expect(sorted).not.toBe(ROSTER_ALL);
  });
});

describe('formatTasks', () => {
  it('formats the three ranges', () => {
    expect(formatTasks(undefined)).toBe('—');
    expect(formatTasks(0)).toBe('—');
    expect(formatTasks(928)).toBe('928');
    expect(formatTasks(2300)).toBe('2.3k');
    expect(formatTasks(57000)).toBe('57k');
  });
});
