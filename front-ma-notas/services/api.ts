import axios from "axios";
import { getApiBaseUrl } from "@/lib/api";
import { getAuthToken } from "@/lib/auth-token";

const api = axios.create({
  baseURL: getApiBaseUrl(),
});

api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
