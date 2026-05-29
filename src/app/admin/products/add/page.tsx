'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AdminAddProductPage() {
  const [watering, setWatering] = useState('normal');
  const [light, setLight] = useState('tinggi');
  const [difficulty, setDifficulty] = useState(2);

  const handleMobileMenu = () => {
    alert('Mobile navigation functionality would slide out the sidebar from the left in a real implementation.');
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background font-body-md text-on-background selection:bg-leafy-green/30">
      {/* Sidebar Navigation */}
      <aside className="hidden md:flex flex-col w-64 bg-deep-forest text-surface-white shrink-0 sticky top-0 h-screen">
        <div className="p-6">
          <h1 className="font-headline-md text-headline-md font-bold tracking-tight m-0">GreenSpace</h1>
          <p className="text-[10px] text-primary-fixed opacity-60 uppercase tracking-[0.2em] mt-1 m-0">Admin Portal</p>
        </div>
        <nav className="flex-1 px-4 mt-4 space-y-2 overflow-y-auto custom-scrollbar">
          <Link
            className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl transition-colors text-surface-white"
            href="/admin"
          >
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-label-md text-label-md">Overview</span>
          </Link>
          <Link
            className="flex items-center gap-3 px-4 py-3 bg-leafy-green rounded-xl text-surface-white"
            href="/admin/products"
          >
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="font-label-md text-label-md">Products</span>
          </Link>
          <Link
            className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl transition-colors text-surface-white"
            href="/admin/orders"
          >
            <span className="material-symbols-outlined">shopping_bag</span>
            <span className="font-label-md text-label-md">Orders</span>
          </Link>
          <Link
            className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl transition-colors text-surface-white"
            href="#"
          >
            <span className="material-symbols-outlined">group</span>
            <span className="font-label-md text-label-md">Customers</span>
          </Link>
          <Link
            className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl transition-colors text-surface-white"
            href="#"
          >
            <span className="material-symbols-outlined">analytics</span>
            <span className="font-label-md text-label-md">Reports</span>
          </Link>

          <div className="pt-6 border-t border-white/10 mt-6 space-y-2">
            <Link
              className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl transition-colors text-surface-white"
              href="#"
            >
              <span className="material-symbols-outlined">settings</span>
              <span className="font-label-md text-label-md">Settings</span>
            </Link>
            <Link
              className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl text-alert-red/80"
              href="/"
            >
              <span className="material-symbols-outlined">logout</span>
              <span className="font-label-md text-label-md">Logout</span>
            </Link>
          </div>
        </nav>

        <div className="p-6 bg-primary-container/20 mt-auto">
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
      <main className="flex-1 flex flex-col min-h-screen overflow-y-auto custom-scrollbar">
        {/* Top App Bar */}
        <header className="sticky top-0 z-30 bg-surface-white/80 backdrop-blur-md h-20 px-8 flex items-center justify-between border-b border-surface-variant/50">
          <div className="flex flex-col">
            <h2 className="font-headline-sm text-headline-sm text-deep-forest m-0">Tambah Produk Baru</h2>
            <p className="text-sage-text text-[12px] m-0">Create new inventory</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container transition-colors relative">
                <span className="material-symbols-outlined text-deep-forest">notifications</span>
                <span className="absolute top-2 right-2 w-2 h-2 bg-alert-red rounded-full"></span>
              </button>
              <button
                className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-deep-forest text-surface-white"
                onClick={handleMobileMenu}
              >
                <span className="material-symbols-outlined">menu</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 max-w-container-max mx-auto w-full">
          {/* Header Actions */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-deep-forest m-0">Tambah Produk Baru</h1>
              <p className="font-body-md text-sage-text m-0 mt-1">Isi detail di bawah ini untuk menambahkan koleksi tanaman baru.</p>
            </div>
            <div className="flex gap-3">
              <Link href="/admin/products" className="px-6 py-2 border border-primary text-primary font-label-md text-label-md rounded-lg hover:bg-primary/5 transition-colors active:scale-95 inline-flex items-center justify-center">
                Batal
              </Link>
              <button className="px-6 py-2 bg-deep-forest text-white font-label-md text-label-md rounded-lg hover:bg-leafy-green transition-all shadow-[0_4px_12px_rgba(27,67,50,0.15)] active:scale-95 cursor-pointer">
                Simpan Produk
              </button>
            </div>
          </div>

          <form className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            {/* Left Column: Primary Details & Media */}
            <div className="lg:col-span-8 space-y-gutter">
              {/* Media Section */}
              <section className="bg-surface-white p-8 rounded-xl shadow-[0_20px_40px_rgba(27,67,50,0.08)] hover:-translate-y-1 transition-transform duration-300">
                <h2 className="font-headline-sm text-headline-sm text-deep-forest mb-6 m-0">Media Produk</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Main Upload Placeholder */}
                  <div className="md:col-span-2 relative group cursor-pointer border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center min-h-[300px] hover:border-primary transition-colors bg-surface-container-low overflow-hidden">
                    <img 
                      alt="Monstera Deliciosa Placeholder"
                      className="absolute inset-0 w-full h-auto object-cover opacity-20 group-hover:opacity-10 transition-opacity" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOwDDmcdmxVpSF1onfJ5PIXgcTN23gN0QPb0w68G7zIfJT1G4cM8Df7eB6cZI8ojN-UC7OVdzQCfo4AkI9qGOpvRLa50vnkN1CKB9Q0Pbn_TyrXjlfIFDQRz7MTOFLybZ4GIO8V6Ot5kQydOdAclzorrEsJwynlZF8yznowXXFQJ6h0LR9BkLqTCKnR22unQVwbwYA19duwYRTCchBBh5RnsHOlzDi2t7pO5-NZj3A1bSjd2n-ooGJA73ZXm9gUe4bqdu8wVbp3xE"
                    />
                    <div className="relative z-10 text-center px-4">
                      <span className="material-symbols-outlined text-4xl text-primary mb-2">cloud_upload</span>
                      <p className="font-label-md text-label-md text-deep-forest m-0">Klik untuk unggah atau seret gambar utama</p>
                      <p className="text-xs text-sage-text mt-1 m-0">PNG, JPG up to 10MB (Rekomendasi: 1200x1200px)</p>
                    </div>
                  </div>
                  
                  {/* Secondary Upload Slots */}
                  <div className="grid grid-cols-1 gap-4">
                    <div className="border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center h-full min-h-[142px] hover:border-primary transition-colors bg-surface-container-low cursor-pointer group">
                      <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">add_a_photo</span>
                      <span className="text-xs text-sage-text font-label-md mt-2">Tambah Detail</span>
                    </div>
                    <div className="border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center h-full min-h-[142px] hover:border-primary transition-colors bg-surface-container-low cursor-pointer group">
                      <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">add_a_photo</span>
                      <span className="text-xs text-sage-text font-label-md mt-2">Tambah Detail</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Basic Information */}
              <section className="bg-surface-white p-8 rounded-xl shadow-[0_20px_40px_rgba(27,67,50,0.08)] hover:-translate-y-1 transition-transform duration-300">
                <h2 className="font-headline-sm text-headline-sm text-deep-forest mb-6 m-0">Informasi Dasar</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Nama Produk</label>
                    <input className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md" placeholder="Contoh: Monstera Deliciosa" required type="text"/>
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Nama Ilmiah</label>
                    <input className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md" placeholder="Contoh: Monstera deliciosa Liebm." type="text"/>
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Kategori</label>
                    <select className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md cursor-pointer">
                      <option>Indoor Plants</option>
                      <option>Low Light Plants</option>
                      <option>Office Plants</option>
                      <option>Succulents</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Deskripsi Produk</label>
                    <textarea className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md custom-scrollbar resize-y" placeholder="Tuliskan cerita dan keunikan tanaman ini..." rows={5}></textarea>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column: Inventory & Care Guide */}
            <div className="lg:col-span-4 space-y-gutter">
              {/* Pricing & Stock */}
              <section className="bg-surface-white p-8 rounded-xl shadow-[0_20px_40px_rgba(27,67,50,0.08)] hover:-translate-y-1 transition-transform duration-300">
                <h2 className="font-headline-sm text-headline-sm text-deep-forest mb-6 m-0">Inventaris</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Harga (IDR)</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-sage-text">Rp</span>
                      <input className="w-full bg-surface-bright border border-outline-variant rounded-lg pl-12 pr-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-price-display text-price-display" placeholder="150.000" type="number"/>
                    </div>
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Jumlah Stok</label>
                    <input className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md" placeholder="24" type="number"/>
                  </div>
                </div>
              </section>

              {/* Care Guide (Special Layout) */}
              <section className="bg-surface-white p-8 rounded-xl shadow-[0_20px_40px_rgba(27,67,50,0.08)] hover:-translate-y-1 transition-transform duration-300">
                <h2 className="font-headline-sm text-headline-sm text-deep-forest mb-6 m-0">Care Guide</h2>
                <div className="space-y-8">
                  {/* Watering */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="material-symbols-outlined text-primary">water_drop</span>
                      <label className="font-label-md text-label-md text-deep-forest m-0">Penyiraman</label>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <label 
                        className={`flex flex-col items-center p-3 rounded-lg border cursor-pointer transition-colors group ${watering === 'jarang' ? 'border-primary bg-secondary-container' : 'border-outline-variant hover:bg-secondary-container'}`}
                        onClick={() => setWatering('jarang')}
                      >
                        <input className="hidden" name="watering" type="radio" checked={watering === 'jarang'} readOnly />
                        <span className={`text-xs font-label-md ${watering === 'jarang' ? 'text-primary' : 'text-sage-text group-hover:text-primary'}`}>Jarang</span>
                      </label>
                      <label 
                        className={`flex flex-col items-center p-3 rounded-lg border cursor-pointer transition-colors group ${watering === 'normal' ? 'border-primary bg-secondary-container' : 'border-outline-variant hover:bg-secondary-container'}`}
                        onClick={() => setWatering('normal')}
                      >
                        <input className="hidden" name="watering" type="radio" checked={watering === 'normal'} readOnly />
                        <span className={`text-xs font-label-md ${watering === 'normal' ? 'text-primary' : 'text-sage-text group-hover:text-primary'}`}>Normal</span>
                      </label>
                      <label 
                        className={`flex flex-col items-center p-3 rounded-lg border cursor-pointer transition-colors group ${watering === 'sering' ? 'border-primary bg-secondary-container' : 'border-outline-variant hover:bg-secondary-container'}`}
                        onClick={() => setWatering('sering')}
                      >
                        <input className="hidden" name="watering" type="radio" checked={watering === 'sering'} readOnly />
                        <span className={`text-xs font-label-md ${watering === 'sering' ? 'text-primary' : 'text-sage-text group-hover:text-primary'}`}>Sering</span>
                      </label>
                    </div>
                  </div>

                  {/* Light */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="material-symbols-outlined text-primary">light_mode</span>
                      <label className="font-label-md text-label-md text-deep-forest m-0">Kebutuhan Cahaya</label>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <label 
                        className={`flex flex-col items-center p-3 rounded-lg border cursor-pointer transition-colors group ${light === 'rendah' ? 'border-primary bg-secondary-container' : 'border-outline-variant hover:bg-secondary-container'}`}
                        onClick={() => setLight('rendah')}
                      >
                        <input className="hidden" name="light" type="radio" checked={light === 'rendah'} readOnly />
                        <span className={`text-xs font-label-md ${light === 'rendah' ? 'text-primary' : 'text-sage-text group-hover:text-primary'}`}>Rendah</span>
                      </label>
                      <label 
                        className={`flex flex-col items-center p-3 rounded-lg border cursor-pointer transition-colors group ${light === 'sedang' ? 'border-primary bg-secondary-container' : 'border-outline-variant hover:bg-secondary-container'}`}
                        onClick={() => setLight('sedang')}
                      >
                        <input className="hidden" name="light" type="radio" checked={light === 'sedang'} readOnly />
                        <span className={`text-xs font-label-md ${light === 'sedang' ? 'text-primary' : 'text-sage-text group-hover:text-primary'}`}>Sedang</span>
                      </label>
                      <label 
                        className={`flex flex-col items-center p-3 rounded-lg border cursor-pointer transition-colors group ${light === 'tinggi' ? 'border-primary bg-secondary-container' : 'border-outline-variant hover:bg-secondary-container'}`}
                        onClick={() => setLight('tinggi')}
                      >
                        <input className="hidden" name="light" type="radio" checked={light === 'tinggi'} readOnly />
                        <span className={`text-xs font-label-md ${light === 'tinggi' ? 'text-primary' : 'text-sage-text group-hover:text-primary'}`}>Tinggi</span>
                      </label>
                    </div>
                  </div>

                  {/* Difficulty */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="material-symbols-outlined text-primary">star</span>
                      <label className="font-label-md text-label-md text-deep-forest m-0">Tingkat Kesulitan</label>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-label-md text-sage-text">
                        <span>Pemula</span>
                        <span>Ahli</span>
                      </div>
                      <input 
                        className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary outline-none" 
                        max="5" 
                        min="1" 
                        step="1" 
                        type="range" 
                        value={difficulty}
                        onChange={(e) => setDifficulty(parseInt(e.target.value))}
                      />
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </form>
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
