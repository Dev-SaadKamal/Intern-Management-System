import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { getAllSubmissions, reviewSubmission, type Submission } from '../../services/submissionService';

function Submissions() {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [reviewing, setReviewing] = useState<string | null>(null);
    const [debugInfo, setDebugInfo] = useState<string>('');

    useEffect(() => {
        fetchSubmissions();
    }, []);

    const fetchSubmissions = async () => {
        try {
            setLoading(true);
            setError('');
            console.log('Fetching submissions...');

            const data = await getAllSubmissions();
            console.log('Raw submissions data:', data);

            setSubmissions(Array.isArray(data) ? data : []);
            setDebugInfo(`Found ${Array.isArray(data) ? data.length : 0} submissions`);
        } catch (err: any) {
            console.error('Error fetching submissions:', err);
            setError(err.message || 'Failed to load submissions');
            setDebugInfo(`Error: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleReview = async (submissionId: string, status: 'approved' | 'rejected', feedback: string) => {
        try {
            setReviewing(submissionId);
            await reviewSubmission(submissionId, status, feedback);
            await fetchSubmissions();
        } catch (err: any) {
            setError(err.message || 'Failed to review submission');
        } finally {
            setReviewing(null);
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
                        <h1 className="text-2xl font-bold text-slate-900">Task Submissions</h1>
                        <p className="text-slate-600">Review intern submissions and provide feedback</p>
                    </div>

                    {/* Debug Info - Remove after testing */}
                    <div className="bg-gray-100 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg mb-4 text-sm">
                        <strong>Debug:</strong> {debugInfo}
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
                            {error}
                            <button
                                onClick={fetchSubmissions}
                                className="ml-3 text-red-600 underline hover:text-red-800"
                            >
                                Retry
                            </button>
                        </div>
                    )}

                    {submissions.length === 0 && !error ? (
                        <div className="bg-white rounded-lg shadow p-12 text-center">
                            <div className="text-5xl mb-4">📭</div>
                            <p className="text-slate-500 text-lg">No submissions yet</p>
                            <p className="text-sm text-slate-400 mt-2">Submissions will appear here once interns submit their work</p>
                            <button
                                onClick={fetchSubmissions}
                                className="mt-4 bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700"
                            >
                                Refresh
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="mb-4 flex justify-between items-center">
                                <p className="text-sm text-slate-500">
                                    Total: {submissions.length} submissions
                                </p>
                                <button
                                    onClick={fetchSubmissions}
                                    className="text-sm text-cyan-600 hover:text-cyan-700"
                                >
                                    Refresh ↻
                                </button>
                            </div>

                            <div className="space-y-4">
                                {submissions.map((submission) => (
                                    <div key={submission._id} className="bg-white rounded-lg shadow p-6">
                                        <div className="flex justify-between items-start mb-4 flex-wrap gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <div className="w-10 h-10 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                                                        {submission.internId?.name?.charAt(0).toUpperCase() || 'I'}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg font-semibold text-slate-900">
                                                            {submission.taskId?.title || 'Unknown Task'}
                                                        </h3>
                                                        <p className="text-sm text-slate-500">
                                                            Intern: {submission.internId?.name || 'Unknown'} ({submission.internId?.email || 'No email'})
                                                        </p>
                                                    </div>
                                                </div>
                                                <p className="text-slate-700 mt-2 ml-13">{submission.taskId?.description}</p>
                                                <a
                                                    href={submission.githubLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1 text-cyan-600 hover:text-cyan-700 text-sm mt-2 ml-13"
                                                >
                                                    🔗 View GitHub Submission →
                                                </a>
                                                <p className="text-xs text-slate-400 mt-2 ml-13">
                                                    Submitted: {new Date(submission.createdAt).toLocaleString()}
                                                </p>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${submission.status === 'approved'
                                                    ? 'bg-green-100 text-green-800'
                                                    : submission.status === 'rejected'
                                                        ? 'bg-red-100 text-red-800'
                                                        : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {submission.status}
                                            </span>
                                        </div>

                                        {submission.status === 'pending' && (
                                            <ReviewForm
                                                onSubmit={(status, feedback) => handleReview(submission._id, status, feedback)}
                                                isSubmitting={reviewing === submission._id}
                                            />
                                        )}

                                        {submission.feedback && (
                                            <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                                                <p className="text-sm font-medium text-slate-700 mb-1">Feedback:</p>
                                                <p className="text-sm text-slate-600">{submission.feedback}</p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </main>
            </div>
        </div>
    );
}

const ReviewForm = ({ onSubmit, isSubmitting }: { onSubmit: (status: 'approved' | 'rejected', feedback: string) => void; isSubmitting: boolean }) => {
    const [feedback, setFeedback] = useState('');
    const [status, setStatus] = useState<'approved' | 'rejected'>('approved');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(status, feedback);
        setFeedback('');
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4 border-t pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Decision</label>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value as 'approved' | 'rejected')}
                        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    >
                        <option value="approved">✅ Approve</option>
                        <option value="rejected">❌ Reject</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Feedback</label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                            placeholder="Provide feedback to the intern..."
                            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700 disabled:opacity-50"
                        >
                            {isSubmitting ? '...' : 'Submit'}
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default Submissions;