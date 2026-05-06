import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { Login, Logout } from '../services/authService';

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    role: string | null;
    login: (email: string, password: string) => Promise<User>;
    logout: () => Promise<void>;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = () => {
            try {
                const userJson = localStorage.getItem('user');
                const token = localStorage.getItem('token');

                if (userJson && token) {
                    const parsedUser = JSON.parse(userJson);
                    setUser(parsedUser);
                } else {
                    setUser(null);
                }
            } catch (error) {
                console.error('Error loading user from localStorage:', error);
                localStorage.removeItem('user');
                localStorage.removeItem('token');
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, []);

    const login = async (email: string, password: string) => {
        console.log("Login called with:", email);
        try {
            const response = await Login(email, password);
            console.log("Login API response:", response);

            if (response.status && response.data?.User) {
                const userData = response.data.User;
                const token = response.data.token;

                localStorage.setItem('user', JSON.stringify(userData));
                localStorage.setItem('token', token);

                setUser(userData);
                return userData;
            } else {
                throw new Error(response.message || 'Login failed');
            }
        } catch (error) {
            throw error;
        }
    };

    const logout = async () => {
        try {
            await Logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('user');
            localStorage.removeItem('token');
            setUser(null);
        }
    };

    const isAuthenticated = !!user;
    const role = user?.role || null;

    const value: AuthContextType = {
        user,
        isAuthenticated,
        role,
        login,
        logout,
        loading,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};