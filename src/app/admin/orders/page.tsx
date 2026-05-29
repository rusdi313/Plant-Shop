'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const ordersData = [
  { id: "GS-8821", customer: "Ahmad Subarjo", date: "24 Okt 2023", total: "Rp 450.000", method: "BCA Transfer", status: "Pending" },
  { id: "GS-8822", customer: "Siti Aminah", date: "24 Okt 2023", total: "Rp 1.250.000", method: "GoPay", status: "Paid" },
  { id: "GS-8823", customer: "Budi Santoso", date: "23 Okt 2023", total: "Rp 275.000", method: "OVO", status: "Shipped" },
  { id: "GS-8824", customer: "Dewi Lestari", date: "23 Okt 2023", total: "Rp 890.000", method: "Credit Card", status: "Delivered" },
  { id: "GS-8825", customer: "Eko Prasetyo", date: "22 Okt 2023", total: "Rp 320.000", method: "Mandiri", status: "Pending" },
  { id: "GS-8826", customer: "Farida Utami", date: "22 Okt 2023", total: "Rp 1.100.000", method: "BCA Transfer", status: "Paid" },
  { id: "GS-8827", customer: "Guntur Wibowo", date: "21 Okt 2023", total: "Rp 540.000", method: "GoPay", status: "Delivered" },
  { id: "GS-8828", customer: "Hendra Wijaya", date: "21 Okt 2023", total: "Rp 765.000", method: "OVO", status: "Shipped" },
  { id: "GS-8829", customer: "Indah Permata", date: "20 Okt 2023", total: "Rp 210.000", method: "Credit Card", status: "Delivered" },
  { id: "GS-8830", customer: "Joko Susilo", date: "20 Okt 2023", total: "Rp 980.000", method: "BCA Transfer", status: "Pending" },
  { id: "GS-8831", customer: "Kartika Sari", date: "19 Okt 2023", total: "Rp 1.500.000", method: "Mandiri", status: "Paid" },
  { id: "GS-8832", customer: "Lukman Hakim", date: "19 Okt 2023", total: "Rp 630.000", method: "GoPay", status: "Shipped" }
];

export default function AdminOrdersPage() {
  const [filter, setFilter] = useState('All');

  const handleMobileMenu = () => {
    alert('Mobile navigation functionality would slide out the sidebar from the left in a real implementation.');
  };

  const filteredOrders = filter === 'All' ? ordersData : ordersData.filter(o => o.status === filter);

  const getStatusClasses = (status: string) => {
    switch(status) {
      case 'Pending': return 'bg-tertiary-fixed text-on-tertiary-fixed-variant';
      case 'Paid': return 'bg-secondary-container text-on-secondary-container';
      case 'Shipped': return 'bg-primary-fixed text-on-primary-fixed-variant';
      case 'Delivered': return 'bg-success-teal/10 text-success-teal';
      default: return 'bg-surface-variant text-on-surface-variant';
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background font-body-md text-on-background selection:bg-leafy-green/30">
      {/* Sidebar Navigation */}
      <aside className="fixed bottom-4 left-4 right-4 z-50 bg-deep-forest text-surface-white rounded-2xl shadow-2xl flex flex-row items-center justify-between px-2 py-2 md:sticky md:top-0 md:bottom-auto md:left-auto md:right-auto md:w-64 md:h-screen md:rounded-none md:shadow-none md:flex-col md:px-0 md:py-0 md:justify-start transition-all">
        <div className="hidden md:block p-6">
          <h1 className="font-headline-md text-headline-md font-bold tracking-tight m-0">GreenSpace</h1>
          <p className="text-[10px] text-primary-fixed opacity-60 uppercase tracking-[0.2em] mt-1 m-0">Admin Portal</p>
        </div>
        
        <nav className="flex-1 flex flex-row md:flex-col justify-around md:justify-start w-full md:px-4 md:mt-4 gap-1 md:gap-0 md:space-y-2 overflow-x-auto md:overflow-x-visible md:overflow-y-auto custom-scrollbar no-scrollbar">
          <Link
            className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:px-4 md:py-3 hover:bg-white/5 rounded-xl transition-colors text-surface-white min-w-[60px] md:min-w-0"
            href="/admin"
          >
            <span className="material-symbols-outlined text-xl md:text-base">dashboard</span>
            <span className="text-[10px] md:font-label-md md:text-label-md">Overview</span>
          </Link>
          <Link
            className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:px-4 md:py-3 hover:bg-white/5 rounded-xl transition-colors text-surface-white min-w-[60px] md:min-w-0"
            href="/admin/products"
          >
            <span className="material-symbols-outlined text-xl md:text-base">inventory_2</span>
            <span className="text-[10px] md:font-label-md md:text-label-md">Products</span>
          </Link>
          <Link
            className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:px-4 md:py-3 bg-leafy-green rounded-xl text-surface-white min-w-[60px] md:min-w-0"
            href="/admin/orders"
          >
            <span className="material-symbols-outlined text-xl md:text-base">shopping_bag</span>
            <span className="text-[10px] md:font-label-md md:text-label-md">Orders</span>
          </Link>
          <Link
            className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:px-4 md:py-3 hover:bg-white/5 rounded-xl transition-colors text-surface-white min-w-[60px] md:min-w-0"
            href="/admin/settings"
          >
            <span className="material-symbols-outlined text-xl md:text-base">settings</span>
            <span className="text-[10px] md:font-label-md md:text-label-md">Settings</span>
          </Link>

          <div className="hidden md:block pt-6 border-t border-white/10 mt-6 space-y-2">
            <Link
              className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl text-alert-red/80"
              href="/"
            >
              <span className="material-symbols-outlined">logout</span>
              <span className="font-label-md text-label-md">Logout</span>
            </Link>
          </div>
        </nav>

        <div className="hidden md:block p-6 bg-primary-container/20 mt-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-leafy-green overflow-hidden ring-2 ring-leafy-green/20">
              <img
                alt="Admin Profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfzHqIvA7eoauAtDx6TWrZRK9ERSSCQ-HnoL4yukwtvYBiNR55n_73KEetMb5NRCrbuweXsKMy8Q4OBYorTHvXrbvXaul0M2F2pH_lQJNtXt_vLMQWYDMjkxIT1L0bcO10JMdMt3IM3umDmNCbpL3_SqWTdP8PNcQO8rZgCV5wZjiHYdk2N76xPHYJ1v1iQj9GUnviw2XlPSXh1B012fub0rZks-VLaCLmUMp-PcwFb_DVeHsXEafyj7N3dAuGjXTojhbw8jWeyMk"
              />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="font-label-md text-label-md truncate text-surface-white m-0">Adrian Green</p>
              <p className="text-[11px] text-primary-fixed opacity-60 m-0">System Manager</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-y-auto custom-scrollbar pb-24 md:pb-0">
        {/* Top App Bar */}
        <header className="sticky top-0 z-30 bg-surface-white/80 backdrop-blur-md h-20 px-8 flex items-center justify-between border-b border-surface-variant/50">
          <div className="flex items-center gap-3">
            <button 
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-surface-container text-deep-forest hover:bg-surface-variant transition-colors shrink-0" 
              onClick={() => window.history.back()}
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <div className="flex flex-col">
              <h2 className="font-headline-sm text-headline-sm text-deep-forest m-0">Manajemen Pesanan</h2>
              <p className="text-sage-text text-[12px] m-0">Pantau dan kelola transaksi</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative hidden sm:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input className="pl-10 pr-4 py-2 rounded-full border border-outline-variant bg-surface-white focus:outline-none focus:border-primary text-body-md w-64 transition-all" placeholder="Cari Order ID..." type="text"/>
            </div>
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container transition-colors relative">
                <span className="material-symbols-outlined text-deep-forest">notifications</span>
                <span className="absolute top-2 right-2 w-2 h-2 bg-alert-red rounded-full"></span>
              </button>
              <Link
                className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-alert-red/10 text-alert-red hover:bg-alert-red/20 transition-colors shrink-0"
                href="/"
                title="Logout"
              >
                <span className="material-symbols-outlined">logout</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 max-w-container-max mx-auto w-full space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-deep-forest mb-2 m-0">Manajemen Pesanan</h1>
              <p className="text-sage-text font-body-md text-body-md m-0">Pantau dan kelola semua transaksi tanaman GreenSpace Anda.</p>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-label-md font-label-md text-outline mr-2">Filter Status:</span>
              <button 
                onClick={() => setFilter('All')} 
                className={`px-4 py-2 rounded-full text-label-md font-label-md transition-colors border ${filter === 'All' ? 'bg-primary text-white border-primary' : 'bg-surface-white text-sage-text border-outline-variant hover:border-primary'}`}
              >
                Semua
              </button>
              <button 
                onClick={() => setFilter('Pending')} 
                className={`px-4 py-2 rounded-full text-label-md font-label-md transition-colors border ${filter === 'Pending' ? 'bg-primary text-white border-primary' : 'bg-surface-white text-sage-text border-outline-variant hover:border-primary'}`}
              >
                Pending
              </button>
              <button 
                onClick={() => setFilter('Paid')} 
                className={`px-4 py-2 rounded-full text-label-md font-label-md transition-colors border ${filter === 'Paid' ? 'bg-primary text-white border-primary' : 'bg-surface-white text-sage-text border-outline-variant hover:border-primary'}`}
              >
                Paid
              </button>
              <button 
                onClick={() => setFilter('Shipped')} 
                className={`px-4 py-2 rounded-full text-label-md font-label-md transition-colors border ${filter === 'Shipped' ? 'bg-primary text-white border-primary' : 'bg-surface-white text-sage-text border-outline-variant hover:border-primary'}`}
              >
                Shipped
              </button>
              <button 
                onClick={() => setFilter('Delivered')} 
                className={`px-4 py-2 rounded-full text-label-md font-label-md transition-colors border ${filter === 'Delivered' ? 'bg-primary text-white border-primary' : 'bg-surface-white text-sage-text border-outline-variant hover:border-primary'}`}
              >
                Delivered
              </button>
            </div>
          </div>

          {/* Order Table Container */}
          <div className="bg-surface-white rounded-xl shadow-[0_20px_40px_rgba(27,67,50,0.08)] overflow-hidden border border-surface-variant">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="bg-surface-container border-b border-surface-variant">
                    <th className="px-6 py-4 font-label-md text-label-md text-deep-forest uppercase tracking-wider">Order ID</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-deep-forest uppercase tracking-wider">Nama Pelanggan</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-deep-forest uppercase tracking-wider">Tanggal</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-deep-forest uppercase tracking-wider">Total Amount</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-deep-forest uppercase tracking-wider">Metode</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-deep-forest uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-deep-forest uppercase tracking-wider text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-variant">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-surface-container-low transition-colors group">
                      <td className="px-6 py-4 font-label-md text-label-md text-deep-forest font-semibold">{order.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-bold text-xs">
                            {order.customer.split(' ').map((n: string) => n[0]).join('')}
                          </div>
                          <span className="font-body-md text-body-md text-on-surface">{order.customer}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-body-md text-body-md text-sage-text">{order.date}</td>
                      <td className="px-6 py-4 font-body-md text-body-md text-deep-forest font-semibold">{order.total}</td>
                      <td className="px-6 py-4 font-label-md text-label-md text-sage-text">{order.method}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-label-md font-label-md inline-block whitespace-nowrap ${getStatusClasses(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-2 text-outline hover:text-primary transition-colors hover:bg-primary-fixed/30 rounded-lg">
                            <span className="material-symbols-outlined">visibility</span>
                          </button>
                          <button className="p-2 text-outline hover:text-error transition-colors hover:bg-error-container/30 rounded-lg">
                            <span className="material-symbols-outlined">more_vert</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Pagination-like Footer */}
            <div className="px-6 py-4 bg-surface-container-low flex items-center justify-between border-t border-surface-variant">
              <span className="text-label-md text-sage-text font-label-md">Menampilkan <span>{filteredOrders.length}</span> dari {ordersData.length} pesanan</span>
              <div className="flex gap-2">
                <button className="p-2 border border-outline-variant rounded-lg bg-surface-white hover:bg-surface-variant transition-colors disabled:opacity-50 flex items-center">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="p-2 border border-outline-variant rounded-lg bg-surface-white hover:bg-surface-variant transition-colors flex items-center">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Meta */}
        <footer className="mt-auto py-8 px-8 border-t border-surface-variant/30 text-center">
          <p className="text-sage-text text-label-md opacity-60 m-0">
            © 2024 GreenSpace Botanical Admin • v2.4.0 High-Yield Edition
          </p>
        </footer>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        ::-webkit-scrollbar {
            width: 6px;
        }
        ::-webkit-scrollbar-track {
            background: transparent;
        }
        ::-webkit-scrollbar-thumb {
            background: #bfc9c1;
            border-radius: 10px;
        }
      `}} />
    </div>
  );
}
