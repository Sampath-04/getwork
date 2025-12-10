import React from 'react';
import { TaskStatus, TaskPriority } from '@/types';

interface BadgeProps {
  type: 'status' | 'priority';
  value: TaskStatus | TaskPriority;
}

export const Badge: React.FC<BadgeProps> = ({ type, value }) => {
  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'todo':
        return 'bg-gray-100 text-gray-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'done':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: TaskPriority) => {
    switch (priority) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const colorClass = type === 'status' 
    ? getStatusColor(value as TaskStatus)
    : getPriorityColor(value as TaskPriority);

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
      {value}
    </span>
  );
};

