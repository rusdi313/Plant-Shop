'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function AdminSettingsPage() {
  // Simple animation trigger for chart bars
  useEffect(() => {
    const bars = document.querySelectorAll<HTMLElement>('.chart-bar');
    bars.forEach((bar) => {
      const height = bar.style.height;
      bar.style.height = '0';
      setTimeout(() => {
        bar.style.height = height;
      }, 100);
    });
  }, []);

  const handleMobileMenu = () => {
    alert('Mobile navigation functionality would slide out the sidebar from the left in a real implementation.');
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background font-body-md text-on-background selection:bg-leafy-green/30">
      {/* Sidebar Navigation */}
      <aside className="fixed bottom-4 left-4 right-4 z-50 bg-deep-forest text-surface-white rounded-2xl shadow-2xl flex flex-row items-center justify-between px-2 py-2 md:sticky md:top-0 md:bottom-auto md:left-auto md:right-auto md:w-64 md:h-screen md:rounded-none md:shadow-none md:flex-col md:px-0 md:py-0 md:justify-start transition-all">
        <div className="hidden md:block p-6">
          <h1 className="font-headline-md text-headline-md font-bold tracking-tight">GreenSpace</h1>
          <p className="text-[10px] text-primary-fixed opacity-60 uppercase tracking-[0.2em] mt-1">Admin Portal</p>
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
            className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:px-4 md:py-3 hover:bg-white/5 rounded-xl transition-colors text-surface-white min-w-[60px] md:min-w-0"
            href="/admin/orders"
          >
            <span className="material-symbols-outlined text-xl md:text-base">shopping_bag</span>
            <span className="text-[10px] md:font-label-md md:text-label-md">Orders</span>
          </Link>
          <Link
            className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:px-4 md:py-3 bg-leafy-green rounded-xl text-surface-white min-w-[60px] md:min-w-0"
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
              <p className="font-label-md text-label-md truncate text-surface-white">Adrian Green</p>
              <p className="text-[11px] text-primary-fixed opacity-60">System Manager</p>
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
              <h2 className="font-headline-sm text-headline-sm text-deep-forest m-0">System Settings</h2>
              <p className="text-sage-text text-[12px] m-0">Configure your store preferences</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group hidden sm:block">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">
                search
              </span>
              <input
                className="bg-surface-container border-none rounded-full pl-10 pr-4 py-2 w-64 focus:ring-2 focus:ring-primary text-body-md transition-all outline-none"
                placeholder="Search data..."
                type="text"
              />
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

        {/* Settings Content */}
        <div className="p-8 max-w-container-max mx-auto w-full space-y-8">
          <section className="bg-surface-white p-8 rounded-[2rem] shadow-[0_20px_40px_rgba(27,67,50,0.08)]">
            <h3 className="font-headline-sm text-headline-sm text-deep-forest m-0 mb-6">Store Configuration</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block font-label-md text-label-md text-deep-forest mb-2">Store Name</label>
                <input type="text" defaultValue="GreenSpace Botanical" className="w-full bg-surface-container border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary text-body-md transition-all outline-none" />
              </div>
              
              <div>
                <label className="block font-label-md text-label-md text-deep-forest mb-2">Support Email</label>
                <input type="email" defaultValue="support@greenspace.com" className="w-full bg-surface-container border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary text-body-md transition-all outline-none" />
              </div>
              
              <div className="flex items-center justify-between py-2 border-b border-surface-variant/30">
                <div>
                  <p className="font-label-md text-label-md text-deep-forest m-0">Enable Mobile Notifications</p>
                  <p className="text-[12px] text-sage-text m-0">Receive push notifications for new orders</p>
                </div>
                <div className="w-12 h-6 bg-leafy-green rounded-full flex items-center px-1 cursor-pointer">
                  <div className="w-4 h-4 bg-surface-white rounded-full translate-x-6 shadow-sm"></div>
                </div>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-surface-variant/30">
                <div>
                  <p className="font-label-md text-label-md text-deep-forest m-0">Maintenance Mode</p>
                  <p className="text-[12px] text-sage-text m-0">Temporarily disable customer access to the storefront</p>
                </div>
                <div className="w-12 h-6 bg-surface-variant rounded-full flex items-center px-1 cursor-pointer">
                  <div className="w-4 h-4 bg-surface-white rounded-full shadow-sm"></div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button className="bg-deep-forest text-surface-white px-6 py-3 rounded-xl font-label-md hover:bg-leafy-green transition-colors">
                Save Changes
              </button>
            </div>
          </section>
        </div>

        {/* Footer Meta */}
        <footer className="mt-auto py-8 px-8 border-t border-surface-variant/30 text-center">
          <p className="text-sage-text text-label-md opacity-60">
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
