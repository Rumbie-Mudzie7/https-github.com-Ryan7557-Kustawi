// src/lib/adminApi.ts
import { useAuthStore } from '@/store/useAuthStore';

const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'}/api/admin`;

// Helper to get headers with the token
const getHeaders = () => {
  const token = useAuthStore.getState().token;
  return {
    'Content-Type': 'application/json',
    Authorization: token ? `Bearer ${token}` : '',
  };
};

export const adminApi = {
  // 1. Login
  login: async (email: string, password: string) => {
    const res = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error('Invalid email or password');
    return res.json();
  },

  // 2. Dashboard Stats
  getStats: async () => {
    const res = await fetch(`${API_BASE_URL}/dashboard/stats`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch stats');
    return res.json();
  },

  // 3. Students
  getStudents: async (params: string = '') => {
    const res = await fetch(`${API_BASE_URL}/students?${params}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch students');
    return res.json();
  },

  updateStudentStatus: async (id: number, status: string) => {
    const res = await fetch(`${API_BASE_URL}/students/${id}/update_status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error('Failed to update status');
    return res.json();
  },

  // 4. Organizations
  getOrganizations: async (params: string = '') => {
    const res = await fetch(`${API_BASE_URL}/organizations?${params}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch organizations');
    return res.json();
  },

  updateOrgStatus: async (id: number, status: string) => {
    const res = await fetch(`${API_BASE_URL}/organizations/${id}/update_status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error('Failed to update status');
    return res.json();
  },

    // Add these inside the export const adminApi = { ... } block

  getStudent: async (id: number) => {
    const res = await fetch(`${API_BASE_URL}/students/${id}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch student profile');
    return res.json();
  },

  getOrganization: async (id: number) => {
    const res = await fetch(`${API_BASE_URL}/organizations/${id}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch organization profile');
    return res.json();
  },
};