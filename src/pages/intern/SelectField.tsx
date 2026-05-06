import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { selectField, getProfile } from '../../services/userService';
import { useAuth } from '../../context/AuthContext';

function SelectField() {
    useAuth();
    const navigate = useNavigate();
    const [selectedField, setSelectedField] = useState('');
    const [currentField, setCurrentField] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchUserProfile();
    }, []);

    const fetchUserProfile = async () => {
        try {
            const profile = await getProfile();
            if (profile?.field) {
                setCurrentField(profile.field);
                setSelectedField(profile.field);
            }
        } catch (err) {
            console.error('Failed to load profile:', err);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedField) {
            setError('Please select a field');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await selectField(selectedField);
            setSuccess(currentField ? 'Field updated successfully!' : 'Field selected successfully!');
            setTimeout(() => {
                navigate('/intern-dashboard');
            }, 2000);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to select field');
        } finally {
            setLoading(false);
        }
    };

    const fields = [
        { id: 'frontend', name: 'Frontend Development', icon: '🎨', description: 'React, Vue, Angular, HTML/CSS', color: 'from-blue-500 to-cyan-500' },
        { id: 'backend', name: 'Backend Development', icon: '⚙️', description: 'Node.js, Python, Java, Databases', color: 'from-purple-500 to-pink-500' },
        { id: 'fullstack', name: 'Full Stack Development', icon: '🌐', description: 'Both Frontend and Backend', color: 'from-green-500 to-teal-500' },
        { id: 'design', name: 'UI/UX Design', icon: '🎯', description: 'Figma, Adobe XD, User Research', color: 'from-orange-500 to-red-500' },
    ];

    return (
        <div className="flex h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar />
                <main className="flex-1 overflow-auto bg-slate-50 p-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="mb-6 text-center">
                            <h1 className="text-2xl font-bold text-slate-900">Select Your Field</h1>
                            <p className="text-slate-600">Choose your area of interest for task assignments</p>
                        </div>

                        {currentField && (
                            <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg mb-4 text-center">
                                Your current field: <strong className="text-blue-900">{currentField}</strong>
                            </div>
                        )}

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-4">
                                {success}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                {fields.map((field) => (
                                    <label
                                        key={field.id}
                                        className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${selectedField === field.id
                                            ? `border-cyan-500 bg-gradient-to-r ${field.color} bg-opacity-10`
                                            : 'border-slate-200 hover:border-cyan-300 bg-white'
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="field"
                                            value={field.id}
                                            checked={selectedField === field.id}
                                            onChange={(e) => setSelectedField(e.target.value)}
                                            className="hidden"
                                        />
                                        <div className="flex items-start gap-3">
                                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${selectedField === field.id
                                                ? `bg-gradient-to-r ${field.color} text-white`
                                                : 'bg-slate-100'
                                                }`}>
                                                {field.icon}
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-slate-900">{field.name}</h3>
                                                <p className="text-sm text-slate-500">{field.description}</p>
                                            </div>
                                            {selectedField === field.id && (
                                                <div className="text-cyan-500 text-xl">✓</div>
                                            )}
                                        </div>
                                    </label>
                                ))}
                            </div>

                            <div className="text-center">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-cyan-600 text-white px-8 py-3 rounded-lg hover:bg-cyan-700 disabled:opacity-50 text-lg font-medium"
                                >
                                    {loading ? 'Saving...' : currentField ? 'Update Field' : 'Save Selection'}
                                </button>
                            </div>
                        </form>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default SelectField;