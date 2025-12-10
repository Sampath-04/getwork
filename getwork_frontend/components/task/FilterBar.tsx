'use client';

import React, { useState, useEffect } from 'react';
import { TaskFilters, TaskStatus, TaskPriority } from '@/types';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useDebounce } from '@/hooks/useDebounce';

interface FilterBarProps {
  onFilterChange: (filters: TaskFilters) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ onFilterChange }) => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<TaskStatus | ''>('');
  const [priority, setPriority] = useState<TaskPriority | ''>('');

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const filters: TaskFilters = {};
    
    if (debouncedSearch) filters.search = debouncedSearch;
    if (status) filters.status = status as TaskStatus;
    if (priority) filters.priority = priority as TaskPriority;

    onFilterChange(filters);
  }, [debouncedSearch, status, priority, onFilterChange]);

  const handleReset = () => {
    setSearch('');
    setStatus('');
    setPriority('');
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <Input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value as TaskStatus | '')}
          options={[
            { value: '', label: 'All Status' },
            { value: 'todo', label: 'To Do' },
            { value: 'in-progress', label: 'In Progress' },
            { value: 'done', label: 'Done' },
          ]}
        />

        <Select
          value={priority}
          onChange={(e) => setPriority(e.target.value as TaskPriority | '')}
          options={[
            { value: '', label: 'All Priorities' },
            { value: 'low', label: 'Low' },
            { value: 'medium', label: 'Medium' },
            { value: 'high', label: 'High' },
          ]}
        />
      </div>

      {(search || status || priority) && (
        <div className="mt-3 flex justify-end">
          <button
            onClick={handleReset}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

