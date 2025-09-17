// authAPI.js
import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:3001/api/auth" });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const registerUser = (data) => API.post("/register", data);
export const loginUser = (data) => API.post("/login", data);
export const updatePassword = (data) => API.put("/update-password", data);
export const deleteAccount = (email) => axios.delete(`${API}/delete-account`, { data: { email } });
export const forgotPassword = (email) => API.post("/forgot-password", { email });
export const resetPassword = (data) => API.post("/reset-password", data);
