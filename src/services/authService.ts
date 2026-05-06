import api from "./api";

const Login = async (email: string, password: string) => {
    try {
        const response = await api.post("/auth/login", { email, password });
        return response.data;
    } catch (error) {
        throw error;
    }
}

const Register = async (name: string, email: string, password: string, role?: string) => {
    try {
        const response = await api.post("/auth/register", { name, email, password, role });
        return response.data;
    } catch (error) {
        throw error;
    }
}

const Logout = async () => {
    try {
        const response = await api.post("/auth/logout");
        return response.data;
    } catch (error) {
        throw error;
    }
}

export { Login, Register, Logout };