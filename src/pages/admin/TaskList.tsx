import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import TaskCard from '../../components/TaskCard';
import { getAllTasks } from '../../services/taskService';

interface Task {
    _id: string;
    title: string;
    description: string;
    field: string;
    deadline: string;
    createdAt: string;
    updatedAt: string;
}

function TaskList() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [filterField, setFilterField] = useState('all');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const data = await getAllTasks();
            setTasks(Array.isArray(data) ? data : []);
        } catch (err: any) {
            setError(err.message || 'Failed to load tasks');
        } finally {
            setLoading(false);
        }
    };

    const handleTaskUpdated = () => {
        fetchTasks();
    };

    const handleTaskDeleted = () => {
        fetchTasks();
    };

    // Filter tasks based on search and field filter
    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            task.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesField = filterField === 'all' || task.field === filterField;
        return matchesSearch && matchesField;
    });

    const getFieldCount = (field: string) => {
        if (field === 'all') return tasks.length;
        return tasks.filter(t => t.field === field).length;
    };

    if (loading && tasks.length === 0) {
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
                    {/* Header */}
                    <div className="mb-6">
                        <div className="flex justify-between items-center mb-4">
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900">Task Management</h1>
                                <p className="text-slate-600">View, edit, and delete all tasks</p>
                            </div>
                            <Link
                                to="/create-task"
                                className="bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700 flex items-center gap-2"
                            >
                                <span>➕</span> Create New Task
                            </Link>
                        </div>

                        {/* Search and Filter Bar */}
                        <div className="bg-white rounded-lg shadow p-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Search Tasks</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2 text-slate-400">🔍</span>
                                        <input
                                            type="text"
                                            placeholder="Search by title or description..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Filter by Field</label>
                                    <select
                                        value={filterField}
                                        onChange={(e) => setFilterField(e.target.value)}
                                        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    >
                                        <option value="all">All Fields ({getFieldCount('all')})</option>
                                        <option value="frontend">Frontend ({getFieldCount('frontend')})</option>
                                        <option value="backend">Backend ({getFieldCount('backend')})</option>
                                        <option value="fullstack">Full Stack ({getFieldCount('fullstack')})</option>
                                        <option value="design">Design ({getFieldCount('design')})</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
                            {error}
                        </div>
                    )}

                    {/* Tasks Grid */}
                    {filteredTasks.length === 0 ? (
                        <div className="bg-white rounded-lg shadow p-12 text-center">
                            <div className="text-5xl mb-4">📋</div>
                            <p className="text-slate-500 text-lg">No tasks found</p>
                            <p className="text-sm text-slate-400 mt-2">
                                {searchTerm || filterField !== 'all'
                                    ? 'Try changing your search or filter criteria'
                                    : 'Create your first task to get started'}
                            </p>
                            {(searchTerm || filterField !== 'all') && (
                                <button
                                    onClick={() => {
                                        setSearchTerm('');
                                        setFilterField('all');
                                    }}
                                    className="inline-block mt-4 bg-slate-500 text-white px-4 py-2 rounded-lg hover:bg-slate-600"
                                >
                                    Clear Filters
                                </button>
                            )}
                            {!searchTerm && filterField === 'all' && tasks.length === 0 && (
                                <Link
                                    to="/create-task"
                                    className="inline-block mt-4 bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700"
                                >
                                    Create Task
                                </Link>
                            )}
                        </div>
                    ) : (
                        <>
                            {/* Stats Summary */}
                            <div className="mb-4 flex justify-between items-center">
                                <p className="text-sm text-slate-500">
                                    Showing {filteredTasks.length} of {tasks.length} tasks
                                </p>
                                <button
                                    onClick={() => {
                                        setSearchTerm('');
                                        setFilterField('all');
                                    }}
                                    className="text-sm text-cyan-600 hover:text-cyan-700"
                                >
                                    Clear All Filters
                                </button>
                            </div>

                            {/* Tasks Cards Grid */}
                            <div className="grid grid-cols-1 gap-4">
                                {filteredTasks.map((task) => (
                                    <TaskCard
                                        key={task._id}
                                        task={task}
                                        onTaskUpdated={handleTaskUpdated}
                                        onTaskDeleted={handleTaskDeleted}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </main>
            </div>
        </div>
    );
}

export default TaskList;