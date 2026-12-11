import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BellIcon,
  CalendarIcon,
  CloseIcon,
  LogoutIcon,
  MenuIcon,
  NexoraLogoMark,
  OverviewIcon,
  ProjectsIcon,
  SettingsIcon,
  TasksIcon,
  TeamIcon,
} from './Icons';
import { getInitials, useWorkspace } from '../context/WorkspaceContext';
import { formatRelativeTime } from './WorkspaceUI';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: OverviewIcon, end: true },
  { to: '/dashboard/projects', label: 'My Projects', icon: ProjectsIcon },
  { to: '/dashboard/tasks', label: 'Tasks', icon: TasksIcon },
  { to: '/dashboard/calendar', label: 'Calendar', icon: CalendarIcon },
  { to: '/dashboard/team', label: 'Team', icon: TeamIcon },
  { to: '/dashboard/settings', label: 'Settings', icon: SettingsIcon },
];

const ROUTE_TITLES = {
  '/dashboard': {
    title: 'Overview',
    subtitle: 'Workspace pulse, active projects, and upcoming milestones',
  },
  '/dashboard/projects': {
    title: 'My Projects',
    subtitle: 'Plan, track, and deliver initiatives across your team',
  },
  '/dashboard/tasks': {
    title: 'Tasks',
    subtitle: 'Manage daily deliverables, priorities, and completion status',
  },
  '/dashboard/calendar': {
    title: 'Calendar',
    subtitle: 'Schedule overview of project deadlines and task due dates',
  },
  '/dashboard/team': {
    title: 'Team',
    subtitle: 'Collaborators and active roles in your NEXORA workspace',
  },
  '/dashboard/settings': {
    title: 'Settings',
    subtitle: 'Personalize your demo workspace preferences and profile',
  },
};

export default function DashboardLayout() {
  const { user, projects, tasks, activities, logoutDemoUser } = useWorkspace();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);

  const pageMeta = ROUTE_TITLES[location.pathname] || ROUTE_TITLES['/dashboard'];
  const pendingTasksCount = tasks.filter((t) => !t.completed).length;

  const handleLogout = () => {
    logoutDemoUser();
    navigate('/login', { replace: true });
  };

  return (
    <div className="ws-shell">
      {/* Mobile Sidebar Backdrop */}
      {isMobileNavOpen && (
        <div
          className="ws-sidebar-backdrop"
          onClick={() => setIsMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Fixed Left Sidebar */}
      <aside
        className={`ws-sidebar ${isMobileNavOpen ? 'open' : ''}`}
        aria-label="Workspace navigation"
      >
        <div className="ws-sidebar-top">
          <div className="ws-sidebar-brand">
            <NexoraLogoMark className="ws-sidebar-logo" />
            <div>
              <span className="ws-sidebar-name">NEXORA</span>
              <span className="ws-sidebar-sub">Smart Workspace</span>
            </div>
          </div>
          <button
            type="button"
            className="ws-mobile-close-btn"
            onClick={() => setIsMobileNavOpen(false)}
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="ws-sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setIsMobileNavOpen(false)}
                className={({ isActive }) =>
                  `ws-nav-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon />
                <span>{item.label}</span>
                {item.label === 'Tasks' && pendingTasksCount > 0 && (
                  <span className="ws-nav-count">{pendingTasksCount}</span>
                )}
                {item.label === 'My Projects' && (
                  <span className="ws-nav-count subtle">{projects.length}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="ws-sidebar-footer">
          <div className="ws-demo-pill-card">
            <span className="ws-demo-dot" />
            <div>
              <strong>Demo Mode</strong>
              <p>Saved locally in browser</p>
            </div>
          </div>

          <button type="button" className="ws-logout-btn" onClick={handleLogout}>
            <LogoutIcon />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="ws-main-column">
        {/* Top Navigation Bar */}
        <header className="ws-topbar">
          <div className="ws-topbar-left">
            <button
              type="button"
              className="ws-mobile-menu-btn"
              onClick={() => setIsMobileNavOpen(true)}
              aria-label="Open navigation menu"
            >
              <MenuIcon />
            </button>
            <div>
              <h1 className="ws-topbar-title">{pageMeta.title}</h1>
              <p className="ws-topbar-subtitle">{pageMeta.subtitle}</p>
            </div>
          </div>

          <div className="ws-topbar-right">
            <div className="ws-alerts-wrap">
              <button
                type="button"
                className={`ws-topbar-icon-btn ${isAlertsOpen ? 'active' : ''}`}
                onClick={() => setIsAlertsOpen((prev) => !prev)}
                aria-label="Workspace notifications"
                aria-expanded={isAlertsOpen}
              >
                <BellIcon />
                {activities.length > 0 && <span className="ws-alert-badge" />}
              </button>

              {isAlertsOpen && (
                <div className="ws-alerts-popover" role="region" aria-label="Recent notifications">
                  <div className="ws-alerts-header">
                    <span>Recent Activity</span>
                    <button
                      type="button"
                      className="ws-text-btn"
                      onClick={() => setIsAlertsOpen(false)}
                    >
                      Close
                    </button>
                  </div>
                  <div className="ws-alerts-list">
                    {activities.slice(0, 4).map((act) => (
                      <div key={act.id} className="ws-alert-item">
                        <p className="ws-alert-title">{act.title}</p>
                        <span className="ws-alert-meta">
                          {act.meta} · {formatRelativeTime(act.timestamp)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="ws-user-chip">
              <span className="ws-user-avatar">{getInitials(user?.name)}</span>
              <div className="ws-user-meta">
                <span className="ws-user-name">{user?.name || 'Alex Rivera'}</span>
                <span className="ws-user-role">{user?.role || 'Product Lead'}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="ws-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
