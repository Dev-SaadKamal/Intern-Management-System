import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { role, isAuthenticated } = useAuth();
    const location = useLocation();

    // Don't render sidebar if not authenticated
    if (!isAuthenticated) {
        return null;
    }

    const isActive = (path: string) => location.pathname === path;


    const adminLinks = [
        { path: '/admin-dashboard', label: 'Dashboard', icon: '📊' },
        { path: '/create-task', label: 'Create Task', icon: '➕' },
        { path: '/task-list', label: 'Task List', icon: '📋' },
        { path: '/intern-list', label: 'Intern List', icon: '👥' },
        { path: '/intern-requests', label: 'Intern Requests', icon: '📋' },
        { path: '/submissions', label: 'Submissions', icon: '📝' },
    ];

    const internLinks = [
        { path: '/intern-dashboard', label: 'Dashboard', icon: '🏠' },
        { path: '/my-tasks', label: 'My Tasks', icon: '📋' },
        { path: '/my-submissions', label: 'My Submissions', icon: '📤' },
        { path: '/submit-task', label: 'Submit Task', icon: '📤' },
        { path: '/select-field', label: 'Select Field', icon: '🎯' },
    ];

    const links = role === 'admin' ? adminLinks : internLinks;

    return (
        <div className="w-64 bg-slate-800 text-white h-full flex flex-col">
            <div className="p-4 border-b border-slate-700">
                <h2 className="text-lg font-semibold text-cyan-400">
                    {role === 'admin' ? 'Admin Panel' : 'Intern Portal'}
                </h2>
                <p className="text-sm text-slate-400 capitalize">{role} Dashboard</p>
            </div>

            <nav className="flex-1 p-4">
                <ul className="space-y-2">
                    {links.map((link) => (
                        <li key={link.path}>
                            <Link
                                to={link.path}
                                className={`flex items-center px-4 py-3 rounded-lg transition-colors ${isActive(link.path)
                                    ? 'bg-cyan-600 text-white'
                                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                                    }`}
                            >
                                <span className="mr-3 text-lg">{link.icon}</span>
                                <span className="font-medium">{link.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="p-4 border-t border-slate-700">
                <div className="text-xs text-slate-500">
                    Internship Management System
                </div>
            </div>
        </div>
    );
};

export default Sidebar;