'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ProjectList } from '@/components/project/ProjectList';
import { ProjectFormModal } from '@/components/project/ProjectFormModal';
import { Button } from '@/components/ui/Button';
import { useProjectStore } from '@/lib/store/projectStore';
import { projectApi } from '@/lib/api/projectApi';
import { Project, CreateProjectDTO } from '@/types';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const { projects, setProjects, addProject, updateProject, removeProject, setLoading, isLoading } = useProjectStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await projectApi.getAll();
      setProjects(data);
    } catch (error: any) {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (data: CreateProjectDTO) => {
    try {
      if (editingProject) {
        const updated = await projectApi.update(editingProject._id, data);
        updateProject(editingProject._id, updated);
        toast.success('Project updated successfully');
      } else {
        const newProject = await projectApi.create(data);
        addProject(newProject);
        toast.success('Project created successfully');
      }
      setIsModalOpen(false);
      setEditingProject(null);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleDeleteProject = async (id: string) => {
    try {
      await projectApi.delete(id);
      removeProject(id);
      toast.success('Project deleted successfully');
    } catch (error: any) {
      toast.error('Failed to delete project');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProject(null);
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">My Projects</h1>
              <p className="text-gray-600">Manage your projects and tasks</p>
            </div>
            <Button onClick={() => setIsModalOpen(true)}>
              <svg className="w-5 h-5 mr-2 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Project
            </Button>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <svg className="animate-spin h-10 w-10 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          ) : (
            <ProjectList
              projects={projects}
              onEdit={handleEditProject}
              onDelete={handleDeleteProject}
            />
          )}
        </div>

        <ProjectFormModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSubmit={handleCreateProject}
          project={editingProject}
        />
      </DashboardLayout>
    </ProtectedRoute>
  );
}

