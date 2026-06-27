import React from 'react';
import { useDashboardStats } from '../hooks';
import ErrorBoundary from '../components/ErrorBoundary';

const statCards = [
  { key: 'totalUsers', label: 'Total Users', color: '#4f46e5' },
  { key: 'activeSessions', label: 'Active Sessions', color: '#059669' },
  { key: 'trialsCompleted', label: 'Trials Completed', color: '#d97706' },
  { key: 'avgResponseTime', label: 'Avg Response Time', color: '#dc2626', suffix: 'ms' },
  { key: 'errorRate', label: 'Error Rate', color: '#7c3aed', suffix: '%' },
  { key: 'uptime', label: 'Uptime', color: '#0891b2', suffix: '%' },
];

interface StatCardProps {
  card: typeof statCards[number];
  value: unknown;
}

const StatCard: React.FC<StatCardProps> = ({ card, value }) => (
  <div className="stat-card">
    <div
      className="stat-card-indicator"
      style={{ backgroundColor: card.color }}
    />
    <div className="stat-card-content">
      <span className="stat-card-label">{card.label}</span>
      <span
        className="stat-card-value"
        style={{ color: card.color }}
      >
        {String(value ?? ' - ')}
        {card.suffix || ''}
      </span>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const { data: stats, isLoading, error } = useDashboardStats();

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner" />
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <p>Failed to load dashboard: {(error as Error).message}</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <p className="dashboard-subtitle">
          Tent of Trials System Overview
        </p>
      </div>

      <ErrorBoundary
        fallbackTitle="Stats unavailable"
        fallbackMessage="Dashboard stat cards could not be rendered."
        compact
      >
        <div className="stats-grid">
          {statCards.map((card) => (
            <StatCard
              key={card.key}
              card={card}
              value={stats?.[card.key as keyof typeof stats]}
            />
          ))}
        </div>
      </ErrorBoundary>

      <div className="dashboard-panels">
        <div className="panel">
          <h3>Recent Activity</h3>
          <div className="panel-placeholder">
            Activity feed will appear here
          </div>
        </div>
        <div className="panel">
          <h3>System Health</h3>
          <div className="panel-placeholder">
            Health metrics will appear here
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
