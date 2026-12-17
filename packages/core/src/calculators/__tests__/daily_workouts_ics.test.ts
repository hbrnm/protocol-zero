import { describe, expect, it } from 'vitest';
import {
  calculateDailyConsistency,
  calculateSessionTonnage,
  summarizeWeeklyWorkouts,
} from '../daily';
import { DEFAULT_ICS_REMINDERS, generateProtocolIcs } from '../ics';

describe('daily consistency, workout tonnage, and offline .ics reminders', () => {
  it('calculates calm consecutive days, 7-day active count, sleep average, and social total', () => {
    const summary = calculateDailyConsistency(
      [
        {
          date: '2026-12-04',
          morningLight: true,
          screensOff: true,
          postMealWalk: true,
          nsdr: false,
          sleepHours: 7.5,
          sleepQuality: 4,
          socialInteractions: 3,
          updatedAt: '2026-12-04T08:00:00Z',
        },
        {
          date: '2026-12-03',
          morningLight: true,
          screensOff: false,
          postMealWalk: true,
          nsdr: true,
          sleepHours: 8.0,
          sleepQuality: 5,
          socialInteractions: 2,
          updatedAt: '2026-12-03T21:00:00Z',
        },
        {
          date: '2026-12-02',
          morningLight: true,
          screensOff: true,
          postMealWalk: false,
          nsdr: false,
          sleepHours: 7.0,
          socialInteractions: 1,
          updatedAt: '2026-12-02T21:00:00Z',
        },
      ],
      '2026-12-04',
    );

    expect(summary.completedHabitsToday).toBe(3);
    expect(summary.consecutiveDays).toBe(3);
    expect(summary.activeLast7Days).toBe(3);
    expect(summary.avgSleepLast7Days).toBe(7.5);
    expect(summary.totalSocialLast7Days).toBe(6);
  });

  it('computes session tonnage and weekly Zone 2 totals accurately', () => {
    const tonnage = calculateSessionTonnage([
      { id: '1', name: 'Bench', sets: 3, reps: 10, weightKg: 50 },
      { id: '2', name: 'Row', sets: 4, reps: 8, weightKg: 40 },
    ]);
    expect(tonnage).toBe(2780);

    const weekSummary = summarizeWeeklyWorkouts(
      [
        {
          id: 's1',
          date: '2026-12-01',
          isoWeek: '2026-W49',
          templateId: 'upper_strength',
          title: 'Upper',
          exercises: [{ id: '1', name: 'Bench', sets: 3, reps: 10, weightKg: 50 }],
          zone2Minutes: 20,
          createdAt: '2026-12-01T10:00:00Z',
        },
        {
          id: 's2',
          date: '2026-12-03',
          isoWeek: '2026-W49',
          templateId: 'cardio_zone2',
          title: 'Zone 2',
          exercises: [],
          zone2Minutes: 45,
          createdAt: '2026-12-03T10:00:00Z',
        },
        {
          id: 'old',
          date: '2026-11-20',
          isoWeek: '2026-W47',
          templateId: 'lower_strength',
          title: 'Old',
          exercises: [{ id: '1', name: 'Squat', sets: 3, reps: 10, weightKg: 100 }],
          zone2Minutes: 30,
          createdAt: '2026-11-20T10:00:00Z',
        },
      ],
      '2026-W49',
    );

    expect(weekSummary).toEqual({
      isoWeek: '2026-W49',
      sessionsCount: 2,
      totalTonnageKg: 1500,
      totalZone2Minutes: 65,
    });
  });

  it('generates valid RFC 5545 .ics calendar reminders with daily RRULE and VALARM', () => {
    const ics = generateProtocolIcs(DEFAULT_ICS_REMINDERS, 'ro', '2026-12-04');
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('END:VCALENDAR');
    expect(ics).toContain('RRULE:FREQ=DAILY');
    expect(ics).toContain('BEGIN:VALARM');
    expect(ics).toContain('DTSTART:20261204T073000');
  });
});
