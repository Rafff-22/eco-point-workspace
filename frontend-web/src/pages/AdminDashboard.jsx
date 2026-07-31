import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { UserPlus, Users, Award, Search, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export const AdminDashboard = () => {
  const [nasabahList, setNasabahList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    namaLengkap: '',
    username: '',
    password: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchNasabah = async () => {
    try {
      setLoading(true);
      const data = await api.getNasabah();
      setNasabahList(data);
      setError(null);
    } catch (err) {
      setError('Gagal memuat data nasabah. Pastikan backend server (Spring Boot) sedang berjalan di port 8080.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNasabah();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.namaLengkap || !formData.username || !formData.password) {
      alert('Semua field wajib diisi!');
      return;
    }

    try {
      setSubmitting(true);
      await api.createNasabah(formData);
      setSuccessMessage(`Nasabah "${formData.namaLengkap}" berhasil didaftarkan!`);
      setFormData({ namaLengkap: '', username: '', password: '' });
      fetchNasabah();
      setTimeout(() => setSuccessMessage(null), 4000);
    } catch (err) {
      alert('Gagal mendaftarkan nasabah: ' + (err.response?.data?.message || err.message));
    } finally {
      setSubmitting(false);
    }
  };

  const filteredNasabah = nasabahList.filter(n => 
    n.namaLengkap.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Overview */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard & Manajemen Nasabah</h1>
          <p className="text-sm text-gray-600 mt-1">Daftarkan nasabah baru dan pantau saldo poin secara real-time.</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-3">
          <div className="p-3 bg-eco-50 text-eco-600 rounded-lg">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Nasabah</span>
            <span className="text-2xl font-bold text-gray-900 block">{nasabahList.length}</span>
          </div>
        </div>
      </div>

      {successMessage && (
        <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-center space-x-3 shadow-sm">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
          <span className="text-sm font-medium">{successMessage}</span>
        </div>
      )}

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl flex items-center space-x-3 shadow-sm">
          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Register Nasabah */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-eco-100 text-eco-700 rounded-lg">
                <UserPlus className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Tambah Nasabah Baru</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  name="namaLengkap"
                  value={formData.namaLengkap}
                  onChange={handleChange}
                  placeholder="cth. Budi Santoso"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-eco-500 focus:border-eco-500 text-sm transition-all outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="cth. budisantoso"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-eco-500 focus:border-eco-500 text-sm transition-all outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-eco-500 focus:border-eco-500 text-sm transition-all outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-2 bg-eco-600 hover:bg-eco-700 text-white font-medium py-2.5 px-4 rounded-xl transition-all shadow-sm flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="h-5 w-5" />
                    <span>Daftarkan Nasabah</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Tabel Daftar Nasabah */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-lg font-semibold text-gray-900">Daftar Nasabah Terdaftar</h2>
              <div className="relative">
                <Search className="h-4 w-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Cari nama atau username..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-eco-500 focus:border-eco-500 w-full sm:w-64 outline-none"
                />
              </div>
            </div>

            {loading ? (
              <div className="p-12 text-center flex flex-col items-center justify-center space-y-3">
                <Loader2 className="h-8 w-8 text-eco-600 animate-spin" />
                <p className="text-sm text-gray-500">Memuat data nasabah...</p>
              </div>
            ) : filteredNasabah.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <Users className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                <p className="text-base font-medium">Belum ada nasabah ditemukan.</p>
                <p className="text-xs text-gray-400 mt-1">Gunakan form di sebelah kiri untuk menambah nasabah baru.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-xs font-semibold uppercase tracking-wider border-b border-gray-100">
                      <th className="py-3.5 px-6">ID / User</th>
                      <th className="py-3.5 px-6">Nama Lengkap</th>
                      <th className="py-3.5 px-6">Username</th>
                      <th className="py-3.5 px-6 text-right">Total Poin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm">
                    {filteredNasabah.map((nasabah) => (
                      <tr key={nasabah.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="py-4 px-6 font-medium text-gray-900">#{nasabah.id}</td>
                        <td className="py-4 px-6 font-semibold text-gray-800">{nasabah.namaLengkap}</td>
                        <td className="py-4 px-6 text-gray-600">@{nasabah.username}</td>
                        <td className="py-4 px-6 text-right">
                          <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-eco-50 text-eco-700 rounded-full font-bold text-xs">
                            <Award className="h-3.5 w-3.5 text-eco-600" />
                            <span>{nasabah.totalPoin} Poin</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
