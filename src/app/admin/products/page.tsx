'use client';

import React from 'react';
import Link from 'next/link';

export default function AdminProductsPage() {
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
            className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:px-4 md:py-3 bg-leafy-green rounded-xl text-surface-white min-w-[60px] md:min-w-0"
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
              <h2 className="font-headline-sm text-headline-sm text-deep-forest m-0">Product Management</h2>
              <p className="text-sage-text text-[12px] m-0">Manage your inventory</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group hidden sm:block">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">
                search
              </span>
              <input
                className="bg-surface-container border-none rounded-full pl-10 pr-4 py-2 w-64 focus:ring-2 focus:ring-primary text-body-md transition-all outline-none"
                placeholder="Search products..."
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
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-2">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-deep-forest mb-2 m-0">Manajemen Produk</h1>
              <p className="text-sage-text font-body-md max-w-2xl m-0">Kelola inventaris GreenSpace Anda. Tambahkan tanaman baru, perbarui stok, dan atur produk unggulan untuk pelanggan Anda.</p>
            </div>
            <Link href="/admin/products/add" className="flex items-center gap-2 bg-deep-forest text-surface-white px-6 py-3 rounded-xl font-label-md text-label-md hover:bg-leafy-green transition-all transform hover:-translate-y-1 active:scale-95 shrink-0">
              <span className="material-symbols-outlined">add</span>
              Tambah Produk Baru
            </Link>
          </div>

          {/* Filters & Search Mobile */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-8">
            <div className="md:col-span-8 flex flex-wrap gap-3">
              <button className="px-5 py-2 rounded-full bg-primary text-surface-white font-label-md text-label-md">Semua</button>
              <button className="px-5 py-2 rounded-full bg-secondary-container text-deep-forest font-label-md text-label-md hover:bg-secondary-fixed transition-colors">Indoor</button>
              <button className="px-5 py-2 rounded-full bg-secondary-container text-deep-forest font-label-md text-label-md hover:bg-secondary-fixed transition-colors">Outdoor</button>
              <button className="px-5 py-2 rounded-full bg-secondary-container text-deep-forest font-label-md text-label-md hover:bg-secondary-fixed transition-colors">Succulents</button>
              <button className="px-5 py-2 rounded-full bg-secondary-container text-deep-forest font-label-md text-label-md hover:bg-secondary-fixed transition-colors">Care Kits</button>
            </div>
            <div className="md:col-span-4">
              <div className="relative w-full">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">filter_list</span>
                <select className="w-full pl-12 pr-4 py-3 bg-surface-white border border-outline-variant rounded-xl appearance-none focus:ring-2 focus:ring-primary focus:border-primary text-label-md outline-none cursor-pointer">
                  <option>Urutkan: Terbaru</option>
                  <option>Harga: Terendah</option>
                  <option>Harga: Tertinggi</option>
                  <option>Stok: Terendah</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Table Card */}
          <div className="bg-surface-white rounded-2xl shadow-[0_20px_40px_rgba(27,67,50,0.08)] overflow-hidden border border-surface-variant">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="bg-surface-container/50 border-b border-surface-variant">
                    <th className="px-6 py-4 font-label-md text-label-md text-sage-text uppercase tracking-wider">Foto</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-sage-text uppercase tracking-wider">Nama Produk</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-sage-text uppercase tracking-wider">Kategori</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-sage-text uppercase tracking-wider">Harga</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-sage-text uppercase tracking-wider">Stok</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-sage-text uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 font-label-md text-label-md text-sage-text uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-variant">
                  {/* Row 1 */}
                  <tr className="hover:bg-surface-container-low transition-colors group">
                    <td className="px-6 py-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container">
                        <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxUh--23QT6xJYOraLoOJHwDhBOC84cGFeH62mmexth1Y1gmKBopEy_GT6jiY-1dR7M-FhtvU6NW9aAlrFCdgY8HQEpOwYS099sUpio1PFTHzn4mPF4Oc84zmBuTBr5zGgvN7-_gZxLanhm2NjQqOugWxkIvzHWgVCcZ2juRtnUIPSlGfuu_XNDVRR-qxvLCCIt0MEvSIQVLChyADW_UzrrJB2NiFYlEFwQAXWml31VHHB-i75Cije3NgM9mcvj_SMERuu-Q0BD6c" alt="Monstera" />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-headline-sm text-headline-sm text-deep-forest m-0">Monstera Deliciosa</div>
                      <div className="text-xs text-outline font-label-md mt-1">SKU: GS-MON-01</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-secondary-container text-deep-forest rounded-full text-xs font-label-md">Indoor</span>
                    </td>
                    <td className="px-6 py-4 font-label-md text-deep-forest">Rp 250.000</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-body-md">42</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1 text-success-teal font-label-md text-xs">
                        <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        Featured
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 text-outline hover:text-primary hover:bg-primary-fixed rounded-lg transition-all"><span className="material-symbols-outlined">edit</span></button>
                        <button className="p-2 text-outline hover:text-error hover:bg-error-container rounded-lg transition-all"><span className="material-symbols-outlined">delete</span></button>
                      </div>
                    </td>
                  </tr>
                  {/* Row 2 (Low Stock) */}
                  <tr className="hover:bg-surface-container-low transition-colors group">
                    <td className="px-6 py-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container">
                        <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq286tjjlLCswMq5RQUtjPGhKWKvwWsE9X2J6p5ATrGlv7PEvPr-ePsVKEX5qqhs70Ka6hFUNzj5OIgUQ-voFLzQ2KpzR1TkDuRb6sVJ7uhO3_2k0Fc26UXc6RFHcKCIda9pPlKNIK8SS9vrOOZNc8P_62-2zILXVHxsz2wTc8pvoQfn3gIVMeCuLON7VHtOWX5JsUVzgEQ57W9qqhKVe3GOX9xyU6D5QbL_vlw2k3_5rBRkAAZZdvh-it4_ejrSzjvkJ84MC13lg" alt="Fiddle Leaf Fig" />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-headline-sm text-headline-sm text-deep-forest m-0">Fiddle Leaf Fig</div>
                      <div className="text-xs text-outline font-label-md mt-1">SKU: GS-FIC-04</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-secondary-container text-deep-forest rounded-full text-xs font-label-md">Indoor</span>
                    </td>
                    <td className="px-6 py-4 font-label-md text-deep-forest">Rp 480.000</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className="font-body-md text-error font-bold">5</span>
                        <span className="inline-block px-2 py-0.5 bg-error-container text-error rounded text-[10px] uppercase font-bold text-center">Stok Rendah</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-outline font-label-md text-xs">Standard</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 text-outline hover:text-primary hover:bg-primary-fixed rounded-lg transition-all"><span className="material-symbols-outlined">edit</span></button>
                        <button className="p-2 text-outline hover:text-error hover:bg-error-container rounded-lg transition-all"><span className="material-symbols-outlined">delete</span></button>
                      </div>
                    </td>
                  </tr>
                  {/* Row 3 */}
                  <tr className="hover:bg-surface-container-low transition-colors group">
                    <td className="px-6 py-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container">
                        <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvkhW_V9j6JQ6oh_sIGqzcQrCPM36aiWpiwIDxLjfvD73HktkJNPqcsDbMo8L85TuwmM2fmXkv5AANMmwvGIeGUYJPubM7nDA4vaZXtjZHJ78VTn44i-MwRCjifpQ5rnU5LOo8BJwzeE8Ut7FWbYyQ3xvV4_eGocxqx81QVKPFu-acHBM6x0zh3cbxtcCqioSDT-9-OWpnYSMXKOLAvavRFwRxpZ1_xv5rB6-4shEO5zzUsda0AgORqODtxLXspmEob5ALQUu3yds" alt="Terrarium" />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-headline-sm text-headline-sm text-deep-forest m-0">Terrarium Kit M</div>
                      <div className="text-xs text-outline font-label-md mt-1">SKU: GS-TER-09</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-secondary-container text-deep-forest rounded-full text-xs font-label-md">Care Kits</span>
                    </td>
                    <td className="px-6 py-4 font-label-md text-deep-forest">Rp 125.000</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-body-md">112</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1 text-success-teal font-label-md text-xs">
                        <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        Featured
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 text-outline hover:text-primary hover:bg-primary-fixed rounded-lg transition-all"><span className="material-symbols-outlined">edit</span></button>
                        <button className="p-2 text-outline hover:text-error hover:bg-error-container rounded-lg transition-all"><span className="material-symbols-outlined">delete</span></button>
                      </div>
                    </td>
                  </tr>
                  {/* Row 4 (Out of Stock) */}
                  <tr className="hover:bg-surface-container-low transition-colors group bg-surface-container-lowest/50 opacity-70">
                    <td className="px-6 py-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container grayscale">
                        <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxTPtL24MZ4aPsvwFxwaSRTIF8MbjeRJpe9cTN0dAN_W-Hq7qBeLhOnYlvDOb8WxXJ7hD4hrvCvsF6E-BlX1bw-OqoQnys2HSEy6mpAWYklfUnM71PEqwOfKI-o-daKVIiq_sMLQ4AWN-YWG9Pua74RZpAUPLJ2hCiwAuSZswaYe3L0mg4QMJIShdwqIi374IxaT5AbcA4MMGaEn7ZjNS3N5PZoPoZM96SmeBYwKnOrcjO_DDF-ncXSC-A-8IYmCBSY3WU6nHI8Ew" alt="Snake Plant" />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-headline-sm text-headline-sm text-deep-forest m-0">Snake Plant Laurentii</div>
                      <div className="text-xs text-outline font-label-md mt-1">SKU: GS-SNA-02</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-secondary-container text-deep-forest rounded-full text-xs font-label-md">Indoor</span>
                    </td>
                    <td className="px-6 py-4 font-label-md text-deep-forest">Rp 185.000</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className="font-body-md text-outline font-bold">0</span>
                        <span className="inline-block px-2 py-0.5 bg-surface-variant text-outline rounded text-[10px] uppercase font-bold text-center">Habis</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-outline font-label-md text-xs">Standard</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 text-outline hover:text-primary hover:bg-primary-fixed rounded-lg transition-all"><span className="material-symbols-outlined">edit</span></button>
                        <button className="p-2 text-outline hover:text-error hover:bg-error-container rounded-lg transition-all"><span className="material-symbols-outlined">delete</span></button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <div className="px-6 py-4 bg-surface-container/30 border-t border-surface-variant flex items-center justify-between">
              <span className="text-label-md text-sage-text">Showing 1 to 4 of 24 entries</span>
              <div className="flex gap-2">
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant hover:bg-surface-white transition-colors">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-surface-white font-label-md">1</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant hover:bg-surface-white transition-colors font-label-md">2</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant hover:bg-surface-white transition-colors font-label-md">3</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant hover:bg-surface-white transition-colors">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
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
