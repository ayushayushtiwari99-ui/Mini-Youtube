import axios from "axios";

const api = axios.create({
    baseURL: "https://mini-youtube-io8m.onrender.com",
    withCredentials: true
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("accesstoken");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
