import { useEffect, useState } from 'react';
import type { LeverTargetSubTab, LeverTargetTab, ThemeMode, UserProfile } from '@protocol0/core';
import { AppShell, type AppTab } from '@/components/layout/AppShell';
import { DisclaimerModal } from '@/components/layout/DisclaimerModal';
import { usePreferences } from '@/db/hooks';
import { FmdTab } from '@/features/fmd/FmdTab';
import { LabsTab } from '@/features/labs/LabsTab';
import { MealsTab, type MealsSubTab } from '@/features/meals/MealsTab';
import { SettingsModal } from '@/features/settings/SettingsModal';
import type { SupplementsSubTab } from '@/features/supplements/SupplementsTab';
import { TodayTab } from '@/features/today/TodayTab';
import type { TimerKind } from '@/features/training/ProtocolTimers';
import { TrainingTab, type TrainingSubTab } from '@/features/training/TrainingTab';
import { useOnlineStatus } from '@/lib/useOnlineStatus';
import { usePwaInstall } from '@/lib/usePwaInstall';

const VALID_TABS: readonly AppTab[] = ['today', 'meals', 'fmd', 'training', 'labs'];

function readTabFromHash(): AppTab {
  if (typeof window === 'undefined') return 'today';
  const raw = window.location.hash.replace(/^#/, '') as AppTab;
  return VALID_TABS.includes(raw) ? raw : 'today';
}

function applyTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem('p0_theme', theme);
  } catch {
    // Ignore restricted private browsing storage errors
  }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = theme === 'dark' || (theme === 'system' && prefersDark);
  document.documentElement.classList.toggle('dark', isDark);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', isDark ? '#09090B' : '#FAF9F6');
  }
}

export function App() {
  const { preferences, isLoading, updatePreferences } = usePreferences();
  const isOnline = useOnlineStatus();
  const { isStandalone, canPromptInstall, promptInstall, swUpdateReady, reloadForUpdate } =
    usePwaInstall();

  const [activeTab, setActiveTab] = useState<AppTab>(readTabFromHash);
  const [mealsSubTab, setMealsSubTab] = useState<MealsSubTab>('menu');
  const [supplementsSubTab, setSupplementsSubTab] = useState<SupplementsSubTab>('catalog');
  const [trainingSubTab, setTrainingSubTab] = useState<TrainingSubTab>('plan');
  const [trainingTimer, setTrainingTimer] = useState<TimerKind>('breathing');
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setActiveTab(readTabFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    applyTheme(preferences.theme);
    document.documentElement.lang = preferences.locale;

    if (preferences.theme !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = () => applyTheme('system');
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, [preferences.theme, preferences.locale]);

  const toggleLocale = () => {
    void updatePreferences({ locale: preferences.locale === 'ro' ? 'en' : 'ro' });
  };

  const handleUpdateProfile = async (patch: Partial<UserProfile>) => {
    const nextProfile: UserProfile = {
      ...(preferences.profile ?? {}),
      ...patch,
    };
    await updatePreferences({ profile: nextProfile });
  };

  const handleTabChange = (tab: AppTab) => {
    setActiveTab(tab);
    if (window.location.hash !== `#${tab}`) {
      window.history.replaceState(null, '', `#${tab}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateLever = (tab: LeverTargetTab, subTab?: LeverTargetSubTab) => {
    if (tab === 'meals' && subTab) {
      if (subTab === 'menu') {
        setMealsSubTab('menu');
      } else if (subTab === 'supplements') {
        setMealsSubTab('supplements');
        setSupplementsSubTab('catalog');
      } else if (subTab === 'catalog' || subTab === 'calculators' || subTab === 'timing') {
        setMealsSubTab('supplements');
        setSupplementsSubTab(subTab);
      }
    }
    if (tab === 'training' && subTab) {
      if (subTab === 'plan' || subTab === 'logger' || subTab === 'timers') {
        setTrainingSubTab(subTab);
      }
    }
    handleTabChange(tab);
  };

  const userProfile: UserProfile = preferences.profile ?? {};

  return (
    <>
      <AppShell
        activeTab={activeTab}
        onTabChange={handleTabChange}
        locale={preferences.locale}
        isOnline={isOnline}
        swUpdateReady={swUpdateReady}
        onReloadUpdate={reloadForUpdate}
        onToggleLocale={toggleLocale}
        onOpenSettings={() => setSettingsOpen(true)}
      >
        {activeTab === 'today' && (
          <TodayTab
            locale={preferences.locale}
            activeLevel={preferences.activeLevel}
            busyWeekMode={preferences.busyWeekMode}
            onSelectLevel={(lvl) => void updatePreferences({ activeLevel: lvl })}
            onNavigateLabs={() => handleTabChange('labs')}
            onNavigateMealsWalk={() => {
              setMealsSubTab('menu');
              handleTabChange('meals');
            }}
            onNavigateTimer={(timer) => {
              setTrainingTimer(timer);
              setTrainingSubTab('timers');
              handleTabChange('training');
            }}
            onNavigateFmd={() => handleTabChange('fmd')}
            onNavigateTraining={() => {
              setTrainingSubTab('logger');
              handleTabChange('training');
            }}
          />
        )}

        {activeTab === 'meals' && (
          <MealsTab
            locale={preferences.locale}
            initialSubTab={mealsSubTab}
            initialSupplementsSubTab={supplementsSubTab}
          />
        )}

        {activeTab === 'fmd' && <FmdTab locale={preferences.locale} />}

        {activeTab === 'training' && (
          <TrainingTab
            locale={preferences.locale}
            busyWeekMode={preferences.busyWeekMode}
            profile={userProfile}
            onUpdateProfile={handleUpdateProfile}
            onToggleBusyWeek={(enabled) => void updatePreferences({ busyWeekMode: enabled })}
            initialSubTab={trainingSubTab}
            initialTimer={trainingTimer}
          />
        )}

        {activeTab === 'labs' && (
          <LabsTab
            locale={preferences.locale}
            unitSystem={preferences.unitSystem}
            profile={userProfile}
            onUpdateProfile={handleUpdateProfile}
            onNavigateLever={handleNavigateLever}
          />
        )}
      </AppShell>

      <DisclaimerModal
        open={!isLoading && preferences.disclaimerAcceptedAt === null}
        locale={preferences.locale}
        onToggleLocale={toggleLocale}
        onAccept={() =>
          void updatePreferences({ disclaimerAcceptedAt: new Date().toISOString() })
        }
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        preferences={preferences}
        onUpdatePreferences={updatePreferences}
        isStandalone={isStandalone}
        canPromptInstall={canPromptInstall}
        onPromptInstall={promptInstall}
      />
    </>
  );
}
