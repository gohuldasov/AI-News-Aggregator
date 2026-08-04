import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const stored = localStorage.getItem("tokens");

  if (stored) {
    const tokens = JSON.parse(stored);

    config.headers.Authorization = `Bearer ${tokens.access}`;
  }

  return config;
});

export default api;