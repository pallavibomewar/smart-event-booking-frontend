
import axios from "axios";

const api = axios.create({
  baseURL: "http://13.210.218.42:4000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to protected API requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

