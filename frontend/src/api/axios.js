// src/services/api.js → TO‘G‘RI VERSIYA
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api", // URL manziliga /api qo'shildi
  headers: {
    "Content-Type": "application/json",
  },
});

// Token avtomatik qo‘shish
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;