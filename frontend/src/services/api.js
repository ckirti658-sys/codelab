import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001/api" });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("codelab_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// When a saved login has expired, sign out and go to the login page instead of showing broken pages
api.interceptors.response.use((r) => r, (err) => {
  const url = err.config?.url || "";
  if (err.response?.status === 401 && localStorage.getItem("codelab_token") && !url.startsWith("/auth/")) {
    logout();
    window.location.href = "/login";
  }
  return Promise.reject(err);
});

export const errorMessage = (err) =>
  err.response?.data?.message || "Cannot reach the server. Check that the backend is running.";

export function saveSession({ token, user }) {
  localStorage.setItem("codelab_token", token);
  localStorage.setItem("codelab_user", JSON.stringify(user));
}
export function updateStoredUser(user) {
  localStorage.setItem("codelab_user", JSON.stringify(user));
}
export function getUser() {
  try { return JSON.parse(localStorage.getItem("codelab_user")); } catch { return null; }
}
export function logout() {
  localStorage.removeItem("codelab_token");
  localStorage.removeItem("codelab_user");
}
export default api;
