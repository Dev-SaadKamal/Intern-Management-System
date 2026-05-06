import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { getAllAssignments } from '../../services/assignService';
import { getAllSubmissions } from '../../services/submissionService';
import { getAllInterns } from '../../services/userService';
import { getAllTasks } from '../../services/taskService';
import { useNavigate } from 'react-router';

interface Stats {
    totalInterns: number;
    pendingInterns: number;
    approvedInterns: number;
    totalTasks: number;
    totalAssignments: number;
    completedAssignments: number;
    pendingSubmissions: number;
    approvedSubmissions: number;
}

function AdminDashboard() {

    const navigate = useNavigate()
    const [stats, setStats] = useState<Stats>({
        totalInterns: 0,
        pendingInterns: 0,
        approvedInterns: 0,
        totalTasks: 0,
        totalAssignments: 0,
        completedAssignments: 0,
        pendingSubmissions: 0,
        approvedSubmissions: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const [interns, tasks, assignments, submissions] = await Promise.all([
                getAllInterns(),
                getAllTasks(),
                getAllAssignments(),
                getAllSubmissions(),
            ]);

            setStats({
                totalInterns: interns.length,
                pendingInterns: interns.filter((i: any) => i.status === 'pending').length,
                approvedInterns: interns.filter((i: any) => i.status === 'approved').length,
                totalTasks: tasks.length,
                totalAssignments: assignments.length,
                completedAssignments: assignments.filter((a: any) => a.status === 'completed').length,
                pendingSubmissions: submissions.filter((s: any) => s.status === 'pending').length,
                approvedSubmissions: submissions.filter((s: any) => s.status === 'approved').length,
            });
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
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
                            <div className="text-xl text-slate-600">Loading dashboard...</div>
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
                        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
                        <p className="text-slate-600">Manage interns, tasks, and submissions</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center">
                                <div className="p-3 bg-blue-100 rounded-full">
                                    <span className="text-2xl">👥</span>
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-sm font-medium text-slate-500">Total Interns</h3>
                                    <p className="text-2xl font-bold text-slate-900">{stats.totalInterns}</p>
                                    <p className="text-xs text-slate-500">{stats.pendingInterns} pending, {stats.approvedInterns} approved</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center">
                                <div className="p-3 bg-green-100 rounded-full">
                                    <span className="text-2xl">📋</span>
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-sm font-medium text-slate-500">Total Tasks</h3>
                                    <p className="text-2xl font-bold text-slate-900">{stats.totalTasks}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center">
                                <div className="p-3 bg-purple-100 rounded-full">
                                    <span className="text-2xl">📌</span>
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-sm font-medium text-slate-500">Assignments</h3>
                                    <p className="text-2xl font-bold text-slate-900">{stats.totalAssignments}</p>
                                    <p className="text-xs text-slate-500">{stats.completedAssignments} completed</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center">
                                <div className="p-3 bg-yellow-100 rounded-full">
                                    <span className="text-2xl">📝</span>
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-sm font-medium text-slate-500">Submissions</h3>
                                    <p className="text-2xl font-bold text-slate-900">{stats.pendingSubmissions}</p>
                                    <p className="text-xs text-slate-500">pending review</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <button className="bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700 transition" onClick={() => { navigate('/create-task') }}>
                                Create New Task
                            </button>
                            <button className="bg-slate-600 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition" onClick={() => { navigate('/intern-list') }}>
                                Assign Tasks
                            </button>
                            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition onClick={() => { navigate('/submissions') }}">
                                Review Submissions
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default AdminDashboard;