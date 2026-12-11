import React from 'react';
import { Link } from 'react-router-dom';
import { useWorkspace } from '../context/WorkspaceContext';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CheckSmallIcon,
  ClockIcon,
  ProjectsIcon,
  SparkleIcon,
  TasksIcon,
} from '../components/Icons';
import {
  EmptyState,
  PriorityBadge,
  StatusBadge,
  formatDateShort,
  formatRelativeTime,
} from '../components/WorkspaceUI';

export default function OverviewPage() {
  const { user, projects, tasks, activities, toggleTaskCompletion } = useWorkspace();

  const totalProjects = projects.length;
  const activeProjects = projects.filter((p) => p.status !== 'Completed').length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = tasks.filter((t) => !t.completed).length;

  const highPriorityPending = tasks.filter((t) => !t.completed && t.priority === 'High').length;

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const statsCards = [
    {
      label: 'Total Projects',
      value: totalProjects,
      sub: `${projects.filter((p) => p.status === 'Completed').length} completed overall`,
      tone: 'purple',
      icon: <ProjectsIcon />,
    },
    {
      label: 'Active Projects',
      value: activeProjects,
      sub: 'Currently in motion',
      tone: 'indigo',
      icon: <SparkleIcon />,
    },
    {
      label: 'Completed Tasks',
      value: completedTasks,
      sub:
        tasks.length > 0
          ? `${Math.round((completedTasks / tasks.length) * 100)}% completion rate`
          : 'No tasks logged yet',
      tone: 'emerald',
      icon: <CheckCircleIcon />,
    },
    {
      label: 'Pending Tasks',
      value: pendingTasks,
      sub: `${highPriorityPending} high priority`,
      tone: 'amber',
      icon: <TasksIcon />,
    },
  ];

  const featuredProjects = projects.slice(0, 4);
  const featuredTasks = tasks.slice(0, 5);
  const recentActivities = activities.slice(0, 6);

  return (
    <div className="ws-page">
      {/* 1. Welcome Banner */}
      <section className="ws-welcome-card">
        <div className="ws-welcome-glow" aria-hidden="true" />
        <div className="ws-welcome-copy">
          <span className="ws-welcome-date">{formattedDate}</span>
          <h2 className="ws-welcome-heading">
            Good morning, {user?.name || 'Alex Rivera'}!
          </h2>
          <p className="ws-welcome-message">
            {pendingTasks === 0
              ? 'All caught up! Every scheduled task in your workspace is complete.'
              : `You have ${pendingTasks} pending ${
                  pendingTasks === 1 ? 'task' : 'tasks'
                } across ${activeProjects} active ${
                  activeProjects === 1 ? 'project' : 'projects'
                }${highPriorityPending > 0 ? ` — ${highPriorityPending} marked High priority` : ''}.`}
          </p>
        </div>
        <div className="ws-welcome-actions">
          <Link to="/dashboard/projects" className="ws-btn-primary">
            <span>Manage Projects</span>
            <ArrowRightIcon />
          </Link>
          <Link to="/dashboard/tasks" className="ws-btn-ghost-light">
            <span>View Tasks</span>
          </Link>
        </div>
      </section>

      {/* 2. Statistics Cards */}
      <section className="ws-stats-grid" aria-label="Workspace statistics">
        {statsCards.map((stat) => (
          <div key={stat.label} className={`ws-stat-card tone-${stat.tone}`}>
            <div className="ws-stat-top">
              <span className="ws-stat-label">{stat.label}</span>
              <span className="ws-stat-icon" aria-hidden="true">
                {stat.icon}
              </span>
            </div>
            <div className="ws-stat-value">{stat.value}</div>
            <p className="ws-stat-sub">{stat.sub}</p>
          </div>
        ))}
      </section>

      {/* 3. Project Overview + 4. Recent Activity */}
      <div className="ws-overview-columns">
        {/* Project Overview */}
        <section className="ws-panel" aria-labelledby="overview-projects-heading">
          <div className="ws-panel-header">
            <div>
              <h3 id="overview-projects-heading" className="ws-panel-title">
                Project Overview
              </h3>
              <p className="ws-panel-subtitle">Progress across your key initiatives</p>
            </div>
            <Link to="/dashboard/projects" className="ws-link-inline">
              <span>All projects</span>
              <ArrowRightIcon />
            </Link>
          </div>

          {featuredProjects.length === 0 ? (
            <EmptyState
              icon={<ProjectsIcon />}
              title="No projects yet"
              description="Create your first project to track milestones and progress here."
              action={
                <Link to="/dashboard/projects" className="ws-btn-primary">
                  Create Project
                </Link>
              }
            />
          ) : (
            <div className="ws-overview-project-grid">
              {featuredProjects.map((proj) => (
                <article key={proj.id} className="ws-mini-project-card">
                  <div className="ws-mini-project-top">
                    <StatusBadge status={proj.status} />
                    <span className="ws-progress-pct">{proj.progress}%</span>
                  </div>
                  <h4 className="ws-mini-project-name">{proj.name}</h4>
                  <p className="ws-mini-project-desc">{proj.description}</p>
                  <div className="ws-progress-track" aria-label={`Progress ${proj.progress}%`}>
                    <div
                      className="ws-progress-fill"
                      style={{ width: `${proj.progress}%` }}
                    />
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Recent Activity */}
        <section className="ws-panel" aria-labelledby="recent-activity-heading">
          <div className="ws-panel-header">
            <div>
              <h3 id="recent-activity-heading" className="ws-panel-title">
                Recent Activity
              </h3>
              <p className="ws-panel-subtitle">Latest updates across projects &amp; tasks</p>
            </div>
          </div>

          {recentActivities.length === 0 ? (
            <EmptyState
              icon={<ClockIcon />}
              title="No recent activity"
              description="Activity logs appear automatically as you manage projects and tasks."
            />
          ) : (
            <ul className="ws-activity-list">
              {recentActivities.map((act) => (
                <li key={act.id} className="ws-activity-item">
                  <span className={`ws-activity-dot type-${act.type}`} aria-hidden="true" />
                  <div className="ws-activity-body">
                    <p className="ws-activity-title">{act.title}</p>
                    <span className="ws-activity-meta">
                      {act.meta} · {formatRelativeTime(act.timestamp)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* 5. My Tasks Preview */}
      <section className="ws-panel" aria-labelledby="overview-tasks-heading">
        <div className="ws-panel-header">
          <div>
            <h3 id="overview-tasks-heading" className="ws-panel-title">
              My Tasks
            </h3>
            <p className="ws-panel-subtitle">
              Quickly check off items or jump to full task management
            </p>
          </div>
          <Link to="/dashboard/tasks" className="ws-link-inline">
            <span>Manage tasks</span>
            <ArrowRightIcon />
          </Link>
        </div>

        {featuredTasks.length === 0 ? (
          <EmptyState
            icon={<TasksIcon />}
            title="No tasks scheduled"
            description="Add a task to keep track of priorities and due dates."
            action={
              <Link to="/dashboard/tasks" className="ws-btn-primary">
                Add Task
              </Link>
            }
          />
        ) : (
          <div className="ws-task-table-wrap">
            <table className="ws-task-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Priority</th>
                  <th>Due Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {featuredTasks.map((task) => (
                  <tr key={task.id} className={task.completed ? 'is-completed' : ''}>
                    <td>
                      <label className="ws-task-check-label">
                        <input
                          type="checkbox"
                          className="ws-task-check-native"
                          checked={task.completed}
                          onChange={() => toggleTaskCompletion(task.id)}
                        />
                        <span className="ws-task-check-box" aria-hidden="true">
                          {task.completed && <CheckSmallIcon />}
                        </span>
                        <span className="ws-task-title-text">{task.title}</span>
                      </label>
                    </td>
                    <td>
                      <PriorityBadge priority={task.priority} />
                    </td>
                    <td className="ws-date-cell">{formatDateShort(task.dueDate)}</td>
                    <td>
                      <span
                        className={`ws-badge ${
                          task.completed ? 'status-completed' : 'status-in-progress'
                        }`}
                      >
                        {task.completed ? 'Completed' : 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
