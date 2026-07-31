import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  // Admin Endpoints
  getNasabah: async () => {
    const response = await apiClient.get('/admin/nasabah');
    return response.data;
  },

  createNasabah: async (nasabahData) => {
    const response = await apiClient.post('/admin/nasabah', nasabahData);
    return response.data;
  },

  createTransaksi: async (transaksiData) => {
    const response = await apiClient.post('/admin/transaksi', transaksiData);
    return response.data;
  },

  // Nasabah Endpoints
  getNasabahDashboard: async (userId) => {
    const response = await apiClient.get(`/nasabah/dashboard/${userId}`);
    return response.data;
  },

  getTransaksiHistory: async (nasabahId) => {
    const response = await apiClient.get(`/nasabah/transaksi/${nasabahId}`);
    return response.data;
  }
};
