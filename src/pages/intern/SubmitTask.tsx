import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { submitTask } from '../../services/submissionService';
import { getMyAssignments, type Assignment } from '../../services/assignService';
import { useAuth } from '../../context/AuthContext';

function SubmitTask() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [selectedTaskId, setSelectedTaskId] = useState('');
    const [selectedTaskTitle, setSelectedTaskTitle] = useState('');
    const [githubLink, setGithubLink] = useState('');
    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [loading, setLoading] = useState(false);
    const [fetchingTasks, setFetchingTasks] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const state = location.state as { taskId?: string; taskTitle?: string };
        if (state?.taskId) {
            setSelectedTaskId(state.taskId);
            setSelectedTaskTitle(state.taskTitle || '');
        }
        fetchMyTasks();
    }, [user?.id]);

    const fetchMyTasks = async () => {
        try {
            setFetchingTasks(true);
            const data = await getMyAssignments(user?.id || '');
            const pendingTasks = (Array.isArray(data) ? data : []).filter(a => a.status === 'pending');
            setAssignments(pendingTasks);
            console.log('Pending tasks:', pendingTasks);
        } catch (err) {
            console.error('Failed to load tasks:', err);
        } finally {
            setFetchingTasks(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedTaskId) {
            setError('Please select a task');
            return;
        }
        if (!githubLink) {
            setError('Please provide a GitHub link');
            return;
        }
        if (!githubLink.includes('github.com')) {
            setError('Please enter a valid GitHub URL');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            console.log('Submitting task:', { taskId: selectedTaskId, githubLink });
            const response = await submitTask(selectedTaskId, githubLink);
            console.log('Submission response:', response);

            if (response.status) {
                setSuccess('Task submitted successfully! Waiting for admin review.');
                setTimeout(() => {
                    navigate('/my-submissions');
                }, 2000);
            } else {
                setError(response.message || 'Failed to submit task');
            }
        } catch (err: any) {
            console.error('Submit error:', err);
            setError(err.response?.data?.message || 'Failed to submit task');
        } finally {
            setLoading(false);
        }
    };

    if (fetchingTasks) {
        return (
            <div className="flex h-screen">
                <Sidebar />
                <div className="flex-1 flex flex-col">
                    <Navbar />
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
                            <div className="text-xl text-slate-600">Loading tasks...</div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar />
                <main className="flex-1 overflow-auto bg-slate-50 p-6">
                    <div className="max-w-2xl mx-auto">
                        <div className="mb-6">
                            <h1 className="text-2xl font-bold text-slate-900">Submit Task</h1>
                            <p className="text-slate-600">Submit your GitHub repository for review</p>
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-4">
                                {success}
                            </div>
                        )}

                        {assignments.length === 0 && !selectedTaskId ? (
                            <div className="bg-white rounded-lg shadow p-12 text-center">
                                <div className="text-5xl mb-4">✅</div>
                                <p className="text-slate-500 text-lg">No pending tasks to submit</p>
                                <p className="text-sm text-slate-400 mt-2">You've completed all your tasks or none have been assigned yet</p>
                                <Link
                                    to="/my-tasks"
                                    className="inline-block mt-4 bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700"
                                >
                                    View My Tasks
                                </Link>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Select Task *</label>
                                    {selectedTaskId ? (
                                        <div className="bg-slate-100 rounded-lg px-3 py-2 text-slate-700">
                                            {selectedTaskTitle}
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setSelectedTaskId('');
                                                    setSelectedTaskTitle('');
                                                }}
                                                className="ml-3 text-red-500 hover:text-red-700 text-sm"
                                            >
                                                Change
                                            </button>
                                        </div>
                                    ) : (
                                        <select
                                            value={selectedTaskId}
                                            onChange={(e) => {
                                                setSelectedTaskId(e.target.value);
                                                const task = assignments.find(a => a.taskId?._id === e.target.value);
                                                setSelectedTaskTitle(task?.taskId?.title || '');
                                            }}
                                            required
                                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                        >
                                            <option value="">Select a task...</option>
                                            {assignments.map((assignment) => (
                                                <option key={assignment._id} value={assignment.taskId?._id}>
                                                    {assignment.taskId?.title} ({assignment.taskId?.field})
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">GitHub Repository Link *</label>
                                    <input
                                        type="url"
                                        value={githubLink}
                                        onChange={(e) => setGithubLink(e.target.value)}
                                        placeholder="https://github.com/username/repository"
                                        required
                                        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    />
                                    <p className="text-xs text-slate-500 mt-1">
                                        Make sure your repository is public or accessible
                                    </p>
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="bg-cyan-600 text-white px-6 py-2 rounded-lg hover:bg-cyan-700 disabled:opacity-50"
                                    >
                                        {loading ? 'Submitting...' : 'Submit Task'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => navigate('/my-tasks')}
                                        className="bg-slate-500 text-white px-6 py-2 rounded-lg hover:bg-slate-600"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default SubmitTask;