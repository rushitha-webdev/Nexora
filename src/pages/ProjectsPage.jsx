import React, { useMemo, useState } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';
import ProjectFormModal from '../components/ProjectFormModal';
import {
  EmptyState,
  Modal,
  PriorityBadge,
  StatusBadge,
  formatDateShort,
} from '../components/WorkspaceUI';
import {
  CalendarIcon,
  EditIcon,
  PlusIcon,
  ProjectsIcon,
  SearchIcon,
  TrashIcon,
} from '../components/Icons';

export default function ProjectsPage() {
  const { projects, tasks, addProject, updateProject, deleteProject } = useWorkspace();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((proj) => {
      const matchesQuery =
        !query ||
        proj.name.toLowerCase().includes(query) ||
        proj.description.toLowerCase().includes(query);
      const matchesStatus = statusFilter === 'All' || proj.status === statusFilter;
      const matchesPriority = priorityFilter === 'All' || proj.priority === priorityFilter;
      return matchesQuery && matchesStatus && matchesPriority;
    });
  }, [projects, searchQuery, statusFilter, priorityFilter]);

  const handleOpenCreate = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (proj) => {
    setEditingProject(proj);
    setIsModalOpen(true);
  };

  const handleSaveProject = (formValues) => {
    if (editingProject) {
      updateProject(editingProject.id, formValues);
    } else {
      addProject(formValues);
    }
  };

  const handleConfirmDelete = () => {
    if (deleteTarget) {
      deleteProject(deleteTarget.id);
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
      {/* Page Action Bar */}
      <div className="ws-toolbar">
        <div className="ws-toolbar-filters">
          <div className="ws-search-box">
            <SearchIcon />
            <input
              type="search"
              placeholder="Search projects by name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search projects"
            />
          </div>

          <select
            className="ws-filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter projects by status"
          >
            <option value="All">All Statuses</option>
            <option value="Planning">Planning</option>
            <option value="In Progress">In Progress</option>
            <option value="Review">Review</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            className="ws-filter-select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            aria-label="Filter projects by priority"
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>

        <button type="button" className="ws-btn-primary" onClick={handleOpenCreate}>
          <PlusIcon />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Results Summary */}
      <div className="ws-results-bar">
        <span className="ws-results-count">
          Showing <strong>{filteredProjects.length}</strong> of {projects.length}{' '}
          {projects.length === 1 ? 'project' : 'projects'}
        </span>
        {hasFilters && (
          <button type="button" className="ws-text-btn" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>

      {/* Projects Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="ws-panel">
          <EmptyState
            icon={<ProjectsIcon />}
            title={projects.length === 0 ? 'No projects created yet' : 'No matching projects'}
            description={
              projects.length === 0
                ? 'Start organizing your ideas by creating your first NEXORA project.'
                : 'Try adjusting your search query or status and priority filters.'
            }
            action={
              hasFilters ? (
                <button type="button" className="ws-btn-secondary" onClick={clearFilters}>
                  Reset filters
                </button>
              ) : (
                <button type="button" className="ws-btn-primary" onClick={handleOpenCreate}>
                  <PlusIcon />
                  <span>Add New Project</span>
                </button>
              )
            }
          />
        </div>
      ) : (
        <div className="ws-projects-grid">
          {filteredProjects.map((proj) => {
            const linkedTasks = tasks.filter((t) => t.projectId === proj.id);
            const doneCount = linkedTasks.filter((t) => t.completed).length;

            return (
              <article key={proj.id} className="ws-project-card">
                <div className="ws-project-card-top">
                  <div className="ws-badges-row">
                    <StatusBadge status={proj.status} />
                    <PriorityBadge priority={proj.priority} />
                  </div>

                  <div className="ws-card-actions">
                    <button
                      type="button"
                      className="ws-icon-btn"
                      onClick={() => handleOpenEdit(proj)}
                      aria-label={`Edit ${proj.name}`}
                      title="Edit project"
                    >
                      <EditIcon />
                    </button>
                    <button
                      type="button"
                      className="ws-icon-btn danger"
                      onClick={() => setDeleteTarget(proj)}
                      aria-label={`Delete ${proj.name}`}
                      title="Delete project"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </div>

                <h3 className="ws-project-title">{proj.name}</h3>
                <p className="ws-project-desc">{proj.description}</p>

                <div className="ws-project-progress-block">
                  <div className="ws-progress-header">
                    <span>Progress</span>
                    <strong>{proj.progress}%</strong>
                  </div>
                  <div className="ws-progress-track">
                    <div
                      className="ws-progress-fill"
                      style={{ width: `${proj.progress}%` }}
                    />
                  </div>
                </div>

                <div className="ws-project-card-footer">
                  <span className="ws-deadline-pill">
                    <CalendarIcon />
                    <span>Due {formatDateShort(proj.deadline)}</span>
                  </span>
                  <span className="ws-linked-tasks-meta">
                    {linkedTasks.length > 0
                      ? `${doneCount}/${linkedTasks.length} tasks done`
                      : 'No linked tasks'}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Create / Edit Project Modal */}
      <ProjectFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProject}
        initialProject={editingProject}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Project"
        subtitle="This action removes the project from your demo workspace."
      >
        <p className="ws-confirm-copy">
          Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? Any linked tasks
          will remain in your task list under General Workspace.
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
            Delete Project
          </button>
        </div>
      </Modal>
    </div>
  );
}
