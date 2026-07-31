import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { ArrowRightLeft, Scale, Package, Award, CheckCircle2, AlertCircle, Loader2, History, User } from 'lucide-react';

export const TransaksiPage = () => {
  const [nasabahList, setNasabahList] = useState([]);
  const [loadingNasabah, setLoadingNasabah] = useState(true);
  const [successData, setSuccessData] = useState(null);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // History state
  const [selectedNasabahForHistory, setSelectedNasabahForHistory] = useState('');
  const [historyList, setHistoryList] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    nasabahId: '',
    jenisSampah: 'PLASTIK',
    beratKg: ''
  });

  const fetchNasabah = async () => {
    try {
      setLoadingNasabah(true);
      const data = await api.getNasabah();
      setNasabahList(data);
      if (data.length > 0 && !formData.nasabahId) {
        setFormData(prev => ({ ...prev, nasabahId: data[0].id }));
        setSelectedNasabahForHistory(data[0].id);
      }
    } catch (err) {
      setError('Gagal memuat daftar nasabah. Pastikan backend Spring Boot berjalan.');
      console.error(err);
    } finally {
      setLoadingNasabah(false);
    }
  };

  useEffect(() => {
    fetchNasabah();
  }, []);

  useEffect(() => {
    if (selectedNasabahForHistory) {
      fetchHistory(selectedNasabahForHistory);
    }
  }, [selectedNasabahForHistory]);

  const fetchHistory = async (nasabahId) => {
    try {
      setLoadingHistory(true);
      const data = await api.getTransaksiHistory(nasabahId);
      setHistoryList(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nasabahId || !formData.jenisSampah || !formData.beratKg) {
      alert('Semua field wajib diisi!');
      return;
    }

    if (parseFloat(formData.beratKg) <= 0) {
      alert('Berat sampah harus lebih besar dari 0!');
      return;
    }

    try {
      setSubmitting(true);
      const result = await api.createTransaksi({
        nasabahId: parseInt(formData.nasabahId),
        jenisSampah: formData.jenisSampah,
        beratKg: parseFloat(formData.beratKg)
      });

      setSuccessData(result);
      setFormData(prev => ({ ...prev, beratKg: '' }));
      
      // Refresh history if current nasabah matches
      if (selectedNasabahForHistory === String(result.nasabahId)) {
        fetchHistory(result.nasabahId);
      }

      setTimeout(() => setSuccessData(null), 5000);
    } catch (err) {
      alert('Gagal mencatat transaksi: ' + (err.response?.data?.message || err.message));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Setor Sampah & Transaksi Poin</h1>
        <p className="text-sm text-gray-600 mt-1">Catat setoran sampah dari nasabah. Poin akan dihitung secara otomatis dan ditambahkan ke saldo.</p>
      </div>

      {successData && (
        <div className="mb-8 bg-emerald-50 border border-emerald-200 p-6 rounded-2xl shadow-sm flex items-start space-x-4">
          <div className="p-3 bg-emerald-500 text-white rounded-xl">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold text-emerald-900">Transaksi Berhasil Dicatat!</h3>
            <p className="text-sm text-emerald-700 mt-1">
              Nasabah <span className="font-bold">{successData.namaNasabah}</span> menyetor <span className="font-bold">{successData.jenisSampah}</span> seberat <span className="font-bold">{successData.beratKg} kg</span>.
            </p>
            <div className="mt-3 inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-bold">
              <Award className="h-4 w-4" />
              <span>+{successData.poinDidapat} Poin Berhasil Ditambahkan</span>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl flex items-center space-x-3 shadow-sm">
          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Setor Sampah */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-eco-100 text-eco-700 rounded-lg">
                <ArrowRightLeft className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Form Setoran Sampah</h2>
            </div>

            {loadingNasabah ? (
              <div className="py-8 text-center">
                <Loader2 className="h-6 w-6 text-eco-600 animate-spin mx-auto" />
              </div>
            ) : nasabahList.length === 0 ? (
              <div className="text-sm text-gray-500 py-4 text-center">
                Belum ada nasabah terdaftar. Silakan tambah nasabah di menu Kelola Nasabah terlebih dahulu.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Pilih Nasabah</label>
                  <select
                    name="nasabahId"
                    value={formData.nasabahId}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-eco-500 focus:border-eco-500 text-sm bg-white outline-none"
                    required
                  >
                    {nasabahList.map((n) => (
                      <option key={n.id} value={n.id}>
                        {n.namaLengkap} (@{n.username}) - {n.totalPoin} Poin
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Jenis Sampah</label>
                  <select
                    name="jenisSampah"
                    value={formData.jenisSampah}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-eco-500 focus:border-eco-500 text-sm bg-white outline-none"
                    required
                  >
                    <option value="PLASTIK">Plastik (Rate: 2.000 Poin / kg)</option>
                    <option value="ELEKTRONIK">Elektronik (Rate: 5.000 Poin / kg)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Berat (Kg)</label>
                  <div className="relative">
                    <Scale className="h-4 w-4 text-gray-400 absolute left-3.5 top-3" />
                    <input
                      type="number"
                      step="0.1"
                      min="0.1"
                      name="beratKg"
                      value={formData.beratKg}
                      onChange={handleChange}
                      placeholder="cth. 2.5"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-eco-500 focus:border-eco-500 text-sm outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="bg-eco-50 p-4 rounded-xl border border-eco-100 text-xs text-eco-800 space-y-1">
                  <span className="font-semibold block">Informasi Kalkulasi Poin:</span>
                  <p>• Plastik = 2.000 poin/kg</p>
                  <p>• Elektronik = 5.000 poin/kg</p>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-eco-600 hover:bg-eco-700 text-white font-medium py-2.5 px-4 rounded-xl transition-all shadow-sm flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Memproses...</span>
                    </>
                  ) : (
                    <>
                      <Package className="h-5 w-5" />
                      <span>Setor Sampah & Hitung Poin</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Riwayat Transaksi per Nasabah */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-eco-100 text-eco-700 rounded-lg">
                  <History className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900">Riwayat Setoran Nasabah</h2>
              </div>

              <div className="w-full sm:w-64">
                <select
                  value={selectedNasabahForHistory}
                  onChange={(e) => setSelectedNasabahForHistory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white outline-none focus:ring-2 focus:ring-eco-500"
                >
                  {nasabahList.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.namaLengkap}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {loadingHistory ? (
              <div className="p-12 text-center">
                <Loader2 className="h-8 w-8 text-eco-600 animate-spin mx-auto" />
              </div>
            ) : historyList.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <Package className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                <p className="text-base font-medium">Belum ada riwayat transaksi untuk nasabah ini.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-xs font-semibold uppercase tracking-wider border-b border-gray-100">
                      <th className="py-3.5 px-6">ID Transaksi</th>
                      <th className="py-3.5 px-6">Jenis Sampah</th>
                      <th className="py-3.5 px-6">Berat</th>
                      <th className="py-3.5 px-6">Poin Didapat</th>
                      <th className="py-3.5 px-6">Waktu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm">
                    {historyList.map((tx) => (
                      <tr key={tx.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="py-4 px-6 font-medium text-gray-900">#{tx.id}</td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold ${
                            tx.jenisSampah === 'PLASTIK' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'
                          }`}>
                            {tx.jenisSampah}
                          </span>
                        </td>
                        <td className="py-4 px-6 font-semibold text-gray-800">{tx.beratKg} Kg</td>
                        <td className="py-4 px-6 font-bold text-eco-600">+{tx.poinDidapat} Poin</td>
                        <td className="py-4 px-6 text-gray-500 text-xs">
                          {new Date(tx.createdAt).toLocaleString('id-ID')}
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
