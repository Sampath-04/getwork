import { create } from 'zustand';
import { Project } from '@/types';

interface ProjectState {
  projects: Project[];
  currentProject: Project | null;
  isLoading: boolean;
  error: string | null;
  setProjects: (projects: Project[]) => void;
  setCurrentProject: (project: Project | null) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, project: Project) => void;
  removeProject: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [],
  currentProject: null,
  isLoading: false,
  error: null,

  setProjects: (projects) => set({ projects, error: null }),
  
  setCurrentProject: (project) => set({ currentProject: project }),
  
  addProject: (project) => set((state) => ({ 
    projects: [...state.projects, project],
    error: null 
  })),
  
  updateProject: (id, project) => set((state) => ({
    projects: state.projects.map((p) => (p._id === id ? project : p)),
    currentProject: state.currentProject?._id === id ? project : state.currentProject,
    error: null
  })),
  
  removeProject: (id) => set((state) => ({
    projects: state.projects.filter((p) => p._id !== id),
    currentProject: state.currentProject?._id === id ? null : state.currentProject,
    error: null
  })),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error, isLoading: false }),
}));

