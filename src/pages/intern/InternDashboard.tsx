import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { getMyAssignments } from '../../services/assignService';
import { getMySubmissions } from '../../services/submissionService';
import { useAuth } from '../../context/AuthContext';

interface Assignment {
    _id: string;
    taskId: {
        _id: string;
        title: string;
        description: string;
        deadline?: string;
        field?: string;
    };
    status: 'pending' | 'completed';
    createdAt: string;
}

interface Submission {
    _id: string;
    taskId?: {
        _id: string;
        title: string;
        description: string;
    };
    githubLink: string;
    status: 'pending' | 'approved' | 'rejected';
    feedback?: string;
    createdAt: string;
}

function InternDashboard() {
    const { user } = useAuth();
    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (user?.id) {
            fetchData();
        }
    }, [user?.id]);

    const fetchData = async () => {
        try {
            setLoading(true);
            setError('');

            const [assignmentsRes, submissionsRes] = await Promise.all([
                getMyAssignments(user?.id || ''),
                getMySubmissions(user?.id || '')
            ]);

            setAssignments(assignmentsRes || []);
            setSubmissions(submissionsRes || []);
        } catch (err: any) {
            console.error('Dashboard fetch error:', err);
            setError(err?.response?.data?.message || err?.message || 'Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    const pendingTasks = assignments.filter(a => a.status === 'pending');
    const completedTasks = assignments.filter(a => a.status === 'completed');
    const recentSubmissions = submissions.slice(0, 5);

    if (loading) {
        return (
            <div className="flex h-screen">
                <Sidebar />
                <div className="flex-1 flex flex-col">
                    <Navbar />
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
                            <div className="text-xl text-slate-600">Loading dashboard...</div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex h-screen">
                <Sidebar />
                <div className="flex-1 flex flex-col">
                    <Navbar />
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-red-500 text-xl mb-4">⚠️ {error}</div>
                            <button
                                onClick={() => fetchData()}
                                className="bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700"
                            >
                                Try Again
                            </button>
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
                        <h1 className="text-2xl font-bold text-slate-900">Intern Dashboard</h1>
                        <p className="text-slate-600">Welcome back, {user?.name}!</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-500 mb-1">Pending Tasks</p>
                                    <p className="text-3xl font-bold text-slate-900">{pendingTasks.length}</p>
                                </div>
                                <div className="p-3 bg-yellow-100 rounded-full">
                                    <span className="text-2xl">⏳</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-500 mb-1">Completed Tasks</p>
                                    <p className="text-3xl font-bold text-slate-900">{completedTasks.length}</p>
                                </div>
                                <div className="p-3 bg-green-100 rounded-full">
                                    <span className="text-2xl">✅</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-500 mb-1">Total Submissions</p>
                                    <p className="text-3xl font-bold text-slate-900">{submissions.length}</p>
                                </div>
                                <div className="p-3 bg-blue-100 rounded-full">
                                    <span className="text-2xl">📤</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-500 mb-1">Completion Rate</p>
                                    <p className="text-3xl font-bold text-slate-900">
                                        {assignments.length === 0 ? '0' : Math.round((completedTasks.length / assignments.length) * 100)}%
                                    </p>
                                </div>
                                <div className="p-3 bg-purple-100 rounded-full">
                                    <span className="text-2xl">📊</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white rounded-lg shadow">
                            <div className="p-6 border-b flex justify-between items-center">
                                <h2 className="text-xl font-semibold text-slate-900">Pending Tasks</h2>
                                {pendingTasks.length > 0 && (
                                    <Link to="/my-tasks" className="text-sm text-cyan-600 hover:text-cyan-700">
                                        View all →
                                    </Link>
                                )}
                            </div>
                            <div className="p-6">
                                {pendingTasks.length === 0 ? (
                                    <div className="text-center py-8">
                                        <p className="text-slate-500">No pending tasks</p>
                                        <p className="text-sm text-slate-400 mt-1">Great job! Keep it up!</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {pendingTasks.slice(0, 3).map((assignment) => (
                                            <div key={assignment._id} className="border rounded-lg p-4 hover:shadow-md transition">
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <h3 className="font-semibold text-slate-900">{assignment.taskId.title}</h3>
                                                        <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                                                            {assignment.taskId.description}
                                                        </p>
                                                        {assignment.taskId.deadline && (
                                                            <p className="text-xs text-red-600 mt-2">
                                                                Due: {new Date(assignment.taskId.deadline).toLocaleDateString()}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <Link
                                                        to="/submit-task"
                                                        state={{ taskId: assignment.taskId._id, taskTitle: assignment.taskId.title }}
                                                        className="ml-4 bg-cyan-600 text-white px-3 py-1 rounded text-sm hover:bg-cyan-700 whitespace-nowrap"
                                                    >
                                                        Submit
                                                    </Link>
                                                </div>
                                            </div>
                                        ))}
                                        {pendingTasks.length > 3 && (
                                            <p className="text-center text-sm text-slate-500">
                                                +{pendingTasks.length - 3} more tasks
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow">
                            <div className="p-6 border-b flex justify-between items-center">
                                <h2 className="text-xl font-semibold text-slate-900">Recent Submissions</h2>
                                {submissions.length > 0 && (
                                    <Link to="/my-submissions" className="text-sm text-cyan-600 hover:text-cyan-700">
                                        View all →
                                    </Link>
                                )}
                            </div>
                            <div className="p-6">
                                {recentSubmissions.length === 0 ? (
                                    <div className="text-center py-8">
                                        <p className="text-slate-500">No submissions yet</p>
                                        <p className="text-sm text-slate-400 mt-1">Start submitting your tasks!</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {recentSubmissions.map((submission) => (
                                            <div key={submission._id} className="border rounded-lg p-4">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h3 className="font-semibold text-slate-900">
                                                            {submission.taskId?.title || 'Unknown Task'}
                                                        </h3>
                                                        <p className="text-xs text-slate-500 mt-1">
                                                            {new Date(submission.createdAt).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${submission.status === 'approved'
                                                            ? 'bg-green-100 text-green-800'
                                                            : submission.status === 'rejected'
                                                                ? 'bg-red-100 text-red-800'
                                                                : 'bg-yellow-100 text-yellow-800'
                                                        }`}>
                                                        {submission.status}
                                                    </span>
                                                </div>
                                                {submission.feedback && (
                                                    <p className="text-sm text-slate-600 mt-2 pt-2 border-t">
                                                        <span className="font-medium">Feedback:</span> {submission.feedback}
                                                    </p>
                                                )}
                                                {submission.status === 'rejected' && (
                                                    <Link
                                                        to="/submit-task"
                                                        state={{ taskId: submission.taskId?._id, taskTitle: submission.taskId?.title }}
                                                        className="inline-block mt-2 text-sm text-cyan-600 hover:text-cyan-700"
                                                    >
                                                        Resubmit →
                                                    </Link>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 bg-white rounded-lg shadow p-6">
                        <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <Link to="/my-tasks" className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition">
                                <span className="text-2xl">📋</span>
                                <span className="font-medium">View My Tasks</span>
                            </Link>
                            <Link to="/submit-task" className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition">
                                <span className="text-2xl">📤</span>
                                <span className="font-medium">Submit Task</span>
                            </Link>
                            <Link to="/my-submissions" className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition">
                                <span className="text-2xl">📝</span>
                                <span className="font-medium">My Submissions</span>
                            </Link>
                            <Link to="/select-field" className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition">
                                <span className="text-2xl">🎯</span>
                                <span className="font-medium">Update Field</span>
                            </Link>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default InternDashboard;