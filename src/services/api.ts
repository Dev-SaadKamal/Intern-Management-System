import axios from "axios";

const api = axios.create({
    baseURL: "https://intern-management-system-backend.vercel.app/api",
    withCredentials: true,
});

export default api;