import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
    const { isAuthenticated, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            if (user?.role === 'admin') {
                navigate('/admin-dashboard');
            } else if (user?.role === 'intern') {
                navigate('/intern-dashboard');
            }
        }
    }, [isAuthenticated, user, navigate]);

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-100">
            {/* Navigation Bar */}
            <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-slate-200">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                                <span className="text-white text-xl font-bold">IM</span>
                            </div>
                            <span className="text-xl font-bold text-slate-800">InternHub</span>
                        </div>
                        <div className="space-x-4">
                            <button
                                onClick={() => navigate('/login')}
                                className="px-5 py-2 text-slate-600 hover:text-slate-800 font-medium transition"
                            >
                                Login
                            </button>
                            <button
                                onClick={() => navigate('/register')}
                                className="px-5 py-2 bg-linear-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-700 hover:to-blue-700 transition shadow-md hover:shadow-lg"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="container mx-auto px-6 py-20 lg:py-28">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="inline-flex items-center px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm mb-6">
                            <span className="mr-2">✨</span>
                            Intern Management System
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                            Manage Interns{' '}
                            <span className="bg-linear-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                                Effortlessly
                            </span>
                        </h1>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            Streamline task assignments, track submissions, and monitor intern progress
                            all in one place. Perfect for companies and organizations managing internship programs.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button
                                onClick={() => navigate('/register')}
                                className="px-8 py-3 bg-linear-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-700 hover:to-blue-700 transition shadow-lg hover:shadow-xl text-lg font-semibold"
                            >
                                Start Free Trial
                            </button>
                            <button
                                onClick={() => navigate('/login')}
                                className="px-8 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:border-cyan-600 hover:text-cyan-600 transition text-lg font-semibold"
                            >
                                Sign In
                            </button>
                        </div>
                        <div className="flex items-center gap-8 mt-8 pt-4">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-10 h-10 rounded-full bg-linear-to-r from-cyan-400 to-blue-400 border-2 border-white flex items-center justify-center text-white text-sm font-bold">
                                        {String.fromCharCode(64 + i)}
                                    </div>
                                ))}
                            </div>
                            <div className="text-sm text-slate-500">
                                <span className="font-bold text-slate-700">500+</span> active interns
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-linear-to-r from-cyan-500 to-blue-500 rounded-2xl blur-3xl opacity-20"></div>
                        <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
                            <div className="bg-slate-800 px-4 py-3 flex items-center space-x-2">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <div className="text-slate-400 text-sm ml-4">dashboard-preview</div>
                            </div>
                            <img
                                src="https://placehold.co/600x400/1e293b/ffffff?text=Dashboard+Preview"
                                alt="Dashboard Preview"
                                className="w-full h-auto"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="bg-white py-20">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                            Everything You Need
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Powerful features to manage your internship program efficiently
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition">
                            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-2xl">📋</span>
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-2">Task Management</h3>
                            <p className="text-slate-600">Create and assign tasks to interns with deadlines and field specifications.</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition">
                            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-2xl">📝</span>
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-2">Submission Tracking</h3>
                            <p className="text-slate-600">Interns submit GitHub links, admins review and provide feedback.</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition">
                            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-2xl">👥</span>
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-2">Intern Management</h3>
                            <p className="text-slate-600">Approve/reject intern registrations and manage their profiles.</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition">
                            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-2xl">🎯</span>
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-2">Field Selection</h3>
                            <p className="text-slate-600">Interns choose their specialization for targeted task assignments.</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition">
                            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-2xl">📊</span>
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-2">Analytics Dashboard</h3>
                            <p className="text-slate-600">Track progress, completion rates, and intern performance.</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition">
                            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-2xl">🔒</span>
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-2">Secure Authentication</h3>
                            <p className="text-slate-600">JWT-based authentication with role-based access control.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                            How It Works
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Simple process for both admins and interns
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-20 h-20 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                                1
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-2">Register</h3>
                            <p className="text-slate-600">Interns sign up and wait for admin approval</p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                                2
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-2">Assign Tasks</h3>
                            <p className="text-slate-600">Admins create tasks and assign to interns</p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                                3
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-2">Submit & Review</h3>
                            <p className="text-slate-600">Interns submit work, admins review and provide feedback</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="bg-slate-900 py-20">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                            Loved by Companies
                        </h2>
                        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                            See what our users are saying
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-slate-800 rounded-xl p-6">
                            <div className="flex mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-yellow-500">★</span>
                                ))}
                            </div>
                            <p className="text-slate-300 mb-4">"This platform has transformed how we manage our internship program. So efficient!"</p>
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full"></div>
                                <div className="ml-3">
                                    <p className="text-white font-semibold">Sarah Johnson</p>
                                    <p className="text-slate-400 text-sm">HR Manager</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-800 rounded-xl p-6">
                            <div className="flex mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-yellow-500">★</span>
                                ))}
                            </div>
                            <p className="text-slate-300 mb-4">"The task assignment and submission tracking features are game-changing."</p>
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full"></div>
                                <div className="ml-3">
                                    <p className="text-white font-semibold">Michael Chen</p>
                                    <p className="text-slate-400 text-sm">Tech Lead</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-800 rounded-xl p-6">
                            <div className="flex mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-yellow-500">★</span>
                                ))}
                            </div>
                            <p className="text-slate-300 mb-4">"Finally a system that actually works for intern management. Highly recommend!"</p>
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full"></div>
                                <div className="ml-3">
                                    <p className="text-white font-semibold">Emily Rodriguez</p>
                                    <p className="text-slate-400 text-sm">Program Director</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="bg-linear-to-r from-cyan-600 to-blue-600 rounded-2xl p-8 lg:p-12 text-center">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                            Ready to Get Started?
                        </h2>
                        <p className="text-lg text-cyan-100 mb-8 max-w-2xl mx-auto">
                            Join thousands of companies managing their internship programs efficiently
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <button
                                onClick={() => navigate('/register')}
                                className="px-8 py-3 bg-white text-cyan-600 rounded-lg hover:bg-slate-100 transition font-semibold shadow-lg"
                            >
                                Create Free Account
                            </button>
                            <button
                                onClick={() => navigate('/login')}
                                className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white/10 transition font-semibold"
                            >
                                Sign In
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 py-12">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="w-8 h-8 bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                                    <span className="text-white text-sm font-bold">IM</span>
                                </div>
                                <span className="text-white font-bold">InternHub</span>
                            </div>
                            <p className="text-slate-400 text-sm">
                                Modern solution for internship management.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Product</h4>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li><a href="#" className="hover:text-white transition">Features</a></li>
                                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                                <li><a href="#" className="hover:text-white transition">Demo</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Company</h4>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li><a href="#" className="hover:text-white transition">About</a></li>
                                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Legal</h4>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                                <li><a href="#" className="hover:text-white transition">Security</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-400">
                        &copy; 2024 InternHub. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}