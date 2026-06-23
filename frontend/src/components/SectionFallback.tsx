import React from 'react';

export interface SectionFallbackProps {
  children: React.ReactNode;
  title: string;
  message?: string;
  className?: string;
  resetLabel?: string;
}

interface SectionFallbackState {
  hasError: boolean;
}

export class SectionFallback extends React.Component<
  SectionFallbackProps,
  SectionFallbackState
> {
  state: SectionFallbackState = {
    hasError: false,
  };

  static getDerivedStateFromError(): SectionFallbackState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('SectionFallback caught a render error', error, errorInfo);
  }

  handleReset = (): void => {
    this.setState({ hasError: false });
  };

  render(): React.ReactNode {
    const {
      children,
      title,
      message = 'Something went wrong in this section.',
      className,
      resetLabel = 'Try again',
    } = this.props;

    if (this.state.hasError) {
      const fallbackClassName = ['section-fallback', className]
        .filter(Boolean)
        .join(' ');

      return (
        <div className={fallbackClassName} role="alert" aria-live="polite">
          <h2 className="section-fallback-title">{title}</h2>
          <p className="section-fallback-message">{message}</p>
          <button
            type="button"
            className="section-fallback-action btn btn-secondary"
            onClick={this.handleReset}
          >
            {resetLabel}
          </button>
        </div>
      );
    }

    return children;
  }
}

export default SectionFallback;
