import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { getMyAssignments, type Assignment } from '../../services/assignService';
import { useAuth } from '../../context/AuthContext';

function MyTasks() {
    const { user } = useAuth();
    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (user?.id) {
            fetchMyTasks();
        }
    }, [user?.id]);

    const fetchMyTasks = async () => {
        try {
            setLoading(true);
            const data = await getMyAssignments(user?.id || '');
            setAssignments(Array.isArray(data) ? data : []);
        } catch (err: any) {
            setError(err.message || 'Failed to load tasks');
        } finally {
            setLoading(false);
        }
    };

    const pendingTasks = assignments.filter(a => a?.status === 'pending');
    const completedTasks = assignments.filter(a => a?.status === 'completed');

    if (loading) {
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
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-slate-900">My Tasks</h1>
                        <p className="text-slate-600">View all tasks assigned to you</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
                            {error}
                        </div>
                    )}

                    {/* Pending Tasks */}
                    <div className="mb-8">
                        <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs mr-2">
                                {pendingTasks.length}
                            </span>
                            Pending Tasks
                        </h2>
                        <div className="space-y-4">
                            {pendingTasks.length === 0 ? (
                                <div className="bg-white rounded-lg shadow p-6 text-center">
                                    <p className="text-slate-500">No pending tasks</p>
                                    <p className="text-sm text-slate-400 mt-1">Great job! Keep it up!</p>
                                </div>
                            ) : (
                                pendingTasks.map((assignment) => (
                                    <div key={assignment._id} className="bg-white rounded-lg shadow p-6 hover:shadow-md transition">
                                        <div className="flex justify-between items-start flex-wrap gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <div className="w-10 h-10 bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center text-white">
                                                        📋
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg font-semibold text-slate-900">{assignment.taskId?.title}</h3>
                                                        <p className="text-sm text-slate-500">
                                                            Field: {assignment.taskId?.field}
                                                        </p>
                                                    </div>
                                                </div>
                                                <p className="text-slate-600 mt-2 ml-13">{assignment.taskId?.description}</p>
                                                {assignment.taskId?.deadline && (
                                                    <p className="text-sm text-red-600 mt-2 ml-13">
                                                        ⏰ Deadline: {new Date(assignment.taskId.deadline).toLocaleDateString()}
                                                    </p>
                                                )}
                                            </div>
                                            <Link
                                                to="/submit-task"
                                                state={{ taskId: assignment.taskId?._id, taskTitle: assignment.taskId?.title }}
                                                className="bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700 transition whitespace-nowrap"
                                            >
                                                Submit Task
                                            </Link>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Completed Tasks */}
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs mr-2">
                                {completedTasks.length}
                            </span>
                            Completed Tasks
                        </h2>
                        <div className="space-y-4">
                            {completedTasks.length === 0 ? (
                                <div className="bg-white rounded-lg shadow p-6 text-center">
                                    <p className="text-slate-500">No completed tasks yet</p>
                                </div>
                            ) : (
                                completedTasks.map((assignment) => (
                                    <div key={assignment._id} className="bg-white rounded-lg shadow p-6 opacity-75">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                                ✅
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-semibold text-slate-900">{assignment.taskId?.title}</h3>
                                                <p className="text-sm text-green-600">✓ Completed</p>
                                            </div>
                                        </div>
                                        <p className="text-slate-600 mt-2 ml-13">{assignment.taskId?.description}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default MyTasks;