import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { getMySubmissions, type Submission } from '../../services/submissionService';
import { useAuth } from '../../context/AuthContext';

function MySubmissions() {
    const { user } = useAuth();
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (user?.id) {
            fetchMySubmissions();
        }
    }, [user?.id]);

    const fetchMySubmissions = async () => {
        try {
            setLoading(true);
            const data = await getMySubmissions(user?.id || '');
            setSubmissions(Array.isArray(data) ? data : []);
        } catch (err: any) {
            setError(err.message || 'Failed to load submissions');
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved':
                return 'bg-green-100 text-green-800';
            case 'rejected':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-yellow-100 text-yellow-800';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'approved':
                return '✅';
            case 'rejected':
                return '❌';
            default:
                return '⏳';
        }
    };

    if (loading) {
        return (
            <div className="flex h-screen">
                <Sidebar />
                <div className="flex-1 flex flex-col">
                    <Navbar />
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
                            <div className="text-xl text-slate-600">Loading submissions...</div>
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
                        <h1 className="text-2xl font-bold text-slate-900">My Submissions</h1>
                        <p className="text-slate-600">Track your task submissions and feedback</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
                            {error}
                        </div>
                    )}

                    {submissions.length === 0 ? (
                        <div className="bg-white rounded-lg shadow p-12 text-center">
                            <div className="text-5xl mb-4">📭</div>
                            <p className="text-slate-500 text-lg">No submissions yet</p>
                            <p className="text-sm text-slate-400 mt-2">Start submitting your assigned tasks</p>
                            <Link
                                to="/my-tasks"
                                className="inline-block mt-4 bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700"
                            >
                                View My Tasks
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {submissions.map((submission) => (
                                <div key={submission._id} className="bg-white rounded-lg shadow p-6 hover:shadow-md transition">
                                    <div className="flex justify-between items-start mb-4 flex-wrap gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="w-10 h-10 bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center text-white">
                                                    📝
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-semibold text-slate-900">
                                                        {submission.taskId?.title || 'Unknown Task'}
                                                    </h3>
                                                    <p className="text-sm text-slate-500">
                                                        Submitted: {new Date(submission.createdAt).toLocaleDateString()}
                                                    </p>
                                                </div>
                                            </div>
                                            <p className="text-slate-600 mt-2 ml-13">{submission.taskId?.description}</p>
                                            <a
                                                href={submission.githubLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 text-cyan-600 hover:text-cyan-700 text-sm mt-2 ml-13"
                                            >
                                                🔗 View GitHub Submission →
                                            </a>
                                        </div>
                                        <div className="flex flex-col items-end gap-2">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(submission.status)}`}>
                                                {getStatusIcon(submission.status)} {submission.status}
                                            </span>
                                        </div>
                                    </div>

                                    {submission.feedback && (
                                        <div className="mt-4 p-3 bg-slate-50 rounded-lg ml-13">
                                            <p className="text-sm font-medium text-slate-700 mb-1">Feedback:</p>
                                            <p className="text-sm text-slate-600">{submission.feedback}</p>
                                        </div>
                                    )}

                                    {submission.status === 'rejected' && (
                                        <div className="mt-4 ml-13">
                                            <Link
                                                to="/submit-task"
                                                state={{ taskId: submission.taskId?._id, taskTitle: submission.taskId?.title }}
                                                className="inline-flex items-center gap-1 bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700 text-sm"
                                            >
                                                🔄 Resubmit Task
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default MySubmissions;