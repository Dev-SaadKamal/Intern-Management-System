import api from "./api";

export interface Submission {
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
    githubLink: string;
    status: 'pending' | 'approved' | 'rejected';
    feedback?: string;
    createdAt: string;
    updatedAt: string;
}

const submitTask = async (taskId: string, githubLink: string) => {
    try {
        console.log('Submitting task:', { taskId, githubLink });
        const response = await api.post("/submissions", { taskId, githubLink });
        console.log('Submit response:', response.data);
        return response.data;
    } catch (error: any) {
        console.error('Submit task error:', error.response?.data || error.message);
        throw error;
    }
};

const getMySubmissions = async (internId: string): Promise<Submission[]> => {
    try {
        console.log('Fetching submissions for intern:', internId);
        const response = await api.get(`/submissions/my/${internId}`);
        console.log('My submissions response:', response.data);
        const data = response.data?.data;
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('Error fetching my submissions:', error);
        return [];
    }
};

const getAllSubmissions = async (): Promise<Submission[]> => {
    try {
        console.log('Fetching all submissions...');
        const response = await api.get("/submissions");
        console.log('All submissions response:', response.data);
        const data = response.data?.data;
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('Error fetching all submissions:', error);
        return [];
    }
};

const reviewSubmission = async (submissionId: string, status: 'approved' | 'rejected', feedback: string) => {
    try {
        console.log('Reviewing submission:', { submissionId, status, feedback });
        const response = await api.put(`/submissions/${submissionId}`, { status, feedback });
        console.log('Review response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error reviewing submission:', error);
        throw error;
    }
};

export { submitTask, getMySubmissions, getAllSubmissions, reviewSubmission };