import api from "./api";

interface Assignment {
    _id: string;
    taskId: {
        _id: string;
        title: string;
        description: string;
        deadline: string;
        field: string;
    };
    internId: {
        _id: string;
        name: string;
        email: string;
    };
    status: 'pending' | 'completed';
    createdAt: string;
    updatedAt: string;
}

const assignTask = async (taskId: string, internIds: string[]) => {
    try {
        const response = await api.post("/assignments/assign", { taskId, internIds });
        return response.data;
    } catch (error) {
        throw error;
    }
};

const getMyAssignments = async (userId: string): Promise<Assignment[]> => {
    try {
        const response = await api.get(`/assignments/my/${userId}`);
        return response.data.data;
    } catch (error) {
        throw error;
    }
};

const getAllAssignments = async (): Promise<Assignment[]> => {
    try {
        const response = await api.get("/assignments");
        return response.data.data;
    } catch (error) {
        throw error;
    }
};

export { assignTask, getMyAssignments, getAllAssignments };
export type { Assignment };
