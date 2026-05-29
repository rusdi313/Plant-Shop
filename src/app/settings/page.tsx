"use client"

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    setIsMounted(true);
    if (!localStorage.getItem('isLoggedIn')) {
      router.push('/login');
    }
  }, [router]);

  if (!isMounted) return null;

  return (
    <div className="flex-grow flex justify-center items-start pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop bg-surface min-h-[calc(100vh-80px)]">
      <div className="w-full max-w-4xl bg-surface-white rounded-xl shadow-[0_20px_40px_rgba(27,67,50,0.08)] border border-surface-variant overflow-hidden flex flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 bg-surface-container-lowest border-b md:border-b-0 md:border-r border-surface-variant flex-shrink-0 p-stack-md">
          <div className="mb-stack-lg hidden md:block">
            <h1 className="font-headline-sm text-headline-sm text-deep-forest">Settings</h1>
          </div>
          <nav aria-label="Settings Navigation" className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            <button 
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label-md text-label-md w-full text-left transition-colors whitespace-nowrap md:whitespace-normal ${activeTab === 'profile' ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-deep-forest'}`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'profile' ? "'FILL' 1" : "'FILL' 0" }}>person</span>
              Informasi Profil
            </button>
            <button 
              onClick={() => setActiveTab('address')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label-md text-label-md w-full text-left transition-colors whitespace-nowrap md:whitespace-normal ${activeTab === 'address' ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-deep-forest'}`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'address' ? "'FILL' 1" : "'FILL' 0" }}>location_on</span>
              Alamat Pengiriman
            </button>
            <button 
              onClick={() => setActiveTab('security')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label-md text-label-md w-full text-left transition-colors whitespace-nowrap md:whitespace-normal ${activeTab === 'security' ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-deep-forest'}`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'security' ? "'FILL' 1" : "'FILL' 0" }}>lock</span>
              Keamanan
            </button>
            
            <div className="mt-8 border-t border-surface-variant pt-4">
               <Link href="/profile" className="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-deep-forest font-label-md text-label-md w-full text-left transition-colors whitespace-nowrap md:whitespace-normal">
                <span className="material-symbols-outlined">arrow_back</span>
                Kembali ke Dashboard
              </Link>
              <button 
                onClick={() => { localStorage.removeItem('isLoggedIn'); router.push('/login'); }}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-alert-red hover:bg-error-container/30 font-label-md text-label-md w-full text-left transition-colors whitespace-nowrap md:whitespace-normal mt-2"
              >
                <span className="material-symbols-outlined">logout</span>
                Sign Out
              </button>
            </div>
          </nav>
        </aside>
        
        {/* Content Area */}
        <div className="flex-grow p-stack-lg md:p-section-gap bg-surface-white relative">
          {/* Tab: Profil */}
          {activeTab === 'profile' && (
            <section className="block animate-fade-in" id="tab-profile">
              <header className="mb-stack-lg">
                <h2 className="font-headline-md text-headline-md text-deep-forest">Informasi Profil</h2>
                <p className="font-body-md text-body-md text-sage-text mt-1">Perbarui foto dan detail pribadi Anda.</p>
              </header>
              <div className="flex flex-col gap-stack-lg">
                {/* Avatar Upload */}
                <div className="flex items-center gap-stack-md">
                  <div className="relative group">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-surface-variant shadow-sm relative">
                      <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD65VqvR84Q0mVszd7be7DTrMYprhn6bY2-RARqm3xZmbEiXBM8N-Zm68mrwT4MEFGB4qQiSq5YLhIKTUffj785fJs_-scOr69Xwd4wZrzWnroevKzplBVInxgNhDUdDtyZCdjVNQxVd5ardoD_YhqER5x1zZdkTXVSbwvCCeeiUuRJHsl3OzfhuqVKAPY0CwCoTQESjjllYydSwF3qosVuH1Q9JYRZndBT8m_PDQ4EdvZVlMAmYZ68KhdMyDm0fVgoq8jm7tfPyp0"/>
                    </div>
                    <label className="absolute bottom-0 right-0 bg-surface-white p-1.5 rounded-full border border-surface-variant shadow-sm cursor-pointer hover:bg-surface-container-low transition-colors" htmlFor="avatar-upload">
                      <span className="material-symbols-outlined text-primary text-[18px]">edit</span>
                      <input accept="image/*" className="hidden" id="avatar-upload" type="file"/>
                    </label>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-deep-forest">Foto Profil</span>
                    <span className="font-body-md text-[13px] text-sage-text">JPG, GIF atau PNG. Maks 2MB.</span>
                  </div>
                </div>
                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                  <div className="flex flex-col gap-1">
                    <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="first-name">Nama Depan</label>
                    <input type="text" id="first-name" defaultValue="Jane" className="w-full px-4 py-3 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 transition-colors text-on-surface font-body-md" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="last-name">Nama Belakang</label>
                    <input type="text" id="last-name" defaultValue="Doe" className="w-full px-4 py-3 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 transition-colors text-on-surface font-body-md" />
                  </div>
                  <div className="flex flex-col gap-1 md:col-span-2">
                    <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="email-address">Email Address</label>
                    <input type="email" id="email-address" defaultValue="jane.doe@example.com" className="w-full px-4 py-3 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 transition-colors text-on-surface font-body-md" />
                  </div>
                  <div className="flex flex-col gap-1 md:col-span-2">
                     <button className="w-fit py-3 px-6 bg-deep-forest text-surface-white font-label-md text-label-md rounded hover:bg-leafy-green transition-colors shadow-md mt-4">
                        Simpan Perubahan
                     </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Tab: Alamat */}
          {activeTab === 'address' && (
             <section className="block animate-fade-in" id="tab-address">
              <header className="mb-stack-lg">
                <h2 className="font-headline-md text-headline-md text-deep-forest">Alamat Pengiriman</h2>
                <p className="font-body-md text-body-md text-sage-text mt-1">Kelola alamat pengiriman Anda.</p>
              </header>
              <div className="bg-surface border border-outline-variant rounded-xl p-stack-md mb-stack-md flex justify-between items-start">
                 <div>
                    <h3 className="font-label-md text-label-md font-bold text-deep-forest">Rumah (Utama)</h3>
                    <p className="font-body-md text-body-md text-sage-text mt-1">Jane Doe<br/>123 Botanical Way, Apt 4B<br/>New York, NY 10001<br/>+1 (555) 000-0000</p>
                 </div>
                 <div className="flex gap-2">
                    <button className="text-primary hover:text-leafy-green transition-colors"><span className="material-symbols-outlined text-[20px]">edit</span></button>
                    <button className="text-alert-red hover:text-alert-red/80 transition-colors"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                 </div>
              </div>
              <button className="flex items-center gap-2 text-primary font-label-md text-label-md hover:underline">
                 <span className="material-symbols-outlined">add</span> Tambah Alamat Baru
              </button>
            </section>
          )}

          {/* Tab: Keamanan */}
          {activeTab === 'security' && (
             <section className="block animate-fade-in" id="tab-security">
              <header className="mb-stack-lg">
                <h2 className="font-headline-md text-headline-md text-deep-forest">Keamanan</h2>
                <p className="font-body-md text-body-md text-sage-text mt-1">Ubah password dan amankan akun Anda.</p>
              </header>
              <form className="flex flex-col gap-stack-md max-w-md">
                 <div className="flex flex-col gap-1">
                    <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="current-pwd">Password Saat Ini</label>
                    <input type="password" id="current-pwd" placeholder="••••••••" className="w-full px-4 py-3 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 transition-colors text-on-surface font-body-md" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="new-pwd">Password Baru</label>
                    <input type="password" id="new-pwd" placeholder="••••••••" className="w-full px-4 py-3 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 transition-colors text-on-surface font-body-md" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="confirm-pwd">Konfirmasi Password Baru</label>
                    <input type="password" id="confirm-pwd" placeholder="••••••••" className="w-full px-4 py-3 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 transition-colors text-on-surface font-body-md" />
                  </div>
                  <button type="button" className="w-fit py-3 px-6 bg-deep-forest text-surface-white font-label-md text-label-md rounded hover:bg-leafy-green transition-colors shadow-md mt-4">
                     Perbarui Password
                  </button>
              </form>
            </section>
          )}

        </div>
      </div>
    </div>
  )
}
