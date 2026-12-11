import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ACTIVITIES,
  INITIAL_PROJECTS,
  INITIAL_SETTINGS,
  INITIAL_TASKS,
  INITIAL_TEAM,
  STORAGE_KEYS,
} from '../data/sampleData';

const WorkspaceContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function deriveDisplayName(email, explicitName) {
  if (explicitName && explicitName.trim()) {
    return explicitName.trim();
  }
  const localPart = (email || 'alex').split('@')[0];
  const cleaned = localPart.replace(/[._-]+/g, ' ').trim();
  if (!cleaned) return 'Alex Rivera';
  return cleaned
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function getInitials(name) {
  const parts = (name || 'N').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function WorkspaceProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.USER, null));
  const [projects, setProjects] = useState(() =>
    readStorage(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS)
  );
  const [tasks, setTasks] = useState(() =>
    readStorage(STORAGE_KEYS.TASKS, INITIAL_TASKS)
  );
  const [activities, setActivities] = useState(() =>
    readStorage(STORAGE_KEYS.ACTIVITIES, INITIAL_ACTIVITIES)
  );
  const [team, setTeam] = useState(() =>
    readStorage(STORAGE_KEYS.TEAM, INITIAL_TEAM)
  );
  const [settings, setSettings] = useState(() =>
    readStorage(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS)
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.USER, user);
  }, [user]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.PROJECTS, projects);
  }, [projects]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.TASKS, tasks);
  }, [tasks]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ACTIVITIES, activities);
  }, [activities]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.TEAM, team);
  }, [team]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.SETTINGS, settings);
  }, [settings]);

  const logActivity = (type, title, meta) => {
    const entry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      title,
      meta,
      timestamp: new Date().toISOString(),
    };
    setActivities((prev) => [entry, ...prev].slice(0, 20));
  };

  const loginDemoUser = ({ email, fullName, rememberMe = true }) => {
    const displayName = deriveDisplayName(email, fullName);
    const nextUser = {
      name: displayName,
      email: email.trim(),
      role: 'Product Lead',
      rememberMe,
      signedInAt: new Date().toISOString(),
    };
    setUser(nextUser);
    logActivity('workspace', `${displayName} signed in to the workspace`, 'Demo session active');
    return nextUser;
  };

  const logoutDemoUser = () => {
    setUser(null);
  };

  const updateUserProfile = ({ name, role }) => {
    setUser((prev) =>
      prev
        ? {
            ...prev,
            name: name.trim() || prev.name,
            role: role.trim() || prev.role,
          }
        : prev
    );
    logActivity('workspace', 'Updated workspace profile details', name.trim());
  };

  // Project CRUD
  const addProject = (projectInput) => {
    const status = projectInput.status || 'Planning';
    const defaultProgress =
      status === 'Completed' ? 100 : status === 'Review' ? 85 : status === 'In Progress' ? 35 : 10;
    const newProject = {
      id: `proj-${Date.now()}`,
      name: projectInput.name.trim(),
      description: projectInput.description.trim(),
      deadline: projectInput.deadline,
      priority: projectInput.priority || 'Medium',
      status,
      progress:
        typeof projectInput.progress === 'number' ? projectInput.progress : defaultProgress,
      createdAt: new Date().toISOString(),
    };
    setProjects((prev) => [newProject, ...prev]);
    logActivity(
      'project_created',
      `Created project "${newProject.name}"`,
      `${newProject.priority} priority · Due ${newProject.deadline}`
    );
    return newProject;
  };

  const updateProject = (id, updates) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== id) return proj;
        const nextStatus = updates.status ?? proj.status;
        let nextProgress =
          typeof updates.progress === 'number' ? updates.progress : proj.progress;
        if (nextStatus === 'Completed' && updates.progress === undefined) {
          nextProgress = 100;
        }
        return {
          ...proj,
          ...updates,
          name: (updates.name ?? proj.name).trim(),
          description: (updates.description ?? proj.description).trim(),
          status: nextStatus,
          progress: Math.max(0, Math.min(100, Number(nextProgress) || 0)),
        };
      })
    );
    logActivity(
      'workspace',
      `Updated project "${(updates.name || 'Project').trim()}"`,
      `Status: ${updates.status || 'Updated'}`
    );
  };

  const deleteProject = (id) => {
    const target = projects.find((p) => p.id === id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    // Unlink tasks associated with deleted project rather than losing user tasks silently
    setTasks((prev) =>
      prev.map((t) => (t.projectId === id ? { ...t, projectId: '' } : t))
    );
    if (target) {
      logActivity('workspace', `Removed project "${target.name}"`, 'Archived from workspace');
    }
  };

  // Task CRUD
  const addTask = (taskInput) => {
    const newTask = {
      id: `task-${Date.now()}`,
      title: taskInput.title.trim(),
      projectId: taskInput.projectId || '',
      priority: taskInput.priority || 'Medium',
      dueDate: taskInput.dueDate,
      completed: Boolean(taskInput.completed),
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
    const projName = projects.find((p) => p.id === newTask.projectId)?.name || 'General';
    logActivity(
      'workspace',
      `Added task "${newTask.title}"`,
      `${projName} · ${newTask.priority} priority`
    );
    return newTask;
  };

  const updateTask = (id, updates) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              ...updates,
              title: (updates.title ?? task.title).trim(),
            }
          : task
      )
    );
    logActivity('workspace', `Updated task "${(updates.title || 'Task').trim()}"`, 'Task edited');
  };

  const toggleTaskCompletion = (id) => {
    const target = tasks.find((t) => t.id === id);
    if (!target) return;
    const nextCompleted = !target.completed;
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: nextCompleted } : t))
    );
    const projName = projects.find((p) => p.id === target.projectId)?.name || 'Workspace';
    if (nextCompleted) {
      logActivity('task_completed', `Completed "${target.title}"`, projName);
    } else {
      logActivity('workspace', `Reopened "${target.title}"`, projName);
    }
  };

  const deleteTask = (id) => {
    const target = tasks.find((t) => t.id === id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (target) {
      logActivity('workspace', `Deleted task "${target.title}"`, 'Removed from list');
    }
  };

  // Team member invite (demo)
  const addTeamMember = ({ name, role, email, department }) => {
    const gradients = [
      'linear-gradient(135deg, #7c3aed, #a855f7)',
      'linear-gradient(135deg, #2563eb, #38bdf8)',
      'linear-gradient(135deg, #059669, #34d399)',
      'linear-gradient(135deg, #db2777, #f472b6)',
    ];
    const member = {
      id: `mem-${Date.now()}`,
      name: name.trim(),
      role: role.trim(),
      email: email.trim(),
      department: department || 'Product',
      status: 'Online',
      color: gradients[team.length % gradients.length],
    };
    setTeam((prev) => [...prev, member]);
    logActivity('workspace', `Invited ${member.name} to the team`, member.role);
  };

  const updateSettings = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const resetDemoData = () => {
    setProjects(INITIAL_PROJECTS);
    setTasks(INITIAL_TASKS);
    setActivities(INITIAL_ACTIVITIES);
    setTeam(INITIAL_TEAM);
    setSettings(INITIAL_SETTINGS);
    logActivity('workspace', 'Reset workspace to sample demo data', 'Fresh workspace state');
  };

  return (
    <WorkspaceContext.Provider
      value={{
        user,
        projects,
        tasks,
        activities,
        team,
        settings,
        loginDemoUser,
        logoutDemoUser,
        updateUserProfile,
        addProject,
        updateProject,
        deleteProject,
        addTask,
        updateTask,
        toggleTaskCompletion,
        deleteTask,
        addTeamMember,
        updateSettings,
        resetDemoData,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return ctx;
}
