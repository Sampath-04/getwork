'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { TaskList } from '@/components/task/TaskList';
import { TaskForm } from '@/components/task/TaskForm';
import { FilterBar } from '@/components/task/FilterBar';
import { StatsCard } from '@/components/stats/StatsCard';
import { Button } from '@/components/ui/Button';
import { useProjectStore } from '@/lib/store/projectStore';
import { useTaskStore } from '@/lib/store/taskStore';
import { projectApi } from '@/lib/api/projectApi';
import { taskApi } from '@/lib/api/taskApi';
import { Task, CreateTaskDTO, TaskFilters } from '@/types';
import toast from 'react-hot-toast';

export default function ProjectDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  const { currentProject, setCurrentProject } = useProjectStore();
  const { tasks, setTasks, addTask, updateTask, removeTask, filters, setFilters, getStats, isLoading, setLoading } = useTaskStore();

  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    if (projectId) {
      fetchProject();
      fetchTasks();
    }
  }, [projectId]);

  useEffect(() => {
    if (projectId) {
      fetchTasks();
    }
  }, [filters, projectId]);

  const fetchProject = async () => {
    try {
      const project = await projectApi.getById(projectId);
      setCurrentProject(project);
    } catch (error: any) {
      toast.error('Failed to load project');
      router.push('/dashboard');
    }
  };

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const data = await taskApi.getByProject(projectId, filters);
      setTasks(data);
    } catch (error: any) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = useCallback((newFilters: TaskFilters) => {
    setFilters(newFilters);
  }, [setFilters]);

  const handleCreateTask = async (data: CreateTaskDTO) => {
    try {
      if (editingTask) {
        const updated = await taskApi.update(projectId, editingTask._id, data);
        updateTask(editingTask._id, updated);
        toast.success('Task updated successfully');
      } else {
        const newTask = await taskApi.create(projectId, data);
        addTask(newTask);
        toast.success('Task created successfully');
      }
      setIsTaskFormOpen(false);
      setEditingTask(null);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsTaskFormOpen(true);
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await taskApi.delete(projectId, taskId);
      removeTask(taskId);
      toast.success('Task deleted successfully');
    } catch (error: any) {
      toast.error('Failed to delete task');
    }
  };

  const handleCloseTaskForm = () => {
    setIsTaskFormOpen(false);
    setEditingTask(null);
  };

  const stats = getStats();

  return (
    <ProtectedRoute>
      <DashboardLayout>
        {currentProject && (
          <div>
            <div className="mb-6">
              <button
                onClick={() => router.push('/dashboard')}
                className="flex items-center text-blue-600 hover:text-blue-700 mb-4 cursor-pointer"
              >
                <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Projects
              </button>
              
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {currentProject.title}
                  </h1>
                  {currentProject.description && (
                    <p className="text-gray-600">{currentProject.description}</p>
                  )}
                </div>
                <Button onClick={() => setIsTaskFormOpen(true)} className="cursor-pointer">
                  <svg className="w-5 h-5 mr-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  New Task
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <StatsCard
                title="Total Tasks"
                value={stats.total}
                color="blue"
                icon={
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                }
              />
              <StatsCard
                title="Completed"
                value={stats.completed}
                color="green"
                icon={
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
              />
              <StatsCard
                title="Pending"
                value={stats.pending}
                color="yellow"
                icon={
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
              />
            </div>

            {/* Filters */}
            <FilterBar onFilterChange={handleFilterChange} />

            {/* Tasks */}
            {isLoading ? (
              <div className="text-center py-12">
                <svg className="animate-spin h-10 w-10 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
            ) : (
              <TaskList
                tasks={tasks}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
              />
            )}
          </div>
        )}

        <TaskForm
          isOpen={isTaskFormOpen}
          onClose={handleCloseTaskForm}
          onSubmit={handleCreateTask}
          projectId={projectId}
          task={editingTask}
        />
      </DashboardLayout>
    </ProtectedRoute>
  );
}

