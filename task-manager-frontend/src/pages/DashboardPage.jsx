import React, { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import { TaskList } from '../components/task/TaskList';
import { TaskFilter } from '../components/task/TaskFilter';
import { TaskFormModal } from '../components/task/TaskFormModal';
import { Button } from '../components/ui/Button';
import { GitHubWidget } from '../components/task/GitHubWidget';

export const DashboardPage = () => {
  const {
    tasks,
    rawTasks,
    loading,
    error,
    filter,
    setFilter,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
  } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    if (editingTask) {
      return await updateTask(editingTask.id, formData);
    } else {
      return await addTask(formData);
    }
  };

  const completedCount = rawTasks.filter((t) => t.completed).length;
  const pendingCount = rawTasks.length - completedCount;

  return (
    <div>
      <GitHubWidget defaultUsername="haseeb525" />
      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Task Dashboard</h2>
          <p className="text-slate-500 text-sm">Manage, track, and organize your daily objectives.</p>
        </div>
        <Button onClick={handleOpenCreateModal}>+ Add New Task</Button>
      </div>

      <TaskFilter
        currentFilter={filter}
        onFilterChange={setFilter}
        totalCount={rawTasks.length}
        completedCount={completedCount}
        pendingCount={pendingCount}
      />

      <TaskList
        tasks={tasks}
        loading={loading}
        onToggle={toggleTask}
        onEdit={handleOpenEditModal}
        onDelete={deleteTask}
      />

      <TaskFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingTask}
      />
    </div>
  );
};