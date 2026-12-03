import type { ReactNode } from 'react';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  ClipboardCheck,
  Pill,
  RefreshCw,
  Settings,
  Timer,
  WifiOff,
} from 'lucide-react';
import { getDictionary, type Locale } from '@protocol0/core';
import { formatMmSs, type TimerKind } from '@/features/protocols/TimerContext';
import { WEB_UI_COPY } from '@/lib/uiCopy';
import { cn } from '@/lib/utils';

export type AppTab = 'plan' | 'labs' | 'supplements' | 'protocols';

interface AppShellProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  locale: Locale;
  isOnline: boolean;
  storageError?: boolean;
  runningTimer?: { kind: TimerKind; remainingSec: number } | null;
  onJumpToRunningTimer?: () => void;
  swUpdateReady: boolean;
  onReloadUpdate: () => void;
  onToggleLocale: () => void;
  onOpenSettings: () => void;
  children: ReactNode;
}

export function AppShell({
  activeTab,
  onTabChange,
  locale,
  isOnline,
  storageError,
  runningTimer,
  onJumpToRunningTimer,
  swUpdateReady,
  onReloadUpdate,
  onToggleLocale,
  onOpenSettings,
  children,
}: AppShellProps) {
  const dict = getDictionary(locale);
  const shellCopy = WEB_UI_COPY[locale].shell;
  const timersCopy = WEB_UI_COPY[locale].protocols.timers;

  const timerLabel = (kind: TimerKind): string => {
    if (kind === 'norwegian') return timersCopy.norwegianShort;
    if (kind === 'breathing') return timersCopy.breathingShort;
    if (kind === 'cold') return timersCopy.coldShort;
    return timersCopy.saunaShort;
  };

  const tabs: Array<{ id: AppTab; label: string; icon: typeof ClipboardCheck }> = [
    { id: 'plan', label: dict.nav.plan, icon: ClipboardCheck },
    { id: 'labs', label: dict.nav.labs, icon: Activity },
    { id: 'supplements', label: dict.nav.supplements, icon: Pill },
    { id: 'protocols', label: dict.nav.protocols, icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* Top Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-2xl items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[var(--accent)] text-xs font-bold text-[var(--accent-fg)] tabular-nums"
            >
              0
            </span>
            <span className="text-sm font-semibold tracking-tight">{dict.app.name}</span>
            {!isOnline && (
              <span
                title={shellCopy.offlineTitle}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--muted)]"
              >
                <WifiOff className="h-3 w-3" />
                <span>{shellCopy.offlineBadge}</span>
              </span>
            )}
          </div>

          {/* Desktop Inline Tabs */}
          <nav aria-label={shellCopy.mainNavAria} className="hidden items-center gap-1 md:flex">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={cn(
                    'flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer',
                    isActive
                      ? 'bg-[var(--surface-subtle)] text-[var(--fg)]'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]',
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onToggleLocale}
              aria-label={shellCopy.switchLanguageAria}
              className="flex h-9 min-w-[40px] items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 text-xs font-semibold uppercase tracking-wider text-[var(--fg)] hover:bg-[var(--surface-subtle)] cursor-pointer"
            >
              {locale}
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label={dict.nav.settings}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--fg)] cursor-pointer"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Non-intrusive PWA Update Banner */}
      {swUpdateReady && (
        <div className="no-print border-b border-[var(--optimal)]/30 bg-[var(--optimal-bg)]">
          <div className="mx-auto flex max-w-2xl items-center justify-between gap-2 px-4 py-2 text-xs text-[var(--optimal)]">
            <span>{shellCopy.updateAvailable}</span>
            <button
              type="button"
              onClick={onReloadUpdate}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--optimal)]/40 bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--fg)] cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" />
              <span>{shellCopy.updateReload}</span>
            </button>
          </div>
        </div>
      )}

      {/* Storage Blocked Banner (e.g. Private Browsing) */}
      {storageError && (
        <div className="no-print border-b border-[var(--standard)]/30 bg-[var(--standard-bg)]">
          <div className="mx-auto flex max-w-2xl items-center gap-2 px-4 py-2 text-xs text-[var(--standard)]">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span>{shellCopy.storageUnavailable}</span>
          </div>
        </div>
      )}

      {/* Discrete Running Timer Bar when navigating away from Timers */}
      {runningTimer && onJumpToRunningTimer && (
        <div className="no-print border-b border-[var(--border)] bg-[var(--surface-subtle)]">
          <button
            type="button"
            onClick={onJumpToRunningTimer}
            className="mx-auto flex w-full max-w-2xl items-center justify-between gap-2 px-4 py-1.5 text-left text-xs text-[var(--fg)] hover:bg-[var(--border)]/30 cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Timer className="h-3.5 w-3.5 text-[var(--optimal)]" />
              <span>
                {shellCopy.runningTimerLabel}: {timerLabel(runningTimer.kind)}
              </span>
            </span>
            <span className="font-semibold tabular-nums">
              {formatMmSs(runningTimer.remainingSec)}
            </span>
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-2xl px-4 pt-5 pb-28 md:pb-12">{children}</main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label={shellCopy.mobileNavAria}
        className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--surface)] pb-safe md:hidden"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  'flex min-h-[54px] flex-col items-center justify-center gap-1 px-1 pt-1.5 pb-1 text-[11px] font-medium transition-colors cursor-pointer',
                  isActive ? 'text-[var(--fg)]' : 'text-[var(--muted)]',
                )}
              >
                <Icon className={cn('h-5 w-5', isActive ? 'stroke-[2.25]' : 'stroke-[1.75]')} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
