import React, { useState } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';

export default function SettingsPage() {
  const { user, settings, updateUserProfile, updateSettings, resetDemoData } =
    useWorkspace();

  const [name, setName] = useState(user?.name || '');
  const [role, setRole] = useState(user?.role || 'Product Lead');
  const [savedMsg, setSavedMsg] = useState('');
  const [resetMsg, setResetMsg] = useState('');

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateUserProfile({ name, role });
    setSavedMsg('Profile preferences updated in local demo storage.');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const handleReset = () => {
    resetDemoData();
    setResetMsg('Sample projects, tasks, and activity logs restored.');
    setTimeout(() => setResetMsg(''), 3000);
  };

  return (
    <div className="ws-page">
      <div className="ws-settings-grid">
        {/* Profile Card */}
        <section className="ws-panel">
          <div className="ws-panel-header">
            <div>
              <h3 className="ws-panel-title">Profile Information</h3>
              <p className="ws-panel-subtitle">
                Updates reflect immediately on your greeting and topbar
              </p>
            </div>
          </div>

          <form className="ws-form" onSubmit={handleProfileSave}>
            <div className="ws-field">
              <label htmlFor="set-name" className="ws-label">
                Display name
              </label>
              <input
                id="set-name"
                type="text"
                className="ws-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="ws-field">
              <label htmlFor="set-role" className="ws-label">
                Role title
              </label>
              <input
                id="set-role"
                type="text"
                className="ws-input"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>

            <div className="ws-field">
              <label htmlFor="set-email" className="ws-label">
                Email (demo session)
              </label>
              <input
                id="set-email"
                type="email"
                className="ws-input"
                value={user?.email || ''}
                disabled
              />
            </div>

            {savedMsg && <p className="ws-success-note">{savedMsg}</p>}

            <div>
              <button type="submit" className="ws-btn-primary">
                Save profile
              </button>
            </div>
          </form>
        </section>

        {/* Preferences & Demo Controls */}
        <section className="ws-panel">
          <div className="ws-panel-header">
            <div>
              <h3 className="ws-panel-title">Workspace Preferences</h3>
              <p className="ws-panel-subtitle">
                Notification toggles and local demo persistence
              </p>
            </div>
          </div>

          <div className="ws-toggle-list">
            {[
              {
                key: 'emailDigest',
                title: 'Daily priority digest',
                desc: 'Highlight upcoming due dates and high-priority tasks.',
              },
              {
                key: 'desktopAlerts',
                title: 'Workspace activity alerts',
                desc: 'Show indicator when new projects or tasks are updated.',
              },
              {
                key: 'weeklySummary',
                title: 'Weekly progress snapshot',
                desc: 'Track project velocity across active initiatives.',
              },
            ].map((item) => (
              <label key={item.key} className="ws-toggle-item">
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.desc}</p>
                </div>
                <input
                  type="checkbox"
                  className="ws-switch"
                  checked={Boolean(settings[item.key])}
                  onChange={(e) => updateSettings(item.key, e.target.checked)}
                />
              </label>
            ))}
          </div>

          <div className="ws-reset-box">
            <div>
              <h4>Reset Sample Workspace Data</h4>
              <p>
                Restore the default NEXORA projects, tasks, and activity feed stored in
                localStorage.
              </p>
            </div>
            <button type="button" className="ws-btn-secondary" onClick={handleReset}>
              Reset Demo Data
            </button>
          </div>
          {resetMsg && <p className="ws-success-note">{resetMsg}</p>}
        </section>
      </div>
    </div>
  );
}
