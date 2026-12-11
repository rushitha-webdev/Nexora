import React, { useMemo, useState } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';
import TaskFormModal from '../components/TaskFormModal';
import {
  EmptyState,
  Modal,
  PriorityBadge,
  formatDateShort,
} from '../components/WorkspaceUI';
import {
  CheckSmallIcon,
  EditIcon,
  PlusIcon,
  SearchIcon,
  TasksIcon,
  TrashIcon,
} from '../components/Icons';

export default function TasksPage() {
  const {
    tasks,
    projects,
    addTask,
    updateTask,
    toggleTaskCompletion,
    deleteTask,
  } = useWorkspace();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All'); // All | Pending | Completed
  const [priorityFilter, setPriorityFilter] = useState('All'); // All | High | Medium | Low

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const projectMap = useMemo(() => {
    const map = {};
    projects.forEach((p) => {
      map[p.id] = p.name;
    });
    return map;
  }, [projects]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return tasks.filter((task) => {
      const projName = (projectMap[task.projectId] || 'General Workspace').toLowerCase();
      const matchesQuery =
        !query || task.title.toLowerCase().includes(query) || projName.includes(query);
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Completed' && task.completed) ||
        (statusFilter === 'Pending' && !task.completed);
      const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
      return matchesQuery && matchesStatus && matchesPriority;
    });
  }, [tasks, projectMap, searchQuery, statusFilter, priorityFilter]);

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  const handleOpenCreate = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (formValues) => {
    if (editingTask) {
      updateTask(editingTask.id, formValues);
    } else {
      addTask(formValues);
    }
  };

  const handleConfirmDelete = () => {
    if (deleteTarget) {
      deleteTask(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setPriorityFilter('All');
  };

  const hasFilters = searchQuery.trim() !== '' || statusFilter !== 'All' || priorityFilter !== 'All';

  return (
    <div className="ws-page">
      {/* Quick Status Pills */}
      <div className="ws-status-tabs">
        {['All', 'Pending', 'Completed'].map((tab) => {
          const count =
            tab === 'All' ? tasks.length : tab === 'Pending' ? pendingCount : completedCount;
          return (
            <button
              key={tab}
              type="button"
              className={`ws-tab-pill ${statusFilter === tab ? 'active' : ''}`}
              onClick={() => setStatusFilter(tab)}
            >
              <span>{tab}</span>
              <span className="ws-tab-count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Toolbar */}
      <div className="ws-toolbar">
        <div className="ws-toolbar-filters">
          <div className="ws-search-box">
            <SearchIcon />
            <input
              type="search"
              placeholder="Search tasks or project names..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search tasks"
            />
          </div>

          <select
            className="ws-filter-select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            aria-label="Filter tasks by priority"
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>

        <button type="button" className="ws-btn-primary" onClick={handleOpenCreate}>
          <PlusIcon />
          <span>Add New Task</span>
        </button>
      </div>

      {/* Results Bar */}
      <div className="ws-results-bar">
        <span className="ws-results-count">
          Showing <strong>{filteredTasks.length}</strong> of {tasks.length}{' '}
          {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
        {hasFilters && (
          <button type="button" className="ws-text-btn" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>

      {/* Task List Panel */}
      <section className="ws-panel" aria-label="Task list">
        {filteredTasks.length === 0 ? (
          <EmptyState
            icon={<TasksIcon />}
            title={tasks.length === 0 ? 'No tasks yet' : 'No matching tasks'}
            description={
              tasks.length === 0
                ? 'Stay organized by adding your first task with a priority and due date.'
                : 'No tasks match your current status, priority, or search filters.'
            }
            action={
              hasFilters ? (
                <button type="button" className="ws-btn-secondary" onClick={clearFilters}>
                  Reset filters
                </button>
              ) : (
                <button type="button" className="ws-btn-primary" onClick={handleOpenCreate}>
                  <PlusIcon />
                  <span>Add New Task</span>
                </button>
              )
            }
          />
        ) : (
          <div className="ws-task-list">
            {filteredTasks.map((task) => {
              const projectName = projectMap[task.projectId] || 'General Workspace';
              return (
                <div
                  key={task.id}
                  className={`ws-task-row ${task.completed ? 'is-completed' : ''}`}
                >
                  <div className="ws-task-main">
                    <label className="ws-task-check-label">
                      <input
                        type="checkbox"
                        className="ws-task-check-native"
                        checked={task.completed}
                        onChange={() => toggleTaskCompletion(task.id)}
                        aria-label={`Mark "${task.title}" as ${
                          task.completed ? 'pending' : 'completed'
                        }`}
                      />
                      <span className="ws-task-check-box" aria-hidden="true">
                        {task.completed && <CheckSmallIcon />}
                      </span>
                    </label>

                    <div className="ws-task-info">
                      <span className="ws-task-title-text">{task.title}</span>
                      <span className="ws-task-project-tag">{projectName}</span>
                    </div>
                  </div>

                  <div className="ws-task-meta-group">
                    <PriorityBadge priority={task.priority} />
                    <span className="ws-date-pill">{formatDateShort(task.dueDate)}</span>
                    <span
                      className={`ws-badge ${
                        task.completed ? 'status-completed' : 'status-in-progress'
                      }`}
                    >
                      {task.completed ? 'Completed' : 'Pending'}
                    </span>

                    <div className="ws-card-actions">
                      <button
                        type="button"
                        className="ws-icon-btn"
                        onClick={() => handleOpenEdit(task)}
                        aria-label={`Edit ${task.title}`}
                        title="Edit task"
                      >
                        <EditIcon />
                      </button>
                      <button
                        type="button"
                        className="ws-icon-btn danger"
                        onClick={() => setDeleteTarget(task)}
                        aria-label={`Delete ${task.title}`}
                        title="Delete task"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Add / Edit Task Modal */}
      <TaskFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        initialTask={editingTask}
        projects={projects}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Task"
        subtitle="Confirm removing this task from your list."
      >
        <p className="ws-confirm-copy">
          Are you sure you want to delete <strong>{deleteTarget?.title}</strong>?
        </p>
        <div className="ws-modal-actions">
          <button
            type="button"
            className="ws-btn-secondary"
            onClick={() => setDeleteTarget(null)}
          >
            Cancel
          </button>
          <button type="button" className="ws-btn-danger" onClick={handleConfirmDelete}>
            Delete Task
          </button>
        </div>
      </Modal>
    </div>
  );
}
