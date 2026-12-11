import React, { useEffect, useState } from 'react';
import { Modal } from './WorkspaceUI';

const DEFAULT_TASK = {
  title: '',
  projectId: '',
  priority: 'Medium',
  dueDate: '2026-12-18',
  completed: false,
};

export default function TaskFormModal({
  isOpen,
  onClose,
  onSave,
  initialTask,
  projects,
  defaultDate,
}) {
  const [form, setForm] = useState(DEFAULT_TASK);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (initialTask) {
        setForm({
          title: initialTask.title || '',
          projectId: initialTask.projectId || '',
          priority: initialTask.priority || 'Medium',
          dueDate: initialTask.dueDate || '2026-12-18',
          completed: Boolean(initialTask.completed),
        });
      } else {
        setForm({
          ...DEFAULT_TASK,
          projectId: projects[0]?.id || '',
          dueDate: defaultDate || '2026-12-18',
        });
      }
      setErrors({});
    }
  }, [isOpen, initialTask, projects, defaultDate]);

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Task title is required.';
    if (!form.dueDate) next.dueDate = 'Due date is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialTask ? 'Edit Task' : 'Create New Task'}
      subtitle={
        initialTask
          ? 'Refine priority, schedule, or project link.'
          : 'Add an actionable item to track across your workspace.'
      }
    >
      <form className="ws-form" onSubmit={handleSubmit} noValidate>
        <div className="ws-field">
          <label htmlFor="task-title" className="ws-label">
            Task title
          </label>
          <input
            id="task-title"
            type="text"
            className={`ws-input ${errors.title ? 'error' : ''}`}
            placeholder="e.g. Ship onboarding tooltip walkthrough"
            value={form.title}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, title: e.target.value }));
              if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
            }}
          />
          {errors.title && <span className="ws-error-text">{errors.title}</span>}
        </div>

        <div className="ws-field">
          <label htmlFor="task-project" className="ws-label">
            Project (optional)
          </label>
          <select
            id="task-project"
            className="ws-select"
            value={form.projectId}
            onChange={(e) => setForm((prev) => ({ ...prev, projectId: e.target.value }))}
          >
            <option value="">General Workspace</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div className="ws-form-grid-2">
          <div className="ws-field">
            <label htmlFor="task-priority" className="ws-label">
              Priority
            </label>
            <select
              id="task-priority"
              className="ws-select"
              value={form.priority}
              onChange={(e) => setForm((prev) => ({ ...prev, priority: e.target.value }))}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="ws-field">
            <label htmlFor="task-due" className="ws-label">
              Due date
            </label>
            <input
              id="task-due"
              type="date"
              className={`ws-input ${errors.dueDate ? 'error' : ''}`}
              value={form.dueDate}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, dueDate: e.target.value }));
                if (errors.dueDate) setErrors((prev) => ({ ...prev, dueDate: '' }));
              }}
            />
            {errors.dueDate && <span className="ws-error-text">{errors.dueDate}</span>}
          </div>
        </div>

        {initialTask && (
          <label className="ws-checkbox-row">
            <input
              type="checkbox"
              checked={form.completed}
              onChange={(e) => setForm((prev) => ({ ...prev, completed: e.target.checked }))}
            />
            <span>Mark task as completed</span>
          </label>
        )}

        <div className="ws-modal-actions">
          <button type="button" className="ws-btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="ws-btn-primary">
            {initialTask ? 'Save changes' : 'Add task'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
