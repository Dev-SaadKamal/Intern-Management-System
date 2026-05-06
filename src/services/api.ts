import axios from "axios";

const api = axios.create({
    baseURL: "https://intern-management-system-backend.vercel.app/",
    withCredentials: true,
});

export default api;