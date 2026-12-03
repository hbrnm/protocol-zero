import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Unexpected local application error',
    };
  }

  override componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Intentionally zero external error telemetry (local-only privacy invariant)
  }

  override render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isEn = typeof document !== 'undefined' && document.documentElement.lang === 'en';

    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-6 text-[var(--fg)]">
        <div className="w-full max-w-md space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="flex items-center gap-2.5 text-[var(--alert)]">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <h1 className="text-base font-semibold">
              {isEn ? 'Local rendering error' : 'Eroare locală de afișare'}
            </h1>
          </div>
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            {isEn
              ? 'Your local IndexedDB data was not deleted. Reload the application to recover cleanly.'
              : 'Datele tale locale din IndexedDB nu au fost șterse. Reîncarcă aplicația pentru a reveni.'}
          </p>
          {this.state.message && (
            <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 text-[11px] text-[var(--muted)]">
              {this.state.message}
            </pre>
          )}
          <Button
            variant="primary"
            className="w-full"
            onClick={() => window.location.reload()}
          >
            <RotateCcw className="h-4 w-4" />
            <span>{isEn ? 'Reload Protocol 0' : 'Reîncarcă Protocol 0'}</span>
          </Button>
        </div>
      </div>
    );
  }
}
