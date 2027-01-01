import React, { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFBF9] text-[#18221D] flex items-center justify-center p-6">
          <div className="max-w-md w-full border border-[#E2E6E0] bg-white rounded-xl p-8">
            <h1 className="font-display text-2xl font-semibold mb-2">
              Something went wrong
            </h1>
            <p className="text-sm text-[#48544E] mb-6 leading-relaxed">
              We hit an unexpected problem loading your meal plan workspace. Reloading the page usually resolves it.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium bg-[#14533C] text-white rounded-lg hover:bg-[#0E3D2C] transition-colors cursor-pointer"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
