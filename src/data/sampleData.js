export const STORAGE_KEYS = {
  USER: 'nexora_demo_user',
  PROJECTS: 'nexora_demo_projects',
  TASKS: 'nexora_demo_tasks',
  ACTIVITIES: 'nexora_demo_activities',
  TEAM: 'nexora_demo_team',
  SETTINGS: 'nexora_demo_settings',
};

export const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    name: 'Nexora AI Canvas 2.0',
    description:
      'Next-generation infinite whiteboard with real-time multiplayer cursors, smart node grouping, and instant prototype export.',
    deadline: '2026-12-28',
    priority: 'High',
    status: 'In Progress',
    progress: 78,
    createdAt: '2026-11-18T09:30:00Z',
  },
  {
    id: 'proj-2',
    name: 'Enterprise SSO & Audit Vault',
    description:
      'SAML 2.0 identity federation, granular role-based access policies, and exportable compliance audit trails.',
    deadline: '2027-01-14',
    priority: 'High',
    status: 'In Progress',
    progress: 64,
    createdAt: '2026-11-24T14:15:00Z',
  },
  {
    id: 'proj-3',
    name: 'Design System Prism UI',
    description:
      'Unified token architecture, accessible primitives, and Figma-to-React automated component sync.',
    deadline: '2026-12-20',
    priority: 'Medium',
    status: 'Review',
    progress: 92,
    createdAt: '2026-11-05T11:00:00Z',
  },
  {
    id: 'proj-4',
    name: 'Mobile Companion App',
    description:
      'Lightweight iOS and Android quick-capture client for voice notes, sprint approvals, and push notifications.',
    deadline: '2027-02-02',
    priority: 'Medium',
    status: 'Planning',
    progress: 28,
    createdAt: '2026-12-04T16:40:00Z',
  },
  {
    id: 'proj-5',
    name: 'Q4 Analytics Telemetry Pipeline',
    description:
      'Low-latency product usage events, retention cohort funnels, and automated weekly executive digests.',
    deadline: '2026-12-08',
    priority: 'Low',
    status: 'Completed',
    progress: 100,
    createdAt: '2026-10-20T08:20:00Z',
  },
];

export const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: 'Finalize WebGL canvas zoom & pan smoothing',
    projectId: 'proj-1',
    priority: 'High',
    dueDate: '2026-12-13',
    completed: false,
    createdAt: '2026-12-08T10:00:00Z',
  },
  {
    id: 'task-2',
    title: 'Review SAML metadata validation edge cases',
    projectId: 'proj-2',
    priority: 'High',
    dueDate: '2026-12-15',
    completed: false,
    createdAt: '2026-12-09T11:30:00Z',
  },
  {
    id: 'task-3',
    title: 'Publish v2.4 button & badge tokens to npm',
    projectId: 'proj-3',
    priority: 'Medium',
    dueDate: '2026-12-12',
    completed: true,
    createdAt: '2026-12-06T09:15:00Z',
  },
  {
    id: 'task-4',
    title: 'Draft mobile push notification payload schema',
    projectId: 'proj-4',
    priority: 'Medium',
    dueDate: '2026-12-18',
    completed: false,
    createdAt: '2026-12-10T14:20:00Z',
  },
  {
    id: 'task-5',
    title: 'Run accessibility contrast audit on dark sidebar',
    projectId: 'proj-3',
    priority: 'Low',
    dueDate: '2026-12-16',
    completed: true,
    createdAt: '2026-12-05T15:00:00Z',
  },
  {
    id: 'task-6',
    title: 'Benchmark multiplayer cursor sync under 100 users',
    projectId: 'proj-1',
    priority: 'High',
    dueDate: '2026-12-19',
    completed: false,
    createdAt: '2026-12-10T17:10:00Z',
  },
  {
    id: 'task-7',
    title: 'Archive Q4 telemetry migration runbook',
    projectId: 'proj-5',
    priority: 'Low',
    dueDate: '2026-12-09',
    completed: true,
    createdAt: '2026-12-03T13:45:00Z',
  },
];

export const INITIAL_ACTIVITIES = [
  {
    id: 'act-1',
    type: 'task_completed',
    title: 'Completed "Publish v2.4 button & badge tokens to npm"',
    meta: 'Design System Prism UI',
    timestamp: '2026-12-11T10:15:00Z',
  },
  {
    id: 'act-2',
    type: 'project_created',
    title: 'Created project "Mobile Companion App"',
    meta: 'Planning · Due Feb 2, 2027',
    timestamp: '2026-12-10T16:40:00Z',
  },
  {
    id: 'act-3',
    type: 'workspace',
    title: 'Maya Lin updated sprint milestones for Nexora AI Canvas 2.0',
    meta: 'Progress reached 78%',
    timestamp: '2026-12-10T11:20:00Z',
  },
  {
    id: 'act-4',
    type: 'task_completed',
    title: 'Completed "Run accessibility contrast audit on dark sidebar"',
    meta: 'Design System Prism UI',
    timestamp: '2026-12-09T15:50:00Z',
  },
];

export const INITIAL_TEAM = [
  {
    id: 'mem-1',
    name: 'Maya Lin',
    role: 'Staff Product Designer',
    email: 'maya@nexora.io',
    department: 'Design',
    status: 'Online',
    color: 'linear-gradient(135deg, #7c3aed, #a855f7)',
  },
  {
    id: 'mem-2',
    name: 'Liam Carter',
    role: 'Principal Frontend Engineer',
    email: 'liam@nexora.io',
    department: 'Engineering',
    status: 'Online',
    color: 'linear-gradient(135deg, #2563eb, #38bdf8)',
  },
  {
    id: 'mem-3',
    name: 'Sofia Patel',
    role: 'Security & Platform Lead',
    email: 'sofia@nexora.io',
    department: 'Infrastructure',
    status: 'In Focus',
    color: 'linear-gradient(135deg, #059669, #34d399)',
  },
  {
    id: 'mem-4',
    name: 'Noah Kim',
    role: 'Product Manager',
    email: 'noah@nexora.io',
    department: 'Product',
    status: 'Away',
    color: 'linear-gradient(135deg, #ea580c, #f59e0b)',
  },
];

export const INITIAL_SETTINGS = {
  emailDigest: true,
  desktopAlerts: true,
  compactView: false,
  weeklySummary: true,
};
