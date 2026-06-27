import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import ErrorBoundary from './ErrorBoundary';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  return (
    <div className="app-layout">
      <ErrorBoundary
        fallbackTitle="Header unavailable"
        fallbackMessage="Navigation controls could not be rendered."
        compact
      >
        <Header
          onMenuToggle={() => setSidebarOpen((prev) => !prev)}
        />
      </ErrorBoundary>
      <div className="app-body">
        <ErrorBoundary
          fallbackTitle="Sidebar unavailable"
          fallbackMessage="Secondary navigation could not be rendered."
          compact
        >
          <Sidebar isOpen={sidebarOpen} />
        </ErrorBoundary>
        <main className="app-content">
          <ErrorBoundary
            fallbackTitle="Content unavailable"
            fallbackMessage="The selected view could not be rendered. Other navigation areas remain available."
          >
            {children}
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
};

export default Layout;
