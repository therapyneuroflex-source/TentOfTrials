import React from 'react';
import Header from './Header';
import { SectionFallback } from './SectionFallback';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  return (
    <div className="app-layout">
      <SectionFallback
        title="Header unavailable"
        message="The top navigation could not be displayed."
        className="app-header-fallback"
      >
        <Header
          onMenuToggle={() => setSidebarOpen((prev) => !prev)}
        />
      </SectionFallback>
      <div className="app-body">
        <SectionFallback
          title="Sidebar unavailable"
          message="The sidebar navigation could not be displayed."
          className="app-sidebar-fallback"
        >
          <Sidebar isOpen={sidebarOpen} />
        </SectionFallback>
        <main className="app-content">
          <SectionFallback
            title="Page unavailable"
            message="This page could not be displayed."
            className="app-content-fallback"
          >
            {children}
          </SectionFallback>
        </main>
      </div>
    </div>
  );
};

export default Layout;
