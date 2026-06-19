import React from 'react';
import { trackError } from '../services/telemetry';

type ErrorBoundaryTone = 'section' | 'card';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  name: string;
  fallbackTitle?: string;
  fallbackMessage?: string;
  tone?: ErrorBoundaryTone;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorId: string | null;
}

const fallbackStyles: Record<ErrorBoundaryTone, React.CSSProperties> = {
  section: {
    border: '1px solid #334155',
    borderRadius: '12px',
    background: '#1e293b',
    color: '#f8fafc',
    padding: '1.5rem',
  },
  card: {
    border: '1px solid #334155',
    borderRadius: '10px',
    background: '#0f172a',
    color: '#f8fafc',
    padding: '1rem',
    minHeight: '120px',
  },
};

const buttonStyles: React.CSSProperties = {
  border: '1px solid #3b82f6',
  borderRadius: '8px',
  background: '#2563eb',
  color: '#ffffff',
  cursor: 'pointer',
  fontWeight: 600,
  padding: '0.5rem 0.75rem',
};

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorId: null,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {
      hasError: true,
      errorId: `ui-${Date.now().toString(36)}`,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    const component = this.props.name;

    trackError(error, component, ['error-boundary']);
    // Keep a local developer signal without exposing the stack trace in the UI.
    console.error(`ErrorBoundary caught render failure in ${component}`, {
      error,
      componentStack: errorInfo.componentStack,
    });
  }

  reset = (): void => {
    this.setState({ hasError: false, errorId: null });
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const tone = this.props.tone ?? 'section';

    return (
      <div
        role="alert"
        aria-live="polite"
        className={`error-boundary-fallback error-boundary-fallback--${tone}`}
        style={fallbackStyles[tone]}
      >
        <h3 style={{ marginBottom: '0.5rem' }}>
          {this.props.fallbackTitle ?? 'This section could not be displayed'}
        </h3>
        <p style={{ color: '#cbd5e1', marginBottom: '1rem' }}>
          {this.props.fallbackMessage ?? 'Try again, or reload the page if the problem continues.'}
        </p>
        <button type="button" onClick={this.reset} style={buttonStyles}>
          Retry
        </button>
        {this.state.errorId && (
          <small style={{ color: '#94a3b8', display: 'block', marginTop: '0.75rem' }}>
            Reference: {this.state.errorId}
          </small>
        )}
      </div>
    );
  }
}

export default ErrorBoundary;
