'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function AdminDashboardPage() {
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
            className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:px-4 md:py-3 bg-leafy-green rounded-xl text-surface-white min-w-[60px] md:min-w-0"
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
              <h2 className="font-headline-sm text-headline-sm text-deep-forest m-0">Dashboard Overview</h2>
              <p className="text-sage-text text-[12px] m-0">Monday, 24 June 2024</p>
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

        {/* Dashboard Content */}
        <div className="p-8 max-w-container-max mx-auto w-full space-y-8">
          {/* Stat Summary Bento */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Revenue */}
            <div className="bg-surface-white p-6 rounded-[2rem] shadow-[0_20px_40px_rgba(27,67,50,0.08)] border border-surface-variant/30 group hover:-translate-y-1 transition-transform cursor-default">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-primary-fixed rounded-2xl flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">payments</span>
                </div>
                <span className="text-success-teal font-label-md flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  12.5%
                </span>
              </div>
              <h3 className="text-outline font-label-md text-label-md uppercase tracking-wider">Total Sales</h3>
              <p className="text-headline-md font-headline-md text-deep-forest mt-1">IDR 42.8M</p>
            </div>

            {/* Active Orders */}
            <div className="bg-surface-white p-6 rounded-[2rem] shadow-[0_20px_40px_rgba(27,67,50,0.08)] border border-surface-variant/30 group hover:-translate-y-1 transition-transform cursor-default">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-secondary-fixed rounded-2xl flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">local_shipping</span>
                </div>
                <span className="text-success-teal font-label-md flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  4%
                </span>
              </div>
              <h3 className="text-outline font-label-md text-label-md uppercase tracking-wider">Active Orders</h3>
              <p className="text-headline-md font-headline-md text-deep-forest mt-1">156</p>
            </div>

            {/* Low Stock Alert */}
            <div className="bg-surface-white p-6 rounded-[2rem] shadow-[0_20px_40px_rgba(27,67,50,0.08)] border border-surface-variant/30 group hover:-translate-y-1 transition-transform cursor-default">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-tertiary-fixed rounded-2xl flex items-center justify-center text-tertiary">
                  <span className="material-symbols-outlined">warning</span>
                </div>
                <span className="text-alert-red font-label-md flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">error_outline</span>
                  Urgent
                </span>
              </div>
              <h3 className="text-outline font-label-md text-label-md uppercase tracking-wider">Low Stock</h3>
              <p className="text-headline-md font-headline-md text-deep-forest mt-1">24 Items</p>
            </div>

            {/* New Customers */}
            <div className="bg-surface-white p-6 rounded-[2rem] shadow-[0_20px_40px_rgba(27,67,50,0.08)] border border-surface-variant/30 group hover:-translate-y-1 transition-transform cursor-default">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-primary-container rounded-2xl flex items-center justify-center text-primary-fixed">
                  <span className="material-symbols-outlined">person_add</span>
                </div>
                <span className="text-success-teal font-label-md flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  8.2%
                </span>
              </div>
              <h3 className="text-outline font-label-md text-label-md uppercase tracking-wider">New Signups</h3>
              <p className="text-headline-md font-headline-md text-deep-forest mt-1">89</p>
            </div>
          </section>

          {/* Performance Chart & Highlights */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Weekly Performance Graph */}
            <div className="lg:col-span-2 bg-surface-white p-8 rounded-[2.5rem] shadow-[0_20px_40px_rgba(27,67,50,0.08)]">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-deep-forest m-0">Weekly Sales Performance</h3>
                  <p className="text-sage-text text-label-md m-0">Revenue trends over the last 7 days</p>
                </div>
                <select className="bg-surface-container border-none rounded-xl font-label-md text-label-md focus:ring-2 focus:ring-primary py-2 px-3 outline-none cursor-pointer">
                  <option>This Week</option>
                  <option>Last Week</option>
                </select>
              </div>

              <div className="h-64 flex items-end justify-between gap-4 relative pt-10">
                {/* Y-Axis Labels */}
                <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[10px] text-outline opacity-50 pb-8 pointer-events-none">
                  <span>10M</span>
                  <span>7.5M</span>
                  <span>5M</span>
                  <span>2.5M</span>
                  <span>0</span>
                </div>

                {/* Bars */}
                <div className="flex-1 h-full flex items-end justify-around pl-10">
                  <div className="flex flex-col items-center gap-3 w-full max-w-[40px]">
                    <div
                      className="chart-bar w-full bg-leafy-green/20 rounded-t-lg hover:bg-leafy-green transition-all duration-1000 ease-out cursor-pointer"
                      style={{ height: '45%' }}
                    ></div>
                    <span className="text-[10px] text-outline font-medium">MON</span>
                  </div>
                  <div className="flex flex-col items-center gap-3 w-full max-w-[40px]">
                    <div
                      className="chart-bar w-full bg-leafy-green/20 rounded-t-lg hover:bg-leafy-green transition-all duration-1000 ease-out cursor-pointer"
                      style={{ height: '60%' }}
                    ></div>
                    <span className="text-[10px] text-outline font-medium">TUE</span>
                  </div>
                  <div className="flex flex-col items-center gap-3 w-full max-w-[40px]">
                    <div
                      className="chart-bar w-full bg-leafy-green rounded-t-lg hover:bg-primary transition-all duration-1000 ease-out cursor-pointer shadow-lg shadow-leafy-green/20"
                      style={{ height: '85%' }}
                    ></div>
                    <span className="text-[10px] text-deep-forest font-bold">WED</span>
                  </div>
                  <div className="flex flex-col items-center gap-3 w-full max-w-[40px]">
                    <div
                      className="chart-bar w-full bg-leafy-green/20 rounded-t-lg hover:bg-leafy-green transition-all duration-1000 ease-out cursor-pointer"
                      style={{ height: '55%' }}
                    ></div>
                    <span className="text-[10px] text-outline font-medium">THU</span>
                  </div>
                  <div className="flex flex-col items-center gap-3 w-full max-w-[40px]">
                    <div
                      className="chart-bar w-full bg-leafy-green/20 rounded-t-lg hover:bg-leafy-green transition-all duration-1000 ease-out cursor-pointer"
                      style={{ height: '70%' }}
                    ></div>
                    <span className="text-[10px] text-outline font-medium">FRI</span>
                  </div>
                  <div className="flex flex-col items-center gap-3 w-full max-w-[40px]">
                    <div
                      className="chart-bar w-full bg-leafy-green/20 rounded-t-lg hover:bg-leafy-green transition-all duration-1000 ease-out cursor-pointer"
                      style={{ height: '40%' }}
                    ></div>
                    <span className="text-[10px] text-outline font-medium">SAT</span>
                  </div>
                  <div className="flex flex-col items-center gap-3 w-full max-w-[40px]">
                    <div
                      className="chart-bar w-full bg-leafy-green/20 rounded-t-lg hover:bg-leafy-green transition-all duration-1000 ease-out cursor-pointer"
                      style={{ height: '30%' }}
                    ></div>
                    <span className="text-[10px] text-outline font-medium">SUN</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Selling Items */}
            <div className="bg-surface-white p-8 rounded-[2.5rem] shadow-[0_20px_40px_rgba(27,67,50,0.08)] flex flex-col">
              <h3 className="font-headline-sm text-headline-sm text-deep-forest mb-6 m-0">Top Performers</h3>
              <div className="space-y-6 flex-1">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden bg-surface-container shrink-0">
                    <img
                      alt="Monstera Deliciosa"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc8eiFAhIr5hDlyZo-2HfEtmrjeOg0VpHpN3-Jchllkkr2MuLXUROGm2FF6BrlvY04W7wlKo8JgGiTrUM_7Sk9HbmdKVQWHwMsSGWwMwI48fOcVYnQiVJeMEBL1f17pZ3adJkEsvjkNljX1fMj25Pi4o08zHC1BFPdnhPBZO_Raci48qO4kSlDl_nO_UGbT5nv1HE4h8BrdWP-Lc-YmbbN8wSwYos_5trbCsWQ1eV6KfVBiIJXYWXVOQzHi-ncuLG6zCFyJe7makA"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-label-md text-label-md text-deep-forest m-0 truncate">Monstera Deliciosa</p>
                    <p className="text-[12px] text-sage-text m-0">Indoor Category</p>
                  </div>
                  <p className="font-bold text-deep-forest m-0 shrink-0">128 sold</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden bg-surface-container shrink-0">
                    <img
                      alt="Snake Plant"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqgJrU_iiC1GRLDGqDM31xIw6QXZ6TVLzxMw7_IduZ8OyJZR-KGdHzgSHEubBmqTMy_GClaKCU7g_XH-r9KivCjO141Xm2bidoq3U_O4ELz4UPa2SxVGxJW3zsUhXTXMN5ucQ2Nyh95bkNLY7w0-bGYOSJY8FDsqtdAxxrOSHLJHO5iExUDHU7XoizMXNIthqa1wU7s5JivE2Rx25Llc7yXEE_VbWXshOPZl6fpdWUlsx7XC6YY3SVQDBYJrJiSNEzd_oTO30eGrY"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-label-md text-label-md text-deep-forest m-0 truncate">Snake Plant Laurentii</p>
                    <p className="text-[12px] text-sage-text m-0">Low Light Category</p>
                  </div>
                  <p className="font-bold text-deep-forest m-0 shrink-0">95 sold</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden bg-surface-container shrink-0">
                    <img
                      alt="Fiddle Leaf Fig"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuACuc4F8RBfGONHzjweStAdDrLPztz0mfhPAWout-ayp4EvmClXebteuep8msTWFx6BzNFxXq3g9OmK_D2cv1MHvQPfT-ghFPzdhUdDk0ZqQ74c1HZa_DpLxN24WmQQRf3-_g8vSTwU6JR41ZnOwMCuTY_U96H-xq0XTIax2_eRDbKc4L1Na16RsD390h1q3M3GrwX--f8kPt_7CyQYiPyaoaZYZRBR-mu0pM2Pck3egjkVNN9IvoRPBGYyvOUrwLrBf00W0N0lUrI"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-label-md text-label-md text-deep-forest m-0 truncate">Fiddle Leaf Fig</p>
                    <p className="text-[12px] text-sage-text m-0">Featured Collection</p>
                  </div>
                  <p className="font-bold text-deep-forest m-0 shrink-0">72 sold</p>
                </div>
              </div>

              <Link
                href="/admin/products"
                className="w-full text-center block py-4 mt-6 border border-primary text-primary rounded-2xl font-label-md hover:bg-primary hover:text-surface-white transition-all"
              >
                View All Inventory
              </Link>
            </div>
          </section>

          {/* Recent Orders Table */}
          <section className="bg-surface-white rounded-[2.5rem] shadow-[0_20px_40px_rgba(27,67,50,0.08)] overflow-hidden">
            <div className="p-8 border-b border-surface-variant/30 flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-deep-forest m-0">Recent Orders</h3>
              <button className="text-leafy-green font-label-md hover:underline">Download CSV</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="bg-surface-container/50 text-outline uppercase text-[11px] tracking-widest font-bold">
                  <tr>
                    <th className="px-8 py-4">Order ID</th>
                    <th className="px-8 py-4">Customer</th>
                    <th className="px-8 py-4">Date</th>
                    <th className="px-8 py-4">Payment</th>
                    <th className="px-8 py-4">Shipping</th>
                    <th className="px-8 py-4">Total</th>
                    <th className="px-8 py-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-variant/30">
                  <tr className="hover:bg-surface-container/20 transition-colors">
                    <td className="px-8 py-5 font-medium text-deep-forest">#GS-9281</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-secondary-container text-secondary flex items-center justify-center text-[10px] font-bold">
                          SM
                        </div>
                        <span className="text-body-md">Sarah Miller</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sage-text text-label-md">24 Jun, 14:20</td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-success-teal/10 text-success-teal rounded-full text-[12px] font-semibold">
                        Success
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-primary-container text-primary-fixed rounded-full text-[12px] font-semibold flex items-center gap-1 w-fit">
                        <span className="material-symbols-outlined text-[14px]">local_shipping</span>
                        Shipped
                      </span>
                    </td>
                    <td className="px-8 py-5 font-bold text-deep-forest">IDR 850.000</td>
                    <td className="px-8 py-5 text-center">
                      <button className="material-symbols-outlined text-outline hover:text-primary transition-colors">
                        more_horiz
                      </button>
                    </td>
                  </tr>

                  <tr className="hover:bg-surface-container/20 transition-colors">
                    <td className="px-8 py-5 font-medium text-deep-forest">#GS-9280</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center text-[10px] font-bold">
                          JW
                        </div>
                        <span className="text-body-md">James Wilson</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sage-text text-label-md">24 Jun, 12:45</td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-tertiary-fixed/30 text-tertiary rounded-full text-[12px] font-semibold">
                        Pending
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-surface-container text-outline rounded-full text-[12px] font-semibold flex items-center gap-1 w-fit">
                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                        Processing
                      </span>
                    </td>
                    <td className="px-8 py-5 font-bold text-deep-forest">IDR 1.240.000</td>
                    <td className="px-8 py-5 text-center">
                      <button className="material-symbols-outlined text-outline hover:text-primary transition-colors">
                        more_horiz
                      </button>
                    </td>
                  </tr>

                  <tr className="hover:bg-surface-container/20 transition-colors">
                    <td className="px-8 py-5 font-medium text-deep-forest">#GS-9279</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-fixed text-primary flex items-center justify-center text-[10px] font-bold">
                          RK
                        </div>
                        <span className="text-body-md">Rina Kartika</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sage-text text-label-md">24 Jun, 09:15</td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-success-teal/10 text-success-teal rounded-full text-[12px] font-semibold">
                        Success
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-success-teal/10 text-success-teal rounded-full text-[12px] font-semibold flex items-center gap-1 w-fit">
                        <span className="material-symbols-outlined text-[14px]">check_circle</span>
                        Delivered
                      </span>
                    </td>
                    <td className="px-8 py-5 font-bold text-deep-forest">IDR 450.000</td>
                    <td className="px-8 py-5 text-center">
                      <button className="material-symbols-outlined text-outline hover:text-primary transition-colors">
                        more_horiz
                      </button>
                    </td>
                  </tr>

                  <tr className="hover:bg-surface-container/20 transition-colors">
                    <td className="px-8 py-5 font-medium text-deep-forest">#GS-9278</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center text-[10px] font-bold">
                          AL
                        </div>
                        <span className="text-body-md">Andy Lim</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sage-text text-label-md">23 Jun, 18:30</td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-alert-red/10 text-alert-red rounded-full text-[12px] font-semibold">
                        Failed
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-surface-variant/30 text-outline rounded-full text-[12px] font-semibold flex items-center gap-1 w-fit opacity-50">
                        <span className="material-symbols-outlined text-[14px]">cancel</span>
                        Cancelled
                      </span>
                    </td>
                    <td className="px-8 py-5 font-bold text-deep-forest">IDR 320.000</td>
                    <td className="px-8 py-5 text-center">
                      <button className="material-symbols-outlined text-outline hover:text-primary transition-colors">
                        more_horiz
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="p-6 bg-surface-container/20 flex items-center justify-center border-t border-surface-variant/30">
              <button className="text-leafy-green font-label-md hover:underline flex items-center gap-2">
                Show All Transactions
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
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
