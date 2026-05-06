import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { getAllInterns, updateInternStatus } from '../../services/userService';
import { assignTask } from '../../services/assignService';
import { getAllTasks } from '../../services/taskService';

interface Intern {
    _id: string;
    name: string;
    email: string;
    field: string;
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
}

interface Task {
    _id: string;
    title: string;
    field: string;
}

function InternList() {
    const [interns, setInterns] = useState<Intern[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedInterns, setSelectedInterns] = useState<string[]>([]);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [selectedTask, setSelectedTask] = useState('');
    const [assigning, setAssigning] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            setError('');

            console.log('Fetching interns...');
            const internsData = await getAllInterns();
            console.log('Interns data received:', internsData);

            console.log('Fetching tasks...');
            const tasksData = await getAllTasks();
            console.log('Tasks data received:', tasksData);

            setInterns(Array.isArray(internsData) ? internsData : []);
            setTasks(Array.isArray(tasksData) ? tasksData : []);
        } catch (err: any) {
            console.error('Error in fetchData:', err);
            setError(err.message || 'Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (internId: string, status: 'approved' | 'rejected') => {
        try {
            await updateInternStatus(internId, status);
            await fetchData();
        } catch (err: any) {
            setError(err.message || 'Failed to update status');
        }
    };

    const handleAssignTask = async () => {
        if (!selectedTask || selectedInterns.length === 0) {
            setError('Please select a task and at least one intern');
            return;
        }

        try {
            setAssigning(true);
            await assignTask(selectedTask, selectedInterns);
            setShowAssignModal(false);
            setSelectedInterns([]);
            setSelectedTask('');
            alert('Task assigned successfully!');
        } catch (err: any) {
            setError(err.message || 'Failed to assign task');
        } finally {
            setAssigning(false);
        }
    };

    const toggleInternSelection = (internId: string) => {
        setSelectedInterns(prev =>
            prev.includes(internId)
                ? prev.filter(id => id !== internId)
                : [...prev, internId]
        );
    };

    const approvedInterns = interns.filter(i => i.status === 'approved');
    const pendingInterns = interns.filter(i => i.status === 'pending');

    console.log('Approved interns:', approvedInterns);
    console.log('Pending interns:', pendingInterns);

    if (loading) {
        return (
            <div className="flex h-screen">
                <Sidebar />
                <div className="flex-1 flex flex-col">
                    <Navbar />
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
                            <div className="text-xl text-slate-600">Loading interns...</div>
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
                    <div className="mb-6 flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Intern Management</h1>
                            <p className="text-slate-600">Manage intern profiles and assignments</p>
                        </div>
                        {selectedInterns.length > 0 && (
                            <button
                                onClick={() => setShowAssignModal(true)}
                                className="bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700"
                            >
                                Assign Task ({selectedInterns.length})
                            </button>
                        )}
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
                            {error}
                        </div>
                    )}

                    {/* Total Interns Count */}
                    <div className="bg-white rounded-lg shadow p-4 mb-6">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-slate-500">Total Interns</p>
                                <p className="text-2xl font-bold text-slate-900">{interns.length}</p>
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Approved</p>
                                <p className="text-2xl font-bold text-green-600">{approvedInterns.length}</p>
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Pending</p>
                                <p className="text-2xl font-bold text-yellow-600">{pendingInterns.length}</p>
                            </div>
                        </div>
                    </div>

                    {/* Approved Interns */}
                    <div className="mb-8">
                        <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs mr-2">
                                {approvedInterns.length}
                            </span>
                            Approved Interns
                        </h2>
                        {approvedInterns.length === 0 ? (
                            <div className="bg-white rounded-lg shadow p-8 text-center">
                                <p className="text-slate-500">No approved interns yet</p>
                                <p className="text-sm text-slate-400 mt-1">Approve pending intern requests to see them here</p>
                            </div>
                        ) : (
                            <div className="bg-white rounded-lg shadow overflow-hidden">
                                <table className="min-w-full divide-y divide-slate-200">
                                    <thead className="bg-slate-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                                <input
                                                    type="checkbox"
                                                    onChange={(e) => {
                                                        if (e.target.checked) {
                                                            setSelectedInterns(approvedInterns.map(i => i._id));
                                                        } else {
                                                            setSelectedInterns([]);
                                                        }
                                                    }}
                                                    checked={selectedInterns.length === approvedInterns.length && approvedInterns.length > 0}
                                                    className="rounded border-slate-300"
                                                />
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Email</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Field</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-slate-200">
                                        {approvedInterns.map((intern) => (
                                            <tr key={intern._id}>
                                                <td className="px-6 py-4">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedInterns.includes(intern._id)}
                                                        onChange={() => toggleInternSelection(intern._id)}
                                                        className="rounded border-slate-300"
                                                    />
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{intern.name}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{intern.email}</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-800">
                                                        {intern.field || 'Not selected'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                                                        {intern.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                    <button
                                                        onClick={() => handleStatusUpdate(intern._id, 'rejected')}
                                                        className="text-red-600 hover:text-red-800"
                                                    >
                                                        Reject
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    {/* Pending Interns */}
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs mr-2">
                                {pendingInterns.length}
                            </span>
                            Pending Intern Requests
                        </h2>
                        {pendingInterns.length === 0 ? (
                            <div className="bg-white rounded-lg shadow p-8 text-center">
                                <p className="text-slate-500">No pending intern requests</p>
                                <p className="text-sm text-slate-400 mt-1">All caught up!</p>
                            </div>
                        ) : (
                            <div className="bg-white rounded-lg shadow overflow-hidden">
                                <table className="min-w-full divide-y divide-slate-200">
                                    <thead className="bg-slate-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Email</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Registered</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-slate-200">
                                        {pendingInterns.map((intern) => (
                                            <tr key={intern._id}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{intern.name}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{intern.email}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                    {new Date(intern.createdAt).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                                                    <button
                                                        onClick={() => handleStatusUpdate(intern._id, 'approved')}
                                                        className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700"
                                                    >
                                                        Approve
                                                    </button>
                                                    <button
                                                        onClick={() => handleStatusUpdate(intern._id, 'rejected')}
                                                        className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700"
                                                    >
                                                        Reject
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    {/* Assign Task Modal */}
                    {showAssignModal && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                            <div className="bg-white rounded-lg p-6 max-w-md w-full">
                                <h2 className="text-xl font-bold mb-4">Assign Task</h2>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Select Task</label>
                                    <select
                                        value={selectedTask}
                                        onChange={(e) => setSelectedTask(e.target.value)}
                                        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    >
                                        <option value="">Select a task...</option>
                                        {tasks.map(task => (
                                            <option key={task._id} value={task._id}>{task.title} ({task.field})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="mb-4">
                                    <p className="text-sm font-medium text-slate-700 mb-1">Selected Interns ({selectedInterns.length})</p>
                                    <div className="max-h-40 overflow-y-auto border rounded-lg p-2 bg-slate-50">
                                        {selectedInterns.map(id => {
                                            const intern = interns.find(i => i._id === id);
                                            return intern ? (
                                                <div key={id} className="text-sm py-1 px-2 bg-white rounded mb-1">
                                                    {intern.name}
                                                </div>
                                            ) : null;
                                        })}
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        onClick={handleAssignTask}
                                        disabled={assigning}
                                        className="flex-1 bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700 disabled:opacity-50"
                                    >
                                        {assigning ? 'Assigning...' : 'Assign Task'}
                                    </button>
                                    <button
                                        onClick={() => setShowAssignModal(false)}
                                        className="flex-1 bg-slate-500 text-white px-4 py-2 rounded-lg hover:bg-slate-600"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default InternList;