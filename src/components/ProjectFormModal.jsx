import React, { useEffect, useState } from 'react';
import { Modal } from './WorkspaceUI';

const DEFAULT_FORM = {
  name: '',
  description: '',
  deadline: '2026-12-30',
  priority: 'Medium',
  status: 'In Progress',
  progress: 25,
};

export default function ProjectFormModal({ isOpen, onClose, onSave, initialProject }) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (initialProject) {
        setForm({
          name: initialProject.name || '',
          description: initialProject.description || '',
          deadline: initialProject.deadline || '2026-12-30',
          priority: initialProject.priority || 'Medium',
          status: initialProject.status || 'In Progress',
          progress: initialProject.progress ?? 0,
        });
      } else {
        setForm(DEFAULT_FORM);
      }
      setErrors({});
    }
  }, [isOpen, initialProject]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Project name is required.';
    if (!form.description.trim()) next.description = 'Short description is required.';
    if (!form.deadline) next.deadline = 'Deadline date is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({
      ...form,
      progress: Number(form.progress),
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialProject ? 'Edit Project' : 'Create New Project'}
      subtitle={
        initialProject
          ? 'Update timeline, status, and milestone progress.'
          : 'Launch a new initiative in your NEXORA workspace.'
      }
    >
      <form className="ws-form" onSubmit={handleSubmit} noValidate>
        <div className="ws-field">
          <label htmlFor="proj-name" className="ws-label">
            Project name
          </label>
          <input
            id="proj-name"
            type="text"
            className={`ws-input ${errors.name ? 'error' : ''}`}
            placeholder="e.g. Realtime Knowledge Graph"
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
            }}
          />
          {errors.name && <span className="ws-error-text">{errors.name}</span>}
        </div>

        <div className="ws-field">
          <label htmlFor="proj-desc" className="ws-label">
            Description
          </label>
          <textarea
            id="proj-desc"
            rows={3}
            className={`ws-textarea ${errors.description ? 'error' : ''}`}
            placeholder="Briefly describe goals, scope, or deliverables..."
            value={form.description}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, description: e.target.value }));
              if (errors.description) setErrors((prev) => ({ ...prev, description: '' }));
            }}
          />
          {errors.description && <span className="ws-error-text">{errors.description}</span>}
        </div>

        <div className="ws-form-grid-2">
          <div className="ws-field">
            <label htmlFor="proj-deadline" className="ws-label">
              Deadline
            </label>
            <input
              id="proj-deadline"
              type="date"
              className={`ws-input ${errors.deadline ? 'error' : ''}`}
              value={form.deadline}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, deadline: e.target.value }));
                if (errors.deadline) setErrors((prev) => ({ ...prev, deadline: '' }));
              }}
            />
            {errors.deadline && <span className="ws-error-text">{errors.deadline}</span>}
          </div>

          <div className="ws-field">
            <label htmlFor="proj-priority" className="ws-label">
              Priority
            </label>
            <select
              id="proj-priority"
              className="ws-select"
              value={form.priority}
              onChange={(e) => setForm((prev) => ({ ...prev, priority: e.target.value }))}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <div className="ws-form-grid-2">
          <div className="ws-field">
            <label htmlFor="proj-status" className="ws-label">
              Status
            </label>
            <select
              id="proj-status"
              className="ws-select"
              value={form.status}
              onChange={(e) => {
                const nextStatus = e.target.value;
                setForm((prev) => ({
                  ...prev,
                  status: nextStatus,
                  progress: nextStatus === 'Completed' ? 100 : prev.progress,
                }));
              }}
            >
              <option value="Planning">Planning</option>
              <option value="In Progress">In Progress</option>
              <option value="Review">Review</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="ws-field">
            <label htmlFor="proj-progress" className="ws-label">
              Progress ({form.progress}%)
            </label>
            <input
              id="proj-progress"
              type="range"
              min="0"
              max="100"
              className="ws-range"
              value={form.progress}
              onChange={(e) => setForm((prev) => ({ ...prev, progress: Number(e.target.value) }))}
            />
          </div>
        </div>

        <div className="ws-modal-actions">
          <button type="button" className="ws-btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="ws-btn-primary">
            {initialProject ? 'Save changes' : 'Create project'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
