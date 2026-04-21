/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Building, 
  House, 
  Users, 
  CalendarCheck, 
  LogOut, 
  Plus, 
  Trash2, 
  Clock,
  Check,
  X,
  Calendar as CalendarIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { cn } from './lib/utils';
import { Karyawan, Izin, UserRole } from './types';
import { INITIAL_KARYAWAN } from './constants';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

type Page = 'home' | 'karyawan' | 'perizinan';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('user');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  
  const [karyawan, setKaryawan] = useState<Karyawan[]>(INITIAL_KARYAWAN);
  const [izin, setIzin] = useState<Izin[]>([]);
  
  const [currentTime, setCurrentTime] = useState(new Date());

  // Form states for Izin
  const [izinNama, setIzinNama] = useState('');
  const [izinAlasan, setIzinAlasan] = useState('');
  const [izinTgl, setIzinTgl] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      setIsLoggedIn(true);
      setUserRole('admin');
      setLoginError(false);
    } else if (username === 'user' && password === 'user123') {
      setIsLoggedIn(true);
      setUserRole('user');
      setLoginError(false);
      // Default user name for leave requests
      setIzinNama('Dea Maryani'); 
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setCurrentPage('home');
  };

  const tambahKaryawan = () => {
    const nama = prompt("Nama Karyawan:");
    const jabatan = prompt("Jabatan:");
    if (nama && jabatan) {
      const nip = `P${String(karyawan.length + 1).padStart(2, '0')}`;
      const tgl = new Date().toISOString().split('T')[0];
      setKaryawan([...karyawan, { nip, nama, jabatan, tgl }]);
    }
  };

  const hapusKaryawan = (nip: string) => {
    if (confirm('Hapus data karyawan ini?')) {
      setKaryawan(karyawan.filter(k => k.nip !== nip));
    }
  };

  const submitIzin = (e: React.FormEvent) => {
    e.preventDefault();
    if (izinNama && izinAlasan && izinTgl) {
      const newIzin: Izin = { 
        id: Math.random().toString(36).substr(2, 9),
        nama: izinNama, 
        alasan: izinAlasan, 
        tgl: izinTgl, 
        status: 'Pending' 
      };
      setIzin([...izin, newIzin]);
      setIzinAlasan('');
      setIzinTgl('');
      alert('Berhasil diajukan!');
    } else {
      alert('Lengkapi data!');
    }
  };

  const updateIzinStatus = (id: string, status: 'Approved' | 'Rejected') => {
    setIzin(izin.map(i => i.id === id ? { ...i, status } : i));
  };

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei'],
    datasets: [{
      label: 'Persentase Kehadiran (%)',
      data: [85, 90, 88, 95, 98],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
      tension: 0.3
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-full mb-4">
              <Building className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">SIPERU Login</h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {loginError && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center font-medium">
                Username atau Password salah!
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Masukkan Username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Masukkan Password"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-blue-200"
            >
              Masuk Ke Sistem
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-full">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-blue-400 tracking-wider">SIPERU</h2>
          <div className="h-px bg-slate-800 my-6" />
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          <SidebarLink 
            icon={<House size={20} />} 
            label="Home" 
            active={currentPage === 'home'} 
            onClick={() => setCurrentPage('home')} 
          />
          {userRole === 'admin' && (
            <SidebarLink 
              icon={<Users size={20} />} 
              label="Data Karyawan" 
              active={currentPage === 'karyawan'} 
              onClick={() => setCurrentPage('karyawan')} 
            />
          )}
          <SidebarLink 
            icon={<CalendarCheck size={20} />} 
            label="Perizinan" 
            active={currentPage === 'perizinan'} 
            onClick={() => setCurrentPage('perizinan')} 
          />
        </nav>

        <div className="p-4">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all font-medium"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            {currentPage === 'home' && 'Home Dashboard'}
            {currentPage === 'karyawan' && 'Data Karyawan'}
            {currentPage === 'perizinan' && 'Manajemen Perizinan'}
          </h1>
          <div className="text-right">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-xl">
              <Clock size={20} className="text-blue-600" />
              {currentTime.toLocaleTimeString('id-ID')}
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <CalendarIcon size={14} />
              {currentTime.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard label="TOTAL KARYAWAN" value={karyawan.length} color="blue" />
                <StatCard 
                  label={userRole === 'admin' ? "IZIN PENDING" : "STATUS IZIN SAYA"} 
                  value={userRole === 'admin' ? izin.filter(i => i.status === 'Pending').length : (izin.find(i => i.nama === izinNama)?.status || 'None')} 
                  color="amber" 
                />
                <StatCard label="KEHADIRAN (%)" value="98%" color="emerald" />
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Tren Kehadiran Bulanan</h3>
                <div className="h-[300px]">
                  <Line data={chartData} options={chartOptions} />
                </div>
              </div>
            </motion.div>
          )}

          {currentPage === 'karyawan' && (
            <motion.div 
              key="karyawan"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
            >
              <div className="p-6 flex justify-between items-center border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">Database Karyawan</h3>
                <button 
                  onClick={tambahKaryawan}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors"
                >
                  <Plus size={18} />
                  Tambah Baru
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4 font-semibold">NIP</th>
                      <th className="px-6 py-4 font-semibold">Nama</th>
                      <th className="px-6 py-4 font-semibold">Jabatan</th>
                      <th className="px-6 py-4 font-semibold">Tgl Masuk</th>
                      <th className="px-6 py-4 font-semibold text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {karyawan.map((k) => (
                      <tr key={k.nip} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-slate-600 font-mono">{k.nip}</td>
                        <td className="px-6 py-4 text-slate-900 font-bold">{k.nama}</td>
                        <td className="px-6 py-4 text-slate-600">{k.jabatan}</td>
                        <td className="px-6 py-4 text-slate-500">{k.tgl}</td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => hapusKaryawan(k.nip)}
                            className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {currentPage === 'perizinan' && (
            <motion.div 
              key="perizinan"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-lg font-bold text-blue-600 mb-6">Form Perizinan</h3>
                  <form onSubmit={submitIzin} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Karyawan</label>
                      <select 
                        value={izinNama}
                        onChange={(e) => setIzinNama(e.target.value)}
                        disabled={userRole === 'user'}
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none disabled:bg-slate-50 disabled:text-slate-500"
                      >
                        <option value="">Pilih Karyawan</option>
                        {karyawan.map(k => (
                          <option key={k.nip} value={k.nama}>{k.nama}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Alasan Izin</label>
                      <input 
                        type="text" 
                        value={izinAlasan}
                        onChange={(e) => setIzinAlasan(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Sakit, Cuti, dll"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Pilih Tanggal</label>
                      <input 
                        type="date" 
                        value={izinTgl}
                        onChange={(e) => setIzinTgl(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors"
                    >
                      Ajukan Izin
                    </button>
                  </form>
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-lg font-bold text-slate-900 mb-6">Riwayat Izin</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="text-slate-500 text-sm font-semibold border-b border-slate-100">
                        <tr>
                          <th className="pb-4">Nama</th>
                          <th className="pb-4">Alasan</th>
                          <th className="pb-4">Tanggal</th>
                          <th className="pb-4">Status</th>
                          {userRole === 'admin' && <th className="pb-4 text-right">Aksi</th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {izin.length === 0 ? (
                          <tr>
                            <td colSpan={userRole === 'admin' ? 5 : 4} className="py-8 text-center text-slate-400 italic">Belum ada riwayat izin</td>
                          </tr>
                        ) : (
                          izin
                            .filter(i => userRole === 'admin' || i.nama === izinNama)
                            .map((i) => (
                              <tr key={i.id}>
                                <td className="py-4 font-medium text-slate-900">{i.nama}</td>
                                <td className="py-4 text-slate-600">{i.alasan}</td>
                                <td className="py-4 text-slate-500">{i.tgl}</td>
                                <td className="py-4">
                                  <span className={cn(
                                    "px-3 py-1 rounded-full text-xs font-bold uppercase",
                                    i.status === 'Pending' && "bg-amber-50 text-amber-600",
                                    i.status === 'Approved' && "bg-emerald-50 text-emerald-600",
                                    i.status === 'Rejected' && "bg-red-50 text-red-600"
                                  )}>
                                    {i.status}
                                  </span>
                                </td>
                                {userRole === 'admin' && (
                                  <td className="py-4 text-right">
                                    {i.status === 'Pending' && (
                                      <div className="flex justify-end gap-2">
                                        <button 
                                          onClick={() => updateIzinStatus(i.id, 'Approved')}
                                          className="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-lg transition-colors"
                                          title="Setujui"
                                        >
                                          <Check size={16} />
                                        </button>
                                        <button 
                                          onClick={() => updateIzinStatus(i.id, 'Rejected')}
                                          className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                          title="Tolak"
                                        >
                                          <X size={16} />
                                        </button>
                                      </div>
                                    )}
                                  </td>
                                )}
                              </tr>
                            ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
        active 
          ? "bg-slate-800 text-blue-400 shadow-lg shadow-black/20" 
          : "text-slate-400 hover:text-white hover:bg-slate-800/50"
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function StatCard({ label, value, color }: { label: string, value: string | number, color: 'blue' | 'amber' | 'emerald' }) {
  const colors = {
    blue: "border-blue-500 text-blue-600 bg-blue-50/30",
    amber: "border-amber-500 text-amber-600 bg-amber-50/30",
    emerald: "border-emerald-500 text-emerald-600 bg-emerald-50/30"
  };

  return (
    <div className={cn("bg-white p-6 rounded-2xl shadow-sm border-l-4", colors[color])}>
      <h6 className="text-slate-500 text-xs font-bold tracking-wider mb-2">{label}</h6>
      <h2 className="text-3xl font-black">{value}</h2>
    </div>
  );
}
