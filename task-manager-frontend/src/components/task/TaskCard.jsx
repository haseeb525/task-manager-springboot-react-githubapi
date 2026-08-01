import React from 'react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { formatDate } from '../../utils/formatters';

export const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  return (
    <div className={`p-4 rounded-xl border transition-all shadow-xs bg-white ${
      task.completed ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200 hover:shadow-md'
    }`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="mt-1 h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
          />
          <div>
            <h4 className={`text-base font-semibold ${task.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
              {task.title}
            </h4>
            {task.description && (
              <p className={`mt-1 text-sm ${task.completed ? 'line-through text-slate-400' : 'text-slate-600'}`}>
                {task.description}
              </p>
            )}
            <div className="mt-3 flex items-center gap-3">
              <Badge variant={task.completed ? 'success' : 'warning'}>
                {task.completed ? 'Completed' : 'Pending'}
              </Badge>
              <span className="text-xs text-slate-400">Created: {formatDate(task.createdAt)}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button size="sm" variant="outline" onClick={() => onEdit(task)}>
            Edit
          </Button>
          <Button size="sm" variant="danger" onClick={() => onDelete(task.id)}>
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};