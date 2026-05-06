import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const navigate = useNavigate();
    const { user, logout, isAuthenticated } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login");
        } catch (error) {
            console.error(error);
        }
    };

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div className="flex justify-between items-center bg-gray-900 text-white px-6 py-3 shadow-md">
            <h1 className="text-lg font-semibold">
                Intern Management System
            </h1>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center text-sm font-bold">
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <span className="text-sm hidden md:block">
                        {user?.name}
                    </span>
                </div>
                <span className="bg-blue-500 px-3 py-1 rounded text-sm">
                    {user?.role?.toUpperCase()}
                </span>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 px-4 py-1 rounded hover:bg-red-600 transition"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}

export default Navbar;