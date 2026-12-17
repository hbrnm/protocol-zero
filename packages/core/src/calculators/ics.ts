import type { IcsReminderItem, LocalizedText } from '../types/protocol';
import type { Locale } from '../types/storage';

const REMINDER_COPY: Record<
  IcsReminderItem['id'],
  { summary: LocalizedText; description: LocalizedText }
> = {
  morning_light: {
    summary: {
      ro: 'Protocol 0 — Lumină naturală dimineața (10–15 min)',
      en: 'Protocol 0 — Morning Sunlight (10–15 min)',
    },
    description: {
      ro: 'Ieși afară (nu prin geam) 10–15 min pentru ancorarea ritmului circadian și reglarea cortizolului.',
      en: 'Step outdoors (not behind glass) for 10–15 min to anchor your circadian clock.',
    },
  },
  post_meal_walk: {
    summary: {
      ro: 'Protocol 0 — Mișcare 10 min după masă',
      en: 'Protocol 0 — 10-Min Post-Meal Walk',
    },
    description: {
      ro: '10 minute de mers lejer după prânz pentru captarea glucozei independent de insulină.',
      en: '10 minutes of light walking after lunch to blunt the post-meal glucose spike.',
    },
  },
  nsdr: {
    summary: {
      ro: 'Protocol 0 — NSDR / Respirație lentă 4–6',
      en: 'Protocol 0 — NSDR / Slow 4–6 Breathing',
    },
    description: {
      ro: '10–15 minute de relaxare profundă sau respirație 4s inspir / 6s expir pentru activarea nervului vag.',
      en: '10–15 minutes of non-sleep deep rest or 4s inhale / 6s exhale breathing for vagal tone.',
    },
  },
  early_dinner: {
    summary: {
      ro: 'Protocol 0 — Închide bucătăria (3h înainte de somn)',
      en: 'Protocol 0 — Close Kitchen (3h before sleep)',
    },
    description: {
      ro: 'Oprește mesele cu 3 ore înainte de culcare pentru puls nocturn scăzut și somn profund.',
      en: 'Finish your last meal 3 hours before bed for lower resting HR and deeper sleep.',
    },
  },
  screens_off: {
    summary: {
      ro: 'Protocol 0 — Ecrane oprite & lumină caldă (-2h somn)',
      en: 'Protocol 0 — Screens Off & Warm Light (-2h sleep)',
    },
    description: {
      ro: 'Treci pe lumină caldă și redu ecranele cu 2 ore înainte de culcare pentru secreția naturală de melatonină.',
      en: 'Switch to warm dim light and reduce screens 2 hours before sleep to protect melatonin.',
    },
  },
};

export const DEFAULT_ICS_REMINDERS: readonly IcsReminderItem[] = [
  { id: 'morning_light', enabled: true, time: '07:30', durationMinutes: 15 },
  { id: 'post_meal_walk', enabled: true, time: '13:30', durationMinutes: 10 },
  { id: 'nsdr', enabled: true, time: '16:30', durationMinutes: 15 },
  { id: 'early_dinner', enabled: true, time: '19:00', durationMinutes: 15 },
  { id: 'screens_off', enabled: true, time: '21:00', durationMinutes: 15 },
];

function escapeIcsText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

function parseTimeParts(time: string): { hh: number; mm: number } {
  const [hStr, mStr] = time.split(':');
  const hh = Math.max(0, Math.min(23, Number(hStr) || 8));
  const mm = Math.max(0, Math.min(59, Number(mStr) || 0));
  return { hh, mm };
}

function formatLocalDateTime(dateStr: string, totalMinutesFromMidnight: number): string {
  const cleanDate = dateStr.replace(/-/g, '');
  const clamped = ((totalMinutesFromMidnight % 1440) + 1440) % 1440;
  const hh = String(Math.floor(clamped / 60)).padStart(2, '0');
  const mm = String(clamped % 60).padStart(2, '0');
  return `${cleanDate}T${hh}${mm}00`;
}

export function generateProtocolIcs(
  items: readonly IcsReminderItem[],
  locale: Locale,
  startDate: string,
): string {
  const enabledItems = items.filter((item) => item.enabled);
  const dtStamp = `${startDate.replace(/-/g, '')}T000000Z`;
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Protocol 0//Local-First Longevity PWA//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Protocol 0',
  ];

  for (const item of enabledItems) {
    const copy = REMINDER_COPY[item.id];
    const { hh, mm } = parseTimeParts(item.time);
    const startMin = hh * 60 + mm;
    const endMin = startMin + Math.max(5, item.durationMinutes);
    const dtStart = formatLocalDateTime(startDate, startMin);
    const dtEnd = formatLocalDateTime(startDate, endMin);
    const summary = escapeIcsText(copy.summary[locale]);
    const description = escapeIcsText(copy.description[locale]);

    lines.push(
      'BEGIN:VEVENT',
      `UID:protocol0-${item.id}@local.protocol0`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      'RRULE:FREQ=DAILY',
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${summary}`,
      'TRIGGER:PT0M',
      'END:VALARM',
      'END:VEVENT',
    );
  }

  lines.push('END:VCALENDAR', '');
  return lines.join('\r\n');
}
