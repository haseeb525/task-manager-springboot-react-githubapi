import axiosInstance from './axiosInstance';

export const taskApi = {
  // GET /api/tasks
  getAllTasks: async () => {
    const response = await axiosInstance.get('/tasks');
    return response.data;
  },

  // POST /api/tasks
  createTask: async (taskData) => {
    const response = await axiosInstance.post('/tasks', taskData);
    return response.data;
  },

  // PUT /api/tasks/:id
  updateTask: async (id, taskData) => {
    const response = await axiosInstance.put(`/tasks/${id}`, taskData);
    return response.data;
  },

  // PATCH /api/tasks/:id/toggle
  toggleTaskCompletion: async (id) => {
    const response = await axiosInstance.patch(`/tasks/${id}/toggle`);
    return response.data;
  },

  // DELETE /api/tasks/:id
  deleteTask: async (id) => {
    await axiosInstance.delete(`/tasks/${id}`);
  },
};