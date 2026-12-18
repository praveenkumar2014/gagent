import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/** Keeps a render error from blanking the page: shows a branded fallback instead. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled render error:', error, info.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <div className="flex min-h-[100dvh] w-full items-center justify-center bg-background p-6 text-foreground">
        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
            GUIDESOFT
          </p>
          <h1 className="mb-3 text-2xl font-bold tracking-tight">Something went wrong</h1>
          <p className="mb-6 text-sm leading-relaxed text-muted">
            The page could not be displayed. Reload to try again, or reach the team at{' '}
            <a
              href="https://guideitsol.com"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-foreground underline decoration-brand-orange underline-offset-2"
            >
              guideitsol.com
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="cursor-pointer rounded-xl bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Reload page
          </button>
        </div>
      </div>
    );
  }
}
