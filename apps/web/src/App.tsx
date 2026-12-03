import { lazy, Suspense, useEffect, useState } from 'react';
import type { LeverTargetSubTab, LeverTargetTab, ThemeMode, UserProfile } from '@protocol0/core';
import { AppShell, type AppTab } from '@/components/layout/AppShell';
import { DisclaimerModal } from '@/components/layout/DisclaimerModal';
import { usePreferences } from '@/db/hooks';
import { PlanTab } from '@/features/plan/PlanTab';
import type { ProtocolSubTab } from '@/features/protocols/ProtocolsTab';
import { TimerProvider, useProtocolTimers, type TimerKind } from '@/features/protocols/TimerContext';
import { useOnlineStatus } from '@/lib/useOnlineStatus';
import { usePwaInstall } from '@/lib/usePwaInstall';

const LabsTab = lazy(() =>
  import('@/features/labs/LabsTab').then((m) => ({ default: m.LabsTab })),
);
const SupplementsTab = lazy(() =>
  import('@/features/supplements/SupplementsTab').then((m) => ({ default: m.SupplementsTab })),
);
const ProtocolsTab = lazy(() =>
  import('@/features/protocols/ProtocolsTab').then((m) => ({ default: m.ProtocolsTab })),
);
const SettingsModal = lazy(() =>
  import('@/features/settings/SettingsModal').then((m) => ({ default: m.SettingsModal })),
);

const VALID_TABS: readonly AppTab[] = ['plan', 'labs', 'supplements', 'protocols'];

function readTabFromHash(): AppTab {
  if (typeof window === 'undefined') return 'plan';
  const raw = window.location.hash.replace(/^#/, '') as AppTab;
  return VALID_TABS.includes(raw) ? raw : 'plan';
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

function AppContent() {
  const { preferences, isLoading, storageError, updatePreferences } = usePreferences();
  const isOnline = useOnlineStatus();
  const { isStandalone, canPromptInstall, promptInstall, swUpdateReady, reloadForUpdate } =
    usePwaInstall();
  const { activeRunningTimer, setActiveTimer } = useProtocolTimers();

  const [activeTab, setActiveTab] = useState<AppTab>(readTabFromHash);
  const [protocolSubTab, setProtocolSubTab] = useState<ProtocolSubTab>('overview');
  const [protocolTimer, setProtocolTimer] = useState<TimerKind>('breathing');
  const [supplementsSubTab, setSupplementsSubTab] = useState<'catalog' | 'calculators' | 'timing'>('catalog');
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
    if (tab === 'protocols' && subTab) {
      if (
        subTab === 'overview' ||
        subTab === 'nutrition' ||
        subTab === 'fmd' ||
        subTab === 'routine' ||
        subTab === 'timers'
      ) {
        setProtocolSubTab(subTab);
      }
    }
    if (tab === 'supplements' && subTab) {
      if (subTab === 'catalog' || subTab === 'calculators' || subTab === 'timing') {
        setSupplementsSubTab(subTab);
      }
    }
    handleTabChange(tab);
  };

  const userProfile: UserProfile = preferences.profile ?? {};
  const isViewingTimers = activeTab === 'protocols' && protocolSubTab === 'timers';

  return (
    <>
      <AppShell
        activeTab={activeTab}
        onTabChange={handleTabChange}
        locale={preferences.locale}
        isOnline={isOnline}
        storageError={storageError}
        runningTimer={!isViewingTimers ? activeRunningTimer : null}
        onJumpToRunningTimer={() => {
          if (activeRunningTimer) {
            setProtocolTimer(activeRunningTimer.kind);
            setActiveTimer(activeRunningTimer.kind);
          }
          setProtocolSubTab('timers');
          handleTabChange('protocols');
        }}
        swUpdateReady={swUpdateReady}
        onReloadUpdate={reloadForUpdate}
        onToggleLocale={toggleLocale}
        onOpenSettings={() => setSettingsOpen(true)}
      >
        <Suspense
          fallback={
            <div className="space-y-3 py-4" aria-hidden="true">
              <div className="h-6 w-40 rounded-lg bg-[var(--surface-subtle)]" />
              <div className="h-32 rounded-xl border border-[var(--border)] bg-[var(--surface)]" />
            </div>
          }
        >
          {activeTab === 'plan' && (
            <PlanTab
              locale={preferences.locale}
              activeLevel={preferences.activeLevel}
              busyWeekMode={preferences.busyWeekMode}
              onSelectLevel={(lvl) => void updatePreferences({ activeLevel: lvl })}
              onNavigateLabs={() => handleTabChange('labs')}
              onNavigateTimer={(timer) => {
                setProtocolTimer(timer);
                setActiveTimer(timer);
                setProtocolSubTab('timers');
                handleTabChange('protocols');
              }}
              onNavigateFmd={() => {
                setProtocolSubTab('fmd');
                handleTabChange('protocols');
              }}
              onNavigateRoutine={() => {
                setProtocolSubTab('routine');
                handleTabChange('protocols');
              }}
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

          {activeTab === 'supplements' && (
            <SupplementsTab
              locale={preferences.locale}
              initialSubTab={supplementsSubTab}
            />
          )}

          {activeTab === 'protocols' && (
            <ProtocolsTab
              locale={preferences.locale}
              busyWeekMode={preferences.busyWeekMode}
              profile={userProfile}
              onUpdateProfile={handleUpdateProfile}
              onToggleBusyWeek={(enabled) => void updatePreferences({ busyWeekMode: enabled })}
              initialSubTab={protocolSubTab}
              initialTimer={protocolTimer}
            />
          )}
        </Suspense>
      </AppShell>

      <DisclaimerModal
        open={!isLoading && preferences.disclaimerAcceptedAt === null}
        locale={preferences.locale}
        onToggleLocale={toggleLocale}
        onAccept={() =>
          void updatePreferences({ disclaimerAcceptedAt: new Date().toISOString() })
        }
      />

      {settingsOpen && (
        <Suspense fallback={null}>
          <SettingsModal
            open={settingsOpen}
            onClose={() => setSettingsOpen(false)}
            preferences={preferences}
            onUpdatePreferences={updatePreferences}
            isStandalone={isStandalone}
            canPromptInstall={canPromptInstall}
            onPromptInstall={promptInstall}
          />
        </Suspense>
      )}
    </>
  );
}

export function App() {
  return (
    <TimerProvider>
      <AppContent />
    </TimerProvider>
  );
}
