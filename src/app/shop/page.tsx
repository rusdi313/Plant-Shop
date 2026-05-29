"use client";
import Link from "next/link";
import { useState } from "react";

const FilterContent = () => (
  <>
    {/* Categories */}
    <div className="mb-6">
      <h4 className="font-label-md text-label-md text-on-surface mb-3 font-semibold">Kategori</h4>
      <div className="space-y-2">
        <label className="flex items-center space-x-2 cursor-pointer group">
          <input defaultChecked className="form-checkbox text-primary-container border-outline rounded focus:ring-primary-container" type="checkbox"/>
          <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Semua Tanaman</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer group">
          <input className="form-checkbox text-primary-container border-outline rounded focus:ring-primary-container" type="checkbox"/>
          <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Indoor</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer group">
          <input className="form-checkbox text-primary-container border-outline rounded focus:ring-primary-container" type="checkbox"/>
          <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Outdoor</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer group">
          <input className="form-checkbox text-primary-container border-outline rounded focus:ring-primary-container" type="checkbox"/>
          <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Succulent</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer group">
          <input className="form-checkbox text-primary-container border-outline rounded focus:ring-primary-container" type="checkbox"/>
          <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Air Purifying</span>
        </label>
      </div>
    </div>
    
    {/* Price Range */}
    <div className="mb-6">
      <h4 className="font-label-md text-label-md text-on-surface mb-3 font-semibold">Rentang Harga</h4>
      <div className="flex items-center space-x-2 mb-2">
        <input className="w-full form-input rounded-md border-outline-variant focus:border-primary focus:ring-0 font-body-md text-body-md px-2 py-1" placeholder="Min" type="text"/>
        <span className="text-on-surface-variant">-</span>
        <input className="w-full form-input rounded-md border-outline-variant focus:border-primary focus:ring-0 font-body-md text-body-md px-2 py-1" placeholder="Max" type="text"/>
      </div>
      <input className="w-full accent-primary-container" max="100" min="0" type="range"/>
    </div>
    
    {/* Care Level */}
    <div className="mb-6">
      <h4 className="font-label-md text-label-md text-on-surface mb-3 font-semibold">Tingkat Perawatan</h4>
      <div className="space-y-2">
        <label className="flex items-center space-x-2 cursor-pointer group">
          <input className="form-checkbox text-primary-container border-outline rounded focus:ring-primary-container" type="checkbox"/>
          <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Mudah (Pemula)</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer group">
          <input className="form-checkbox text-primary-container border-outline rounded focus:ring-primary-container" type="checkbox"/>
          <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Menengah</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer group">
          <input className="form-checkbox text-primary-container border-outline rounded focus:ring-primary-container" type="checkbox"/>
          <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Ahli</span>
        </label>
      </div>
    </div>
    
    {/* Size */}
    <div>
      <h4 className="font-label-md text-label-md text-on-surface mb-3 font-semibold">Ukuran</h4>
      <div className="flex flex-wrap gap-2">
        <button className="px-3 py-1 rounded-full border border-outline-variant font-label-md text-label-md text-on-surface-variant hover:border-primary hover:text-primary transition-colors">Kecil</button>
        <button className="px-3 py-1 rounded-full bg-secondary text-surface-white font-label-md text-label-md border border-secondary transition-colors">Sedang</button>
        <button className="px-3 py-1 rounded-full border border-outline-variant font-label-md text-label-md text-on-surface-variant hover:border-primary hover:text-primary transition-colors">Besar</button>
      </div>
    </div>
  </>
);

export default function ShopPage() {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  return (
    <div className="flex-grow max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop pt-28 md:pt-32 pb-stack-lg">
      {/* Breadcrumb & Header */}
      <div className="mb-stack-lg">
        <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl text-deep-forest mb-stack-md text-center ">Koleksi Tanaman Kami</h1>
        <p className="font-body-lg text-body-lg text-sage-text max-w-2xl mx-auto text-center">
          Temukan berbagai jenis tanaman hias pilihan untuk melengkapi ruang hijau Anda. Dari tanaman pembersih udara hingga sukulen yang mudah dirawat, kami menyediakan yang terbaik untuk Anda.
        </p>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-gutter">
        {/* Sidebar Filter (Desktop) */}
        <aside className="hidden lg:block w-64 flex-shrink-0 space-y-stack-md">
          <div className="bg-surface-white rounded-xl p-stack-md botanical-shadow">
            <h3 className="font-headline-sm text-headline-sm text-deep-forest mb-4 border-b border-surface-container-high pb-2">Filter</h3>
            
            <FilterContent />
          </div>
        </aside>

        {/* Product Area */}
        <div className="flex-grow">
          {/* Product Grid Header */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-stack-md gap-4 bg-surface-white p-4 rounded-xl botanical-shadow">
            <div className="font-body-md text-body-md text-on-surface-variant">
              Menampilkan <strong>24</strong> tanaman
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              {/* Search */}
              <div className="relative w-full sm:w-64">
                <span className="material-symbols-outlined absolute left-3 top-1/2 transform -translate-y-1/2 text-outline">search</span>
                <input className="w-full form-input pl-10 pr-4 py-2 rounded-lg border-outline-variant focus:border-primary focus:ring-0 font-body-md text-body-md" placeholder="Cari tanaman..." type="text"/>
              </div>
              {/* Sort */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <label className="font-label-md text-label-md text-on-surface-variant whitespace-nowrap">Urutkan:</label>
                <select className="form-select rounded-lg border-outline-variant focus:border-primary focus:ring-0 font-body-md text-body-md py-2 pl-3 pr-10 w-full sm:w-auto bg-transparent">
                  <option>Terbaru</option>
                  <option>Harga Terendah</option>
                  <option>Harga Tertinggi</option>
                  <option>Best Seller</option>
                </select>
              </div>
              {/* Mobile Filter Toggle */}
              <button 
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden flex items-center justify-center gap-2 px-4 py-2 bg-surface-container-high rounded-lg text-deep-forest font-label-md text-label-md w-full sm:w-auto"
              >
                <span className="material-symbols-outlined text-[20px]">filter_list</span>
                Filter
              </button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-gutter">
            
            {/* Product Card 1 */}
            <div className="group bg-surface-white rounded-xl overflow-hidden botanical-shadow botanical-shadow-hover transition-all duration-300 flex flex-col h-full">
              <Link href="/shop/p1" className="relative aspect-[4/5] bg-surface-container-low overflow-hidden product-image-container block">
                <img alt="Monstera Deliciosa" className="w-full h-full object-cover transition-transform duration-500 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRsHCLwI4fT8EsGEPE0EYDxdQ1plF2O931dp2at5PnGuFGmLHzEsSUZ87HQQRf-7_CLhpyjvBj-jN2cwKoJHK01iiw4oab4KXiKhYzmw6sGKlTEZb7O6I-sAzt0eeKHwPDm7h3AOap4Q46O6TcVqELGzSx_RtyhO__ps8NlnmOHlyI79MDcG-pdlXxjcVB-jVIczLhBR4pLVFAWev_Obn9c0hS8PMF1BwnpdBohclPgNs0eDX2yO7zwWa_ZlbYZb6IECydX-LPLoU"/>
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  <span className="bg-primary text-on-primary font-label-md text-[10px] px-2 py-1 rounded-sm uppercase tracking-wider">Best Seller</span>
                </div>
                <div role="button" className="absolute top-2 right-2 p-2 bg-surface-white/80 backdrop-blur-sm rounded-full text-outline-variant hover:text-alert-red transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                  <span className="material-symbols-outlined text-[20px]">favorite</span>
                </div>
              </Link>
              <div className="p-4 flex flex-col flex-grow">
                <div className="mb-1 text-xs text-sage-text font-label-md italic">Monstera deliciosa</div>
                <h3 className="font-headline-sm text-[18px] text-deep-forest mb-2 line-clamp-1">Monstera Deliciosa</h3>
                <div className="flex items-center gap-2 mb-3 mt-auto">
                  <span className="material-symbols-outlined text-[16px] text-primary" style={{fontVariationSettings: "'FILL' 1"}}>water_drop</span>
                  <span className="text-xs text-on-surface-variant">Perawatan Mudah</span>
                </div>
                <div className="flex items-center justify-between mt-2 pt-3 border-t border-surface-container-high">
                  <span className="font-price-display text-price-display text-primary-container">IDR 250.000</span>
                  <button className="w-8 h-8 flex items-center justify-center bg-primary text-surface-white rounded-full hover:bg-leafy-green hover:-translate-y-1 transition-all">
                    <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="group bg-surface-white rounded-xl overflow-hidden botanical-shadow botanical-shadow-hover transition-all duration-300 flex flex-col h-full">
              <Link href="/shop/p2" className="relative aspect-[4/5] bg-surface-container-low overflow-hidden product-image-container block">
                <img alt="Snake Plant" className="w-full h-full object-cover transition-transform duration-500 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5HMtGLaza4d5harawcaU2IIB6OhLrTbASqQouV2XciqLDzDMrAeoXcwbMQ9YnvpVivpdvh8-fwSVkrnbiXxYtM41ObVfpjBb30gJHZUnh1j_NelMFjNT_8EeGrNumZWOwOTlF8U-qcZHw-QSja3g_URv2Q4-1zQTFR9fErq0nuH0NLzyRRj1Ypy3inZKYxX7Iv_kGBsx77S14oJip5ZK1r9VAfyf7qXa9umB0tf8Vrb6T-DllPCfJx09n8ls9WF1qE6O8foHmjOo"/>
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  <span className="bg-success-teal text-surface-white font-label-md text-[10px] px-2 py-1 rounded-sm uppercase tracking-wider">Air Purifying</span>
                </div>
                <div role="button" className="absolute top-2 right-2 p-2 bg-surface-white/80 backdrop-blur-sm rounded-full text-outline-variant hover:text-alert-red transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                  <span className="material-symbols-outlined text-[20px]">favorite</span>
                </div>
              </Link>
              <div className="p-4 flex flex-col flex-grow">
                <div className="mb-1 text-xs text-sage-text font-label-md italic">Sansevieria trifasciata</div>
                <h3 className="font-headline-sm text-[18px] text-deep-forest mb-2 line-clamp-1">Snake Plant</h3>
                <div className="flex items-center gap-2 mb-3 mt-auto">
                  <span className="material-symbols-outlined text-[16px] text-primary" style={{fontVariationSettings: "'FILL' 1"}}>light_mode</span>
                  <span className="text-xs text-on-surface-variant">Toleran Cahaya Rendah</span>
                </div>
                <div className="flex items-center justify-between mt-2 pt-3 border-t border-surface-container-high">
                  <span className="font-price-display text-price-display text-primary-container">IDR 120.000</span>
                  <button className="w-8 h-8 flex items-center justify-center bg-primary text-surface-white rounded-full hover:bg-leafy-green hover:-translate-y-1 transition-all">
                    <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="group bg-surface-white rounded-xl overflow-hidden botanical-shadow botanical-shadow-hover transition-all duration-300 flex flex-col h-full">
              <Link href="/shop/p3" className="relative aspect-[4/5] bg-surface-container-low overflow-hidden product-image-container block">
                <img alt="Calathea Orbifolia" className="w-full h-full object-cover transition-transform duration-500 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVlHYNlzKu9Gq3u7XkEdKrZBYJQ5xYTdwzY8xe5CYGXM5SDh8QoVGjhXL5WGq0cmWSCroJk_aLYiPn4xB7sK8pS9LHy1pO8IMVEM622ujdZtP_y4gKr2MlMtPUIcLP0IclEeYFnPWtnJyv1iRZBOGAdn06_AlVseiKPS6Z8md76k23PerZ4tkmIN782HWU8ga24Vsr4n5TJMWbsW8cClNDyp9qeVIi693_SDF1Dm2AudAvD_DbGcl-TwqNwotVtdQY53kVHnpbX04"/>
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  <span className="bg-tertiary-container text-on-tertiary-container font-label-md text-[10px] px-2 py-1 rounded-sm uppercase tracking-wider">New</span>
                </div>
                <div role="button" className="absolute top-2 right-2 p-2 bg-surface-white/80 backdrop-blur-sm rounded-full text-alert-red transition-colors opacity-100">
                  <span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>favorite</span>
                </div>
              </Link>
              <div className="p-4 flex flex-col flex-grow">
                <div className="mb-1 text-xs text-sage-text font-label-md italic">Calathea orbifolia</div>
                <h3 className="font-headline-sm text-[18px] text-deep-forest mb-2 line-clamp-1">Calathea Orbifolia</h3>
                <div className="flex items-center gap-2 mb-3 mt-auto">
                  <span className="material-symbols-outlined text-[16px] text-alert-red" style={{fontVariationSettings: "'FILL' 1"}}>warning</span>
                  <span className="text-xs text-on-surface-variant">Perawatan Menengah</span>
                </div>
                <div className="flex items-center justify-between mt-2 pt-3 border-t border-surface-container-high">
                  <span className="font-price-display text-price-display text-primary-container">IDR 185.000</span>
                  <button className="w-8 h-8 flex items-center justify-center bg-primary text-surface-white rounded-full hover:bg-leafy-green hover:-translate-y-1 transition-all">
                    <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Product Card 4 */}
            <div className="group bg-surface-white rounded-xl overflow-hidden botanical-shadow botanical-shadow-hover transition-all duration-300 flex flex-col h-full">
              <Link href="/shop/p4" className="relative aspect-[4/5] bg-surface-container-low overflow-hidden product-image-container block">
                <img alt="Succulent Mix" className="w-full h-full object-cover transition-transform duration-500 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAHrlLKJLSrw3hRZ5gP2EMHv3MvoGEaljmZ7uLQnHnUJZt9zzb7kkhc0iCEvZM-IBualjrSKPEUUyJqrUdEHSdGLXef0pAoQbyRVpPTnK-4SbL5fKiq26aF-IV0vX178oyz3AGI9HutD3gUn_mlQwDfek8i6VYxGD-t3vLHOFiIkJGX0rcfX06REtXobMk1wUahtu3SHE4G6FGnuywm2C7UVPIFAw9tYZn6jGxCt7AEgZlxcGl2ja5-Pl1XgBRGarf7djgAuyO7xk"/>
                <div role="button" className="absolute top-2 right-2 p-2 bg-surface-white/80 backdrop-blur-sm rounded-full text-outline-variant hover:text-alert-red transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                  <span className="material-symbols-outlined text-[20px]">favorite</span>
                </div>
              </Link>
              <div className="p-4 flex flex-col flex-grow">
                <div className="mb-1 text-xs text-sage-text font-label-md italic">Echeveria elegans</div>
                <h3 className="font-headline-sm text-[18px] text-deep-forest mb-2 line-clamp-1">Succulent Mix</h3>
                <div className="flex items-center gap-2 mb-3 mt-auto">
                  <span className="material-symbols-outlined text-[16px] text-primary" style={{fontVariationSettings: "'FILL' 1"}}>wb_sunny</span>
                  <span className="text-xs text-on-surface-variant">Butuh Banyak Cahaya</span>
                </div>
                <div className="flex items-center justify-between mt-2 pt-3 border-t border-surface-container-high">
                  <span className="font-price-display text-price-display text-primary-container">IDR 85.000</span>
                  <button className="w-8 h-8 flex items-center justify-center bg-primary text-surface-white rounded-full hover:bg-leafy-green hover:-translate-y-1 transition-all">
                    <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Product Card 5 */}
            <div className="group bg-surface-white rounded-xl overflow-hidden botanical-shadow botanical-shadow-hover transition-all duration-300 flex flex-col h-full">
              <Link href="/shop/p5" className="relative aspect-[4/5] bg-surface-container-low overflow-hidden product-image-container block">
                <img alt="Golden Pothos" className="w-full h-full object-cover transition-transform duration-500 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOdpQyWYIz9yuN0Kv0c1GVnrSFBjxmCWv2M5xGsdopDlIkEJ3bF425vtBFtmmgKMTbK123xqsWZq2HgejoE-0xvR3iRBYlWq1xNEDDC1bIWf23AVBPqGU-dXiRyb0Mk432pWlKm_PcAXmgtO75zdONH06PxkZGsTLkKJdtl2S9lfo2wiT_geDxSXLkVmog7klBVifOYgnV2mGsnH68LTa_f5kv57E-bfLcFRBak0sJB5IgSlTHaUVblHjSnKaeZ8szQHARMAhOA1c"/>
                <div role="button" className="absolute top-2 right-2 p-2 bg-surface-white/80 backdrop-blur-sm rounded-full text-outline-variant hover:text-alert-red transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                  <span className="material-symbols-outlined text-[20px]">favorite</span>
                </div>
              </Link>
              <div className="p-4 flex flex-col flex-grow">
                <div className="mb-1 text-xs text-sage-text font-label-md italic">Epipremnum aureum</div>
                <h3 className="font-headline-sm text-[18px] text-deep-forest mb-2 line-clamp-1">Golden Pothos</h3>
                <div className="flex items-center gap-2 mb-3 mt-auto">
                  <span className="material-symbols-outlined text-[16px] text-primary" style={{fontVariationSettings: "'FILL' 1"}}>water_drop</span>
                  <span className="text-xs text-on-surface-variant">Perawatan Sangat Mudah</span>
                </div>
                <div className="flex items-center justify-between mt-2 pt-3 border-t border-surface-container-high">
                  <span className="font-price-display text-price-display text-primary-container">IDR 95.000</span>
                  <button className="w-8 h-8 flex items-center justify-center bg-primary text-surface-white rounded-full hover:bg-leafy-green hover:-translate-y-1 transition-all">
                    <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Pagination */}
          <div className="mt-stack-lg flex justify-center items-center space-x-2">
            <button className="w-10 h-10 rounded-full flex items-center justify-center border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors disabled:opacity-50" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center bg-primary text-surface-white font-label-md text-label-md">1</button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors">2</button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors">3</button>
            <span className="text-on-surface-variant">...</span>
            <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors">8</button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 transition-opacity"
            onClick={() => setIsMobileFilterOpen(false)}
          ></div>
          
          {/* Drawer */}
          <div className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-surface-white py-4 pb-12 shadow-xl">
            <div className="flex items-center justify-between px-4 pb-2 border-b border-surface-container-high mb-4">
              <h2 className="font-headline-sm text-headline-sm text-deep-forest">Filter</h2>
              <button 
                onClick={() => setIsMobileFilterOpen(false)}
                className="text-on-surface-variant hover:text-alert-red flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="px-4">
              <FilterContent />
              
              <button 
                className="w-full mt-8 bg-primary text-white py-3 rounded-xl font-label-md text-label-md hover:bg-leafy-green transition-colors"
                onClick={() => setIsMobileFilterOpen(false)}
              >
                Terapkan Filter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
