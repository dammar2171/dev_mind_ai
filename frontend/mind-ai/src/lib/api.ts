import axios, { type AxiosRequestConfig } from 'axios';
import { getAccessToken } from './auth';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
  details?: unknown;
};

const client = axios.create({
  baseURL: API_BASE_URL,
});

client.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

async function request<T>(config: AxiosRequestConfig): Promise<T> {
  try {
    const res = await client.request<ApiResponse<T>>(config);
    const json = res.data;

    if (!json?.success) {
      throw new Error(json?.message || `Request failed (${res.status})`);
    }

    return json.data as T;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      const data = err.response?.data as ApiResponse<T> | undefined;
      const message =
        data?.message || err.message || `Request failed (${err.response?.status ?? 'unknown'})`;
      throw new Error(message);
    }
    throw err;
  }
}

export const api = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: 'GET', url }),
  post: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: 'POST', url, data }),
  put: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: 'PUT', url, data }),
  patch: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: 'PATCH', url, data }),
  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: 'DELETE', url }),
};

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  return api.post<T>(path, body);
}
