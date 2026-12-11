import React from 'react';

export function PriorityBadge({ priority }) {
  const normalized = (priority || 'Medium').toLowerCase();
  return <span className={`ws-badge priority-${normalized}`}>{priority}</span>;
}

export function StatusBadge({ status }) {
  const slug = (status || 'Planning').toLowerCase().replace(/\s+/g, '-');
  return <span className={`ws-badge status-${slug}`}>{status}</span>;
}

export function Modal({ isOpen, onClose, title, subtitle, children }) {
  if (!isOpen) return null;

  return (
    <div
      className="ws-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ws-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ws-modal-card">
        <div className="ws-modal-header">
          <div>
            <h3 id="ws-modal-title" className="ws-modal-title">
              {title}
            </h3>
            {subtitle && <p className="ws-modal-subtitle">{subtitle}</p>}
          </div>
          <button
            type="button"
            className="ws-icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <div className="ws-modal-body">{children}</div>
      </div>
    </div>
  );
}

export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="ws-empty-state">
      <div className="ws-empty-icon" aria-hidden="true">
        {icon}
      </div>
      <h3 className="ws-empty-title">{title}</h3>
      <p className="ws-empty-desc">{description}</p>
      {action && <div className="ws-empty-action">{action}</div>}
    </div>
  );
}

export function formatDateShort(dateStr) {
  if (!dateStr) return 'No date';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatRelativeTime(isoStr) {
  if (!isoStr) return 'Just now';
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return '';
  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
