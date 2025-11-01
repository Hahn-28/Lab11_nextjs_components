// Simple in-memory store for projects, members and tasks
export type Project = {
  id: number
  name: string
  description?: string
  category?: string
  priority?: string
  members: number[]
  progress?: number
  status?: string
}

export type Member = {
  userId: number
  role: string
  name: string
  email: string
  position?: string
  birthdate?: string
  phone?: string
  projectId?: number | null
  isActive?: boolean
}

export type Task = {
  id: number
  description: string
  projectId: number | null
  status: string
  priority: string
  userId?: number | null
  dateline?: string
}

let projectSeq = 6
let memberSeq = 6
let taskSeq = 6

const projects: Project[] = [
  { id: 1, name: 'E-commerce Platform', description: 'Plataforma de comercio electrónico', category: 'web', priority: 'high', members: [1,2], progress: 65, status: 'En progreso' },
  { id: 2, name: 'Mobile App', description: 'Aplicación móvil', category: 'mobile', priority: 'medium', members: [3], progress: 90, status: 'En revisión' },
  { id: 3, name: 'Dashboard Analytics', description: 'Panel de análisis', category: 'web', priority: 'low', members: [4], progress: 20, status: 'Planificado' },
  { id: 4, name: 'API Gateway', description: 'Microservicios', category: 'backend', priority: 'high', members: [2,4], progress: 45, status: 'En progreso' },
  { id: 5, name: 'Design System', description: 'Librería de componentes', category: 'design', priority: 'low', members: [5], progress: 100, status: 'Completado' },
]

const members: Member[] = [
  { userId: 1, role: 'Frontend Developer', name: 'María García', email: 'maria@example.com', position: 'Senior', birthdate: '1990-05-10', phone: '999111222', projectId: 1, isActive: true },
  { userId: 2, role: 'Backend Developer', name: 'Juan Pérez', email: 'juan@example.com', position: 'Mid', birthdate: '1988-02-20', phone: '999222333', projectId: 4, isActive: true },
  { userId: 3, role: 'UI/UX Designer', name: 'Ana López', email: 'ana@example.com', position: 'Senior', birthdate: '1992-08-12', phone: '999333444', projectId: 2, isActive: false },
  { userId: 4, role: 'DevOps Engineer', name: 'Carlos Ruiz', email: 'carlos@example.com', position: 'Mid', birthdate: '1985-01-01', phone: '999444555', projectId: 3, isActive: true },
  { userId: 5, role: 'Project Manager', name: 'Laura Martínez', email: 'laura@example.com', position: 'Senior', birthdate: '1987-11-11', phone: '999555666', projectId: 5, isActive: true },
]

const tasks: Task[] = [
  { id: 1, description: 'Implementar autenticación', projectId: 1, status: 'En progreso', priority: 'Alta', userId: 1, dateline: '2025-11-15' },
  { id: 2, description: 'Diseñar pantalla de perfil', projectId: 2, status: 'Pendiente', priority: 'Media', userId: 3, dateline: '2025-11-20' },
  { id: 3, description: 'Configurar CI/CD', projectId: 3, status: 'Completado', priority: 'Alta', userId: 4, dateline: '2025-11-10' },
  { id: 4, description: 'Optimizar queries SQL', projectId: 1, status: 'En progreso', priority: 'Urgente', userId: 2, dateline: '2025-11-12' },
  { id: 5, description: 'Documentar API endpoints', projectId: 3, status: 'Pendiente', priority: 'Baja', userId: 5, dateline: '2025-11-25' },
]

export const db = {
  // Projects
  getProjects: () => [...projects],
  addProject: (p: Omit<Project, 'id'>) => {
    const proj: Project = { ...p, id: ++projectSeq }
    projects.unshift(proj)
    // assign projectId to members who were added to the project
    if (proj.members && proj.members.length) {
      proj.members.forEach((memberId) => {
        const m = members.find((mm) => mm.userId === memberId)
        if (m) m.projectId = proj.id
      })
    }
    return proj
  },
  deleteProject: (id: number) => {
    const idx = projects.findIndex((p) => p.id === id)
    if (idx >= 0) projects.splice(idx, 1)
    // detach tasks and members
    members.forEach((m) => { if (m.projectId === id) m.projectId = null })
    tasks.forEach((t) => { if (t.projectId === id) t.projectId = null })
  },

  // Members
  getMembers: () => [...members],
  addMember: (m: Omit<Member, 'userId'>) => {
    const mem: Member = { ...m, userId: ++memberSeq }
    members.unshift(mem)
    return mem
  },
  updateMember: (userId: number, patch: Partial<Member>) => {
    const idx = members.findIndex((m) => m.userId === userId)
    if (idx >= 0) members[idx] = { ...members[idx], ...patch }
    return members[idx]
  },
  deleteMember: (userId: number) => {
    const idx = members.findIndex((m) => m.userId === userId)
    if (idx >= 0) members.splice(idx, 1)
  },

  // Tasks
  getTasks: () => [...tasks],
  addTask: (t: Omit<Task, 'id'>) => {
    const task: Task = { ...t, id: ++taskSeq }
    tasks.unshift(task)
    return task
  },
  updateTask: (id: number, patch: Partial<Task>) => {
    const idx = tasks.findIndex((t) => t.id === id)
    if (idx >= 0) tasks[idx] = { ...tasks[idx], ...patch }
    return tasks[idx]
  },
  deleteTask: (id: number) => {
    const idx = tasks.findIndex((t) => t.id === id)
    if (idx >= 0) tasks.splice(idx, 1)
  },
  // Settings (in-memory) with change listeners
  _settings: {
    theme: 'dark',
    notifications: true,
    itemsPerPage: 3,
  },
  _settingsListeners: [] as Array<() => void>,
  getSettings: function() {
    return { ...this._settings }
  },
  updateSettings: function(patch: Partial<Record<string, any>>) {
    this._settings = { ...this._settings, ...patch }
    // notify listeners
    this._settingsListeners.forEach((cb) => cb())
    return this._settings
  },
  onSettingsChange: function(cb: () => void) {
    this._settingsListeners.push(cb)
    // return unsubscribe
    return () => {
      const idx = this._settingsListeners.indexOf(cb)
      if (idx >= 0) this._settingsListeners.splice(idx, 1)
    }
  }
}
