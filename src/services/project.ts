import { api } from './common'
import { Project } from '@/utils/type'

export const projectService = {
  getById: (projectId: string) => api.get<Project>(`/websites/${projectId}`),
}
