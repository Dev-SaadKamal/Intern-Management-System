import api from "./api";

const selectField = async (field: string): Promise<any> => {
    try {
        const response = await api.put("/users/field", { field });
        return response.data.data;
    } catch (error) {
        throw error;
    }
}

const getProfile = async (): Promise<any> => {
    try {
        const response = await api.get("/users/me");
        return response.data.data;
    } catch (error) {
        throw error;
    }
}

const getAllInterns = async (): Promise<any[]> => {
    try {
        const response = await api.get("/users/interns");
        // Ensure we always return an array
        const data = response.data?.data;
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('Error fetching interns:', error);
        return []; // Return empty array on error
    }
}

const updateInternStatus = async (internId: string, status: "pending" | "approved" | "rejected"): Promise<any> => {
    try {
        const response = await api.put(`/users/intern/${internId}/status`, { status });
        return response.data.data;
    } catch (error) {
        throw error;
    }
}

export { selectField, getProfile, getAllInterns, updateInternStatus };