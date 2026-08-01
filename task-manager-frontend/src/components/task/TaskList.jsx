import React from 'react';
import { TaskCard } from './TaskCard';
import { Spinner } from '../ui/Spinner';

export const TaskList = ({ tasks, loading, onToggle, onEdit, onDelete }) => {
  if (loading) return <Spinner />;

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 p-6">
        <p className="text-slate-500 text-sm font-medium">No tasks found.</p>
        <p className="text-slate-400 text-xs mt-1">Create a new task to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};