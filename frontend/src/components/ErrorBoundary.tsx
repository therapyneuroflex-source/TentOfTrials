import React from 'react';
import './ErrorBoundary.css';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTitle?: string;
  fallbackMessage?: string;
  compact?: boolean;
}

interface ErrorBoundaryState {
  error: Error | null;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    error: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('[ErrorBoundary] Render failure isolated:', error, errorInfo);
  }

  render() {
    if (this.state.error) {
      const {
        fallbackTitle = 'Section unavailable',
        fallbackMessage = 'This part of the interface could not be rendered. The rest of the application is still available.',
        compact = false,
      } = this.props;

      return (
        <section
          className={`error-boundary-fallback ${compact ? 'compact' : ''}`}
          role="alert"
          aria-live="polite"
        >
          {compact ? <h3>{fallbackTitle}</h3> : <h2>{fallbackTitle}</h2>}
          <p>{fallbackMessage}</p>
          {import.meta.env.DEV ? (
            <code className="error-boundary-detail">{this.state.error.message}</code>
          ) : null}
        </section>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
