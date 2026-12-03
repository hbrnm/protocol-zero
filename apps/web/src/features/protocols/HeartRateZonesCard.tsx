import { useEffect, useMemo, useState } from 'react';
import { Activity } from 'lucide-react';
import { calculateHeartRateZones, type Locale, type UserProfile } from '@protocol0/core';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useBloodPressureLogs } from '@/db/hooks';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { parseDecimalInput } from '@/lib/utils';

interface HeartRateZonesCardProps {
  locale: Locale;
  profile: UserProfile;
  onUpdateProfile: (patch: Partial<UserProfile>) => Promise<void>;
}

export function HeartRateZonesCard({
  locale,
  profile,
  onUpdateProfile,
}: HeartRateZonesCardProps) {
  const copy = WEB_UI_COPY[locale].protocols.hrZones;
  const { latestRestingHr } = useBloodPressureLogs();

  const [age, setAge] = useState(profile.age !== undefined ? String(profile.age) : '40');
  const [restingHr, setRestingHr] = useState('');
  const [userEditedRhr, setUserEditedRhr] = useState(false);

  useEffect(() => {
    const localAge = parseDecimalInput(age);
    if (profile.age === undefined) {
      if (age !== '40' && Number.isFinite(localAge)) {
        setAge('40');
      }
    } else if (localAge !== profile.age) {
      setAge(String(profile.age));
    }
  }, [profile.age]);

  useEffect(() => {
    if (!userEditedRhr && latestRestingHr !== null) {
      setRestingHr(String(latestRestingHr));
    }
  }, [latestRestingHr, userEditedRhr]);

  const zones = useMemo(() => {
    const parsedAge = parseDecimalInput(age);
    const parsedRhr = restingHr.trim() ? parseDecimalInput(restingHr) : undefined;
    return calculateHeartRateZones(parsedAge, parsedRhr);
  }, [age, restingHr]);

  return (
    <Card className="space-y-3.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5">
            <Activity className="h-4 w-4 text-[var(--fg)]" />
            <h2 className="text-sm font-semibold">{copy.title}</h2>
          </div>
          <p className="text-xs leading-relaxed text-[var(--muted)]">{copy.subtitle}</p>
        </div>
        {zones && (
          <Badge tone="neutral">
            {zones.method === 'karvonen' ? copy.methodKarvonen : copy.methodTanaka}
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">{copy.ageLabel}</span>
          <Input
            type="number"
            inputMode="numeric"
            min="16"
            max="100"
            value={age}
            onChange={(e) => {
              const raw = e.target.value;
              setAge(raw);
              const n = Number(raw);
              if (Number.isInteger(n) && n >= 16 && n <= 100) {
                void onUpdateProfile({ age: n });
              }
            }}
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-[var(--muted)]">{copy.rhrLabel}</span>
          <Input
            type="number"
            inputMode="numeric"
            min="35"
            max="110"
            placeholder={copy.rhrPlaceholder}
            value={restingHr}
            onChange={(e) => {
              setUserEditedRhr(true);
              setRestingHr(e.target.value);
            }}
          />
        </label>
      </div>

      {!userEditedRhr && latestRestingHr !== null && (
        <p className="text-[11px] text-[var(--optimal)] tabular-nums">
          {copy.rhrAutofillNote} {latestRestingHr} BPM
        </p>
      )}

      {zones && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
            <div className="text-[11px] text-[var(--muted)]">{copy.hrMaxLabel}</div>
            <div className="mt-0.5 text-lg font-semibold tabular-nums">{zones.hrMax} BPM</div>
          </div>

          <div className="rounded-lg border border-[var(--optimal)]/30 bg-[var(--optimal-bg)]/60 p-3">
            <div className="text-[11px] font-medium text-[var(--optimal)]">{copy.zone2Label}</div>
            <div className="mt-0.5 text-lg font-semibold tabular-nums text-[var(--fg)]">
              {zones.zone2.min}–{zones.zone2.max} BPM
            </div>
            <div className="mt-0.5 text-[10px] text-[var(--muted)]">{copy.zone2Hint}</div>
          </div>

          <div className="rounded-lg border border-[var(--alert)]/30 bg-[var(--alert-bg)]/60 p-3">
            <div className="text-[11px] font-medium text-[var(--alert)]">{copy.norwegianLabel}</div>
            <div className="mt-0.5 text-lg font-semibold tabular-nums text-[var(--fg)]">
              {zones.norwegian4x4.min}–{zones.norwegian4x4.max} BPM
            </div>
            <div className="mt-0.5 text-[10px] text-[var(--muted)]">{copy.norwegianHint}</div>
          </div>
        </div>
      )}
    </Card>
  );
}
