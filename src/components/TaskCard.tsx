import { useState } from 'react';
import { updateTask, deleteTask } from '../services/taskService';

interface Task {
    _id: string;
    title: string;
    description: string;
    field: string;
    deadline: string;
    createdAt: string;
    updatedAt: string;
}

interface TaskCardProps {
    task: Task;
    onTaskUpdated: () => void;
    onTaskDeleted: () => void;
}

function TaskCard({ task, onTaskUpdated, onTaskDeleted }: TaskCardProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [editForm, setEditForm] = useState({
        title: task.title,
        description: task.description,
        field: task.field,
        deadline: task.deadline ? new Date(task.deadline).toISOString().slice(0, 16) : '',
    });

    const getFieldColor = (field: string) => {
        switch (field) {
            case 'frontend': return 'bg-blue-100 text-blue-800';
            case 'backend': return 'bg-purple-100 text-purple-800';
            case 'fullstack': return 'bg-green-100 text-green-800';
            case 'design': return 'bg-orange-100 text-orange-800';
            default: return 'bg-slate-100 text-slate-800';
        }
    };

    const getFieldIcon = (field: string) => {
        switch (field) {
            case 'frontend': return '🎨';
            case 'backend': return '⚙️';
            case 'fullstack': return '🌐';
            case 'design': return '🎯';
            default: return '📋';
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await updateTask(
                task._id,
                editForm.title,
                editForm.description,
                editForm.field,
                editForm.deadline
            );
            setIsEditing(false);
            onTaskUpdated();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to update task');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        setLoading(true);
        try {
            await deleteTask(task._id);
            setShowDeleteConfirm(false);
            onTaskDeleted();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to delete task');
            setLoading(false);
        }
    };

    const isDeadlinePassed = task.deadline && new Date(task.deadline) < new Date();

    if (isEditing) {
        return (
            <div className="bg-white rounded-lg shadow p-6 border-2 border-cyan-500">
                <form onSubmit={handleUpdate}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Task Title *</label>
                        <input
                            type="text"
                            value={editForm.title}
                            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                            required
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                        <textarea
                            value={editForm.description}
                            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                            rows={3}
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Field *</label>
                        <select
                            value={editForm.field}
                            onChange={(e) => setEditForm({ ...editForm, field: e.target.value })}
                            required
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        >
                            <option value="frontend">Frontend Development</option>
                            <option value="backend">Backend Development</option>
                            <option value="fullstack">Full Stack Development</option>
                            <option value="design">UI/UX Design</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Deadline *</label>
                        <input
                            type="datetime-local"
                            value={editForm.deadline}
                            onChange={(e) => setEditForm({ ...editForm, deadline: e.target.value })}
                            required
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                    </div>

                    {error && (
                        <div className="mb-4 text-red-600 text-sm">{error}</div>
                    )}

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700 disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsEditing(false)}
                            className="bg-slate-500 text-white px-4 py-2 rounded-lg hover:bg-slate-600"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        );
    }

    if (showDeleteConfirm) {
        return (
            <div className="bg-white rounded-lg shadow p-6 border-2 border-red-500">
                <div className="text-center">
                    <div className="text-5xl mb-4">⚠️</div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Delete Task?</h3>
                    <p className="text-slate-600 mb-4">
                        Are you sure you want to delete "{task.title}"?<br />
                        This will also delete all assignments and submissions for this task.
                    </p>
                    {error && (
                        <div className="mb-4 text-red-600 text-sm">{error}</div>
                    )}
                    <div className="flex gap-3 justify-center">
                        <button
                            onClick={handleDelete}
                            disabled={loading}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
                        >
                            {loading ? 'Deleting...' : 'Yes, Delete'}
                        </button>
                        <button
                            onClick={() => setShowDeleteConfirm(false)}
                            className="bg-slate-500 text-white px-4 py-2 rounded-lg hover:bg-slate-600"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-all duration-200">
            <div className="flex justify-between items-start">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${getFieldColor(task.field)}`}>
                            {getFieldIcon(task.field)}
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-slate-900">{task.title}</h3>
                            <div className="flex items-center gap-2 mt-1 flex-wrap">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getFieldColor(task.field)}`}>
                                    {task.field}
                                </span>
                                {task.deadline && (
                                    <span className={`text-xs flex items-center gap-1 ${isDeadlinePassed ? 'text-red-600' : 'text-slate-500'}`}>
                                        {isDeadlinePassed ? '⚠️' : '⏰'} Deadline: {new Date(task.deadline).toLocaleDateString()}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    {task.description && (
                        <p className="text-slate-600 mt-2 ml-13 line-clamp-2">{task.description}</p>
                    )}

                    <div className="flex items-center gap-4 mt-3 ml-13">
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                            📅 Created: {new Date(task.createdAt).toLocaleDateString()}
                        </span>
                        {task.updatedAt !== task.createdAt && (
                            <span className="text-xs text-slate-400 flex items-center gap-1">
                                ✏️ Updated: {new Date(task.updatedAt).toLocaleDateString()}
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex gap-2 ml-4">
                    <button
                        onClick={() => setIsEditing(true)}
                        className="bg-yellow-500 text-white px-3 py-2 rounded-lg hover:bg-yellow-600 transition text-sm flex items-center gap-1"
                        title="Edit Task"
                    >
                        ✏️ Edit
                    </button>
                    <button
                        onClick={() => setShowDeleteConfirm(true)}
                        className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition text-sm flex items-center gap-1"
                        title="Delete Task"
                    >
                        🗑️ Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TaskCard;