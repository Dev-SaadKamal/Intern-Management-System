import api from "./api";

const createTask = async (title: string, description: string, field: string, deadline: string) => {
    try {
        const response = await api.post("/tasks", { title, description, field, deadline });
        return response.data;
    } catch (error) {
        throw error;
    }
}

const getAllTasks = async () => {
    try {
        const response = await api.get("/tasks");
        const data = response.data?.data;
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('Error fetching tasks:', error);
        return [];
    }
}

const updateTask = async (taskId: string, title: string, description: string, field: string, deadline: string) => {
    try {
        const response = await api.put(`/tasks/${taskId}`, { title, description, field, deadline });
        return response.data;
    } catch (error) {
        throw error;
    }
}

const deleteTask = async (taskId: string) => {
    try {
        const response = await api.delete(`/tasks/${taskId}`);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export { createTask, getAllTasks, updateTask, deleteTask };