import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { getAllInterns, updateInternStatus } from '../../services/userService';

interface Intern {
    _id: string;
    name: string;
    email: string;
    field: string;
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
}

function InternRequests() {
    const [interns, setInterns] = useState<Intern[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchPendingInterns();
    }, []);

    const fetchPendingInterns = async () => {
        try {
            setLoading(true);
            setError('');
            const data = await getAllInterns();
            const internsArray = Array.isArray(data) ? data : [];
            const pendingInterns = internsArray.filter((i: Intern) => i?.status === 'pending');
            setInterns(pendingInterns);
        } catch (err: any) {
            console.error('Error fetching interns:', err);
            setError(err?.response?.data?.message || err?.message || 'Failed to load interns');
            setInterns([]);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (internId: string, status: 'approved' | 'rejected') => {
        try {
            setError('');
            await updateInternStatus(internId, status);
            await fetchPendingInterns();
        } catch (err: any) {
            console.error('Error updating status:', err);
            setError(err?.response?.data?.message || err?.message || 'Failed to update status');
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
                            <div className="text-xl text-slate-600">Loading requests...</div>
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
                        <h1 className="text-2xl font-bold text-slate-900">Intern Requests</h1>
                        <p className="text-slate-600">Review and approve intern registration requests</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
                            {error}
                        </div>
                    )}

                    {interns.length === 0 ? (
                        <div className="bg-white rounded-lg shadow p-12 text-center">
                            <div className="text-5xl mb-4">✅</div>
                            <p className="text-slate-500 text-lg">No pending intern requests</p>
                            <p className="text-slate-400 text-sm mt-2">All caught up! Great job!</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {interns.map((intern) => (
                                <div key={intern._id} className="bg-white rounded-lg shadow p-6 hover:shadow-md transition">
                                    <div className="flex justify-between items-start flex-wrap gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="w-10 h-10 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                                                    {intern.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-semibold text-slate-900">{intern.name}</h3>
                                                    <p className="text-slate-500">{intern.email}</p>
                                                </div>
                                            </div>
                                            {intern.field && (
                                                <div className="ml-13 mt-2">
                                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                                        📍 {intern.field}
                                                    </span>
                                                </div>
                                            )}
                                            <p className="text-xs text-slate-400 mt-2">
                                                Registered: {new Date(intern.createdAt).toLocaleDateString()} at {new Date(intern.createdAt).toLocaleTimeString()}
                                            </p>
                                        </div>
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => handleStatusUpdate(intern._id, 'approved')}
                                                className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition font-medium flex items-center gap-2"
                                            >
                                                <span>✓</span> Approve
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(intern._id, 'rejected')}
                                                className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition font-medium flex items-center gap-2"
                                            >
                                                <span>✗</span> Reject
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default InternRequests;