import React, { useState } from 'react';
import { getInitials, useWorkspace } from '../context/WorkspaceContext';
import { Modal } from '../components/WorkspaceUI';
import { PlusIcon } from '../components/Icons';

export default function TeamPage() {
  const { team, user, addTeamMember } = useWorkspace();
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    role: '',
    email: '',
    department: 'Product',
  });
  const [error, setError] = useState('');

  const handleInviteSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.role.trim() || !form.email.includes('@')) {
      setError('Please enter a valid name, role, and email address.');
      return;
    }
    addTeamMember(form);
    setForm({ name: '', role: '', email: '', department: 'Product' });
    setError('');
    setIsInviteOpen(false);
  };

  return (
    <div className="ws-page">
      <div className="ws-toolbar">
        <div>
          <span className="ws-results-count">
            <strong>{team.length + 1}</strong> active workspace members (including you)
          </span>
        </div>
        <button
          type="button"
          className="ws-btn-primary"
          onClick={() => setIsInviteOpen(true)}
        >
          <PlusIcon />
          <span>Invite Member</span>
        </button>
      </div>

      <div className="ws-team-grid">
        {/* Current signed-in user card */}
        <article className="ws-team-card current">
          <div className="ws-team-card-top">
            <span
              className="ws-team-avatar"
              style={{ background: 'linear-gradient(135deg, #6d28d9, #38bdf8)' }}
            >
              {getInitials(user?.name)}
            </span>
            <span className="ws-badge status-completed">You · Online</span>
          </div>
          <h3 className="ws-team-name">{user?.name || 'Alex Rivera'}</h3>
          <p className="ws-team-role">{user?.role || 'Product Lead'}</p>
          <p className="ws-team-email">{user?.email || 'alex@nexora.io'}</p>
          <div className="ws-team-dept">Workspace Owner</div>
        </article>

        {team.map((member) => (
          <article key={member.id} className="ws-team-card">
            <div className="ws-team-card-top">
              <span className="ws-team-avatar" style={{ background: member.color }}>
                {getInitials(member.name)}
              </span>
              <span
                className={`ws-badge ${
                  member.status === 'Online'
                    ? 'status-completed'
                    : member.status === 'In Focus'
                    ? 'status-in-progress'
                    : 'status-planning'
                }`}
              >
                {member.status}
              </span>
            </div>
            <h3 className="ws-team-name">{member.name}</h3>
            <p className="ws-team-role">{member.role}</p>
            <p className="ws-team-email">{member.email}</p>
            <div className="ws-team-dept">{member.department}</div>
          </article>
        ))}
      </div>

      <Modal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        title="Invite Team Member (Demo)"
        subtitle="Add a collaborator to your local NEXORA workspace directory."
      >
        <form className="ws-form" onSubmit={handleInviteSubmit} noValidate>
          <div className="ws-field">
            <label htmlFor="mem-name" className="ws-label">
              Full name
            </label>
            <input
              id="mem-name"
              type="text"
              className="ws-input"
              placeholder="Jordan Lee"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            />
          </div>

          <div className="ws-form-grid-2">
            <div className="ws-field">
              <label htmlFor="mem-role" className="ws-label">
                Role
              </label>
              <input
                id="mem-role"
                type="text"
                className="ws-input"
                placeholder="Design Engineer"
                value={form.role}
                onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))}
              />
            </div>

            <div className="ws-field">
              <label htmlFor="mem-dept" className="ws-label">
                Department
              </label>
              <select
                id="mem-dept"
                className="ws-select"
                value={form.department}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, department: e.target.value }))
                }
              >
                <option value="Product">Product</option>
                <option value="Design">Design</option>
                <option value="Engineering">Engineering</option>
                <option value="Infrastructure">Infrastructure</option>
              </select>
            </div>
          </div>

          <div className="ws-field">
            <label htmlFor="mem-email" className="ws-label">
              Work email
            </label>
            <input
              id="mem-email"
              type="email"
              className="ws-input"
              placeholder="jordan@nexora.io"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            />
          </div>

          {error && <span className="ws-error-text">{error}</span>}

          <div className="ws-modal-actions">
            <button
              type="button"
              className="ws-btn-secondary"
              onClick={() => setIsInviteOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="ws-btn-primary">
              Add to workspace
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
