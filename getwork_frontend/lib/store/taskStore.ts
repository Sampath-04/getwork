import { create } from 'zustand';
import { Task, TaskFilters, TaskStats } from '@/types';

interface TaskState {
  tasks: Task[];
  filters: TaskFilters;
  isLoading: boolean;
  error: string | null;
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (id: string, task: Task) => void;
  removeTask: (id: string) => void;
  setFilters: (filters: TaskFilters) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  getStats: () => TaskStats;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  filters: {},
  isLoading: false,
  error: null,

  setTasks: (tasks) => set({ tasks, error: null }),
  
  addTask: (task) => set((state) => ({ 
    tasks: [...state.tasks, task],
    error: null 
  })),
  
  updateTask: (id, task) => set((state) => ({
    tasks: state.tasks.map((t) => (t._id === id ? task : t)),
    error: null
  })),
  
  removeTask: (id) => set((state) => ({
    tasks: state.tasks.filter((t) => t._id !== id),
    error: null
  })),
  
  setFilters: (filters) => set({ filters }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error, isLoading: false }),

  getStats: () => {
    const tasks = get().tasks;
    return {
      total: tasks.length,
      completed: tasks.filter((t) => t.status === 'done').length,
      pending: tasks.filter((t) => t.status !== 'done').length,
    };
  },
}));

