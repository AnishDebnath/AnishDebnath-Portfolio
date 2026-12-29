import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  private handleReload = (): void => {
    window.location.href = '/';
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#f5f5f5] text-[#0d130d] px-6">
          <div className="max-w-md w-full bg-white border border-neutral-200 rounded-3xl p-8 text-center shadow-sm">
            <p className="font-mono-tag text-xs uppercase tracking-widest text-[#f2512d] mb-3">
              Unexpected error
            </p>
            <h1 className="font-display text-3xl tracking-tight mb-3">
              Something went wrong
            </h1>
            <p className="text-sm text-neutral-600 mb-6">
              The page hit an unexpected issue. Reload to continue.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="px-6 py-3 rounded-xl bg-[#0d130d] text-white text-sm font-semibold hover:bg-[#f2512d] transition-colors cursor-pointer"
            >
              Return home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
