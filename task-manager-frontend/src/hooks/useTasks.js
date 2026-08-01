import { useState, useEffect, useCallback } from 'react';
import { taskApi } from '../api/taskApi';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('ALL'); // ALL, COMPLETED, PENDING

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskApi.getAllTasks();
      setTasks(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (taskData) => {
    try {
      const newTask = await taskApi.createTask(taskData);
      setTasks((prev) => [...prev, newTask]);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add task');
      return false;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const updated = await taskApi.updateTask(id, taskData);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
      return false;
    }
  };

  const toggleTask = async (id) => {
    try {
      const updated = await taskApi.toggleTaskCompletion(id);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to toggle status');
    }
  };

  const deleteTask = async (id) => {
    try {
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task');
    }
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'COMPLETED') return t.completed;
    if (filter === 'PENDING') return !t.completed;
    return true;
  });

  return {
    tasks: filteredTasks,
    rawTasks: tasks,
    loading,
    error,
    filter,
    setFilter,
    fetchTasks,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
  };
};