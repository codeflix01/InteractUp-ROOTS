import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('Application ErrorBoundary caught:', error);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F6F1E7] px-6 text-[#191916]">
          <div className="max-w-lg border border-[#191916]/16 bg-[#FBF8F2] p-8 shadow-sm">
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#A34432]">
              InteractUp ROOTS · Recovery View
            </div>
            <h1 className="mt-2 text-2xl font-light text-[#191916]">
              Something interrupted this session.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#524C44]">
              Your workspace is safe. You can reload the page to restore normal navigation.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex h-10 items-center rounded-full bg-[#343D2B] px-5 text-xs font-semibold text-[#F6F1E7] hover:bg-[#596344]"
            >
              Reload InteractUp ROOTS
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
