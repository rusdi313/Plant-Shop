import Link from 'next/link'

export default function Home() {
  return (
    <>
      {/* BEGIN: Hero Section */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 hero-gradient min-h-[90vh] flex flex-col justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-2 md:mb-6 tracking-tight leading-tight">
            UNLOCK THE PURE JOY OF<br />
            <span className="inline-block relative">
              BOTANICAL LIVING
              <svg className="absolute -bottom-1 md:-bottom-2 left-0 w-full text-white/50 h-2 md:h-3" preserveAspectRatio="none" viewBox="0 0 100 20">
                <path d="M0,10 Q50,20 100,10" fill="none" stroke="currentColor" strokeWidth="2"></path>
              </svg>
            </span>
          </h1>
          <p className="mt-2 md:mt-4 max-w-2xl text-[10px] sm:text-sm md:text-lg text-gray-100 mx-auto mb-6 md:mb-10 font-light">
            Embark on a journey of natural beauty with GreenSpace. Our premium selection of plants and botanical accessories offer the perfect way to breathe life into your home.
          </p>
          <Link href="/shop" className="inline-flex items-center justify-center px-4 py-2 md:px-8 md:py-4 text-xs md:text-base font-medium rounded-full text-primary bg-white hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl">
            Jelajahi Koleksi →
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="absolute bottom-0 left-0 w-full transform translate-y-1/2 z-20 px-2 sm:px-4">
          <div className="max-w-6xl mx-auto bg-white rounded-xl md:rounded-2xl shadow-xl p-2 md:p-6 flex flex-row items-center justify-between gap-2 md:gap-8">
            <div className="flex-1 w-full flex flex-row gap-2 md:gap-8 items-center border-none">
              <div className="flex-1 min-w-0">
                <label className="block text-[8px] md:text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5 md:mb-1 truncate">Cari Tanaman</label>
                <input className="w-full text-[10px] md:text-sm font-medium text-gray-900 bg-transparent border-none p-0 focus:ring-0 placeholder-gray-400 truncate" placeholder="Nama..." type="text" />
              </div>
              <div className="block w-px h-6 md:h-10 bg-gray-200 flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <label className="block text-[8px] md:text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5 md:mb-1 truncate">Kategori</label>
                <select className="w-full text-[10px] md:text-sm font-medium text-gray-900 bg-transparent border-none p-0 focus:ring-0 cursor-pointer outline-none truncate">
                  <option>Semua Kategori</option>
                  <option>Indoor</option>
                  <option>Outdoor</option>
                  <option>Succulent</option>
                </select>
              </div>
              <div className="block w-px h-6 md:h-10 bg-gray-200 flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <label className="block text-[8px] md:text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5 md:mb-1 truncate">Perawatan</label>
                <select className="w-full text-[10px] md:text-sm font-medium text-gray-900 bg-transparent border-none p-0 focus:ring-0 cursor-pointer outline-none truncate">
                  <option>Semua Tingkat</option>
                  <option>Mudah</option>
                  <option>Sedang</option>
                  <option>Ahli</option>
                </select>
              </div>
            </div>
            <Link href="/shop" className="w-auto bg-primary text-white px-3 py-2 md:px-8 md:py-4 rounded-lg md:rounded-xl font-medium hover:bg-primary-dark transition-colors flex-shrink-0 flex items-center justify-center text-[10px] md:text-base">
              <span className="hidden sm:inline">Cari Sekarang</span>
              <span className="sm:hidden">Cari</span>
              <span className="ml-1">→</span>
            </Link>
          </div>
        </div>
      </header>

      {/* BEGIN: Find Perfect Plant Section */}
      <section className="pt-32 pb-24 bg-surface relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">FIND THE PERFECT PLANT<br />FOR YOUR SPACE.</h2>
        </div>
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 overflow-x-hidden">
          <div className="flex flex-row justify-center items-center gap-2 sm:gap-4 lg:gap-8">

            {/* Card 1 */}
            <div className="relative w-20 h-28 sm:w-32 sm:h-40 md:w-64 md:h-80 rounded-xl md:rounded-2xl overflow-hidden skewed-card shadow-lg bg-white shrink-0">
              <div className="absolute inset-0 skewed-card-inner h-full w-full">
                <img alt="Indoor Plants" className="object-cover w-full h-full transform scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHHVJZxvTPxwZtpQxhn1BKIJQYDgEtJNlrCPgKK6Sr9E6QLWVBea4l1_vTvFnb7I79CK0gvQck2nU6pZZMWT8Xh1ITZlG_g5_JvEybmgkJV96RZc0juWFl-vDeQjOLNjmSATDTiauYONk7tnYXWNqyA66OeouHNo7gg5KiHw5VRRZDkhTbnGIfH6O2gpjlPsq71G7-3qtCxD0J4ygKHlZc1MuPkxiJ316_WL_CbxdiA9EAlqeGWraq9OHertKRQ4pFUUSjm270Rfg" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-1 left-1 right-1 md:bottom-4 md:left-4 md:right-4">
                  <h3 className="text-[8px] sm:text-xs md:text-xl font-bold text-white uppercase tracking-wider leading-tight">Indoor<br />Plants</h3>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative w-24 h-36 sm:w-36 sm:h-48 md:w-72 md:h-96 rounded-xl md:rounded-2xl overflow-hidden shadow-xl bg-white z-10 transform -translate-y-2 md:-translate-y-4 shrink-0">
              <div className="absolute inset-0 h-full w-full">
                <img alt="Outdoor Plants" className="object-cover w-full h-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMq_Pqn-2ZfZmkX4Igs070YRdfBWns9DxPdcp5TTn-O-7nwkxbob9NltBXEcc39k2ayH9ujytgjQDUK06dKBq2FFuDZcZXXh7ouRZo4Sqsfl0BrOHULrhmtjbC2AltQ9kkqQfl4nb8h4CQ_RuQbOqvNz3-1N5Jqg6NEg7sDuz5XmqVOQvYk7zaX6ISIBP9Jk1O968JgOcjJuwN6YJ5EQaf2UxowY7v-2jZlYgLiT788Cz-Te-7K3oBxw31ms-VuPJvvuRC8doKYs8" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-2 left-2 right-2 md:bottom-6 md:left-6 md:right-6">
                  <h3 className="text-[10px] sm:text-sm md:text-2xl font-bold text-white uppercase tracking-wider leading-tight">Outdoor<br />Oasis</h3>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative w-20 h-28 sm:w-32 sm:h-40 md:w-64 md:h-80 rounded-xl md:rounded-2xl overflow-hidden skewed-card shadow-lg bg-white shrink-0" style={{ transform: "skewY(5deg)" }}>
              <div className="absolute inset-0 skewed-card-inner h-full w-full" style={{ transform: "skewY(-5deg)" }}>
                <img alt="Succulents" className="object-cover w-full h-full transform scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAC3dBxkW4xlDHbvOEDHhzu36knI8psETsnKlwhpF4Y67SQw7eqrw2K1cvctAI78I-HSzN9zX0MItONogyS-8ioCXkyC_jCXfOkK-EU2WvuVJknwWj3bhUXl3Vf8pfqcMffJdvviujf7UtoKT-j8F5IYNyCymUWnkHndUgBI_uwhaArQ2BogTdfDz2aVChFGhTR4xx6xn2AVeilwb9mk5jZfapAFR0f1IcCG_HrvcOR10FYvdgMJLrUOhua0VU1RzYunahyoe_CT38" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-1 left-1 right-1 md:bottom-4 md:left-4 md:right-4">
                  <h3 className="text-[8px] sm:text-xs md:text-xl font-bold text-white uppercase tracking-wider leading-tight">Succulents<br />&amp; Cacti</h3>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="relative w-16 h-24 sm:w-28 sm:h-36 md:w-56 md:h-72 rounded-xl md:rounded-2xl overflow-hidden skewed-card shadow-md bg-white block shrink-0" style={{ transform: "skewY(5deg)" }}>
              <div className="absolute inset-0 skewed-card-inner h-full w-full" style={{ transform: "skewY(-5deg)" }}>
                <img alt="Green Leafed" className="object-cover w-full h-full transform scale-110" src="https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-1 left-1 right-1 md:bottom-4 md:left-4 md:right-4">
                  <h3 className="text-[6px] sm:text-[10px] md:text-lg font-bold text-white uppercase tracking-wider leading-tight">Green<br />Leafed</h3>
                </div>
              </div>
            </div>

          </div>

          <div className="flex justify-center mt-12 gap-4">
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
              ←
            </button>
            <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-dark transition-colors">
              →
            </button>
          </div>
        </div>
      </section>

      {/* BEGIN: About / Value Prop Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface-container rounded-xl md:rounded-3xl p-4 md:p-12 lg:p-16 flex flex-row items-center gap-4 md:gap-12 relative overflow-hidden">
            <div className="w-1/2 z-10">
              <div className="inline-block px-2 md:px-4 py-0.5 md:py-1 rounded-full bg-white text-[6px] md:text-xs font-semibold text-primary uppercase tracking-wider mb-2 md:mb-6">
                Our Passionate Team is Dedicated to Quality
              </div>
              <h2 className="text-[10px] sm:text-sm md:text-4xl font-bold text-gray-900 mb-2 md:mb-6 leading-tight">
                WE OFFER A SEAMLESS PLANT EXPERIENCE DESIGNED FOR GROWTH, BEAUTY, AND WELLNESS.
              </h2>
              <p className="text-[6px] sm:text-[10px] md:text-base text-gray-600 mb-2 md:mb-8 leading-relaxed">
                GreenSpace is more than just a plant shop — it&apos;s your gateway to bringing nature indoors. We started with a simple mission: to make plant care accessible, stylish, and stress-free. Today, we help plant lovers of all kinds create their own urban jungles.
              </p>
            </div>
            <div className="w-1/2 relative z-10 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-primary/10 rounded-full transform -translate-x-2 md:-translate-x-4 translate-y-2 md:translate-y-4 filter blur-md md:blur-xl"></div>
                <img alt="Beautiful Potted Plant" className="relative z-10 rounded-xl md:rounded-2xl shadow-xl object-cover w-full h-auto aspect-square" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfFsvDml3P6-e69b1kDts0BqTRU4xYbwH048fgkJGzDR4z_52nGu_PNVuSRGdFWIz7Y8zf8qzENMDcVh_ZhZTvhPlSC7NV_Vc6N6TGDatMKpFr1ZYKQyUncEaFO14AHAa_Q8J_T914w8U9YiKFfxViVRINvWf7MAK2gjZujPpu4qlaINmVfNez69zdxVUzGR8Em1cySc73-CPOr29WhtvfoEDBO6S_XzviPTUfCQWVEHa9-I5CnOhJCwSHvhYeCfRdw3KbbyKMgp8" />
                <div className="absolute -bottom-3 md:-bottom-6 left-1/2 transform -translate-x-1/2 flex gap-1 md:gap-2 z-20 w-[120%] justify-center">
                  <span className="bg-primary text-white text-[5px] md:text-xs font-bold px-2 md:px-4 py-1 md:py-2 rounded-full shadow-lg">PREMIUM</span>
                  <span className="bg-gray-900 text-white text-[5px] md:text-xs font-bold px-2 md:px-4 py-1 md:py-2 rounded-full shadow-lg">EASY CARE</span>
                  <span className="bg-white text-primary text-[5px] md:text-xs font-bold px-2 md:px-4 py-1 md:py-2 rounded-full shadow-lg border border-gray-100">LUSH</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 md:mt-12 bg-white rounded-xl md:rounded-2xl p-4 md:p-8 flex flex-row flex-nowrap justify-center items-center gap-4 md:gap-16 border border-gray-100 shadow-sm overflow-x-auto">
            <span className="text-[8px] md:text-sm font-semibold text-gray-400 uppercase tracking-widest text-center relative whitespace-nowrap shrink-0">
              <span className="absolute top-1/2 left-0 w-4 md:w-8 h-px bg-gray-300 transform -translate-y-1/2 -translate-x-6 md:-translate-x-10 block"></span>
              USED &amp; TRUSTED BY
              <span className="absolute top-1/2 right-0 w-4 md:w-8 h-px bg-gray-300 transform -translate-y-1/2 translate-x-6 md:translate-x-10 block"></span>
            </span>
            <div className="text-gray-500 font-bold text-[10px] md:text-xl opacity-50 hover:opacity-100 transition-opacity">Botanica</div>
            <div className="text-gray-500 font-bold text-[10px] md:text-xl opacity-50 hover:opacity-100 transition-opacity">Flora+</div>
            <div className="text-gray-500 font-bold text-[10px] md:text-xl opacity-50 hover:opacity-100 transition-opacity">Leafy</div>
            <div className="text-gray-500 font-bold text-[10px] md:text-xl opacity-50 hover:opacity-100 transition-opacity">Sprout</div>
          </div>
        </div>
      </section>

      {/* BEGIN: Featured Collections */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">EXCLUSIVE<br />PLANT COLLECTIONS</h2>
            </div>
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors shadow-sm">
                ←
              </button>
              <button className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 transition-colors shadow-sm">
                →
              </button>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 md:gap-6">

            {/* Product Card 1 */}
            <div className="bg-white rounded-xl md:rounded-2xl p-2 md:p-4 shadow-sm hover:shadow-md transition-shadow border border-gray-100 relative group flex flex-col h-full">
              <button className="absolute top-1 right-1 md:top-4 md:right-4 w-4 h-4 md:w-8 md:h-8 bg-surface rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors z-10 text-[8px] md:text-base">
                ♥
              </button>
              <div className="aspect-square bg-[#F2F4F3] rounded-lg md:rounded-xl mb-2 md:mb-4 overflow-hidden flex items-center justify-center relative p-1 md:p-4 shrink-0">
                <img alt="Monstera Deliciosa" className="object-contain h-full mix-blend-multiply group-hover:scale-105 transition-transform duration-300" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG8ZnAdJAalSOur6cL8MA1ogKaG-QpBTg8MdXyHKd2r2ziVVl7mRgPn2FH3SkamwgAoejWOm6n8Rr1mOf_ZyU9ug5hg9K_qn5nyxreHOeTspjQHngP5jfXN4svbHEq7KW-GXzXQl2HFow4biAcbJueU-1VxAufSeQGP7BmHKJAiAzXlObdqiZXbgW92uWmUEz-kNf0iYWyJ7nPjCqAzMdFZr9pInq5B4ZBwefJmx9BbpaxlZdj7DsrFz_QgY8lX28zGiV-OImvnhs" />
              </div>
              <div className="flex items-center gap-1 text-[5px] sm:text-[8px] md:text-xs text-gray-500 mb-1 md:mb-2 font-medium shrink-0">
                <svg className="w-2 h-2 md:w-3 md:h-3 text-primary shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
                <span className="truncate">INDOOR, BRIGHT LIGHT</span>
              </div>
              <h3 className="text-[8px] sm:text-[10px] md:text-lg font-bold text-gray-900 mb-1 truncate shrink-0">Monstera Deliciosa</h3>
              <p className="text-[6px] sm:text-[8px] md:text-sm text-gray-500 mb-2 md:mb-3 line-clamp-2 grow">Iconic split leaves, perfect for making a bold statement in any bright room.</p>
              <div className="font-bold text-primary text-[8px] sm:text-[10px] md:text-base shrink-0">IDR 250.000</div>
            </div>

            {/* Product Card 2 */}
            <div className="bg-white rounded-xl md:rounded-2xl p-2 md:p-4 shadow-sm hover:shadow-md transition-shadow border border-gray-100 relative group flex flex-col h-full">
              <button className="absolute top-1 right-1 md:top-4 md:right-4 w-4 h-4 md:w-8 md:h-8 bg-surface rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors z-10 text-[8px] md:text-base">
                ♥
              </button>
              <div className="aspect-square bg-[#F2F4F3] rounded-lg md:rounded-xl mb-2 md:mb-4 overflow-hidden flex items-center justify-center relative p-1 md:p-4 shrink-0">
                <img alt="Ficus Lyrata" className="object-contain h-full mix-blend-multiply group-hover:scale-105 transition-transform duration-300" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBd7K08RhWX8bF-A1Ie0J78ef7w40IBt-ySLWxkyuFtvrC0YylDAVxuaREJeTCdUFt2CgSIPKO2gZEC6BsZ8_KhSAjD93Hr_X8tdgfbsmWun8ac9xrEY-4F7XVYbr7J89O1Sc9897Y0PUfm7s_zwi4djMMQlOPrO1ukCMX8B9x7odIRlrwvvipS5gv122vir6nXo4TL-sDVSGty1yS8QRlcGQcXTsUvdf_xclprAtzf1cgfD5J7pFlQm3OmH5JGBti4m_WFWsQpfHg" />
              </div>
              <div className="flex items-center gap-1 text-[5px] sm:text-[8px] md:text-xs text-gray-500 mb-1 md:mb-2 font-medium shrink-0">
                <svg className="w-2 h-2 md:w-3 md:h-3 text-primary shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
                <span className="truncate">INDOOR, INDIRECT LIGHT</span>
              </div>
              <h3 className="text-[8px] sm:text-[10px] md:text-lg font-bold text-gray-900 mb-1 truncate shrink-0">Fiddle Leaf Fig</h3>
              <p className="text-[6px] sm:text-[8px] md:text-sm text-gray-500 mb-2 md:mb-3 line-clamp-2 grow">Large, dramatic leaves that bring a touch of the tropics to your living space.</p>
              <div className="font-bold text-primary text-[8px] sm:text-[10px] md:text-base shrink-0">IDR 450.000</div>
            </div>

            {/* Product Card 3 */}
            <div className="bg-white rounded-xl md:rounded-2xl p-2 md:p-4 shadow-sm hover:shadow-md transition-shadow border border-gray-100 relative group flex flex-col h-full">
              <button className="absolute top-1 right-1 md:top-4 md:right-4 w-4 h-4 md:w-8 md:h-8 bg-surface rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors z-10 text-[8px] md:text-base">
                ♥
              </button>
              <div className="aspect-square bg-[#F2F4F3] rounded-lg md:rounded-xl mb-2 md:mb-4 overflow-hidden flex items-center justify-center relative p-1 md:p-4 shrink-0">
                <img alt="Sansevieria" className="object-contain h-full mix-blend-multiply group-hover:scale-105 transition-transform duration-300" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWEU5oa2zucn-i-3U9P0varJyKFDK2GIbDa3dXagQHnq9zYpQPKheYi0cwpXnOtLbIZWDDIHOQRfrkGJnIB0nP8CB55a3B1dACfjs7qB19JHdALpU--LBfEqpW2swqqfSkCflvcrP2K3uSiRseMF20-VA7qHK2-mufNAzl97S7CDx5y2EEnHeYvJazPnrmpSgUvzyH2PhHCXU7ibyqSCa3vlloYJeJsMsiwEV_gS7_iurhfzH-suVCV_4zJFPhoua47tgJMqw_G3o" />
              </div>
              <div className="flex items-center gap-1 text-[5px] sm:text-[8px] md:text-xs text-gray-500 mb-1 md:mb-2 font-medium shrink-0">
                <svg className="w-2 h-2 md:w-3 md:h-3 text-primary shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
                <span className="truncate">INDOOR, LOW LIGHT</span>
              </div>
              <h3 className="text-[8px] sm:text-[10px] md:text-lg font-bold text-gray-900 mb-1 truncate shrink-0">Snake Plant</h3>
              <p className="text-[6px] sm:text-[8px] md:text-sm text-gray-500 mb-2 md:mb-3 line-clamp-2 grow">Incredibly resilient and excellent at purifying the air. Perfect for beginners.</p>
              <div className="font-bold text-primary text-[8px] sm:text-[10px] md:text-base shrink-0">IDR 150.000</div>
            </div>

            {/* Product Card 4 */}
            <div className="bg-white rounded-xl md:rounded-2xl p-2 md:p-4 shadow-sm hover:shadow-md transition-shadow border border-gray-100 relative group flex flex-col h-full">
              <button className="absolute top-1 right-1 md:top-4 md:right-4 w-4 h-4 md:w-8 md:h-8 bg-surface rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors z-10 text-[8px] md:text-base">
                ♥
              </button>
              <div className="aspect-square bg-[#F2F4F3] rounded-lg md:rounded-xl mb-2 md:mb-4 overflow-hidden flex items-center justify-center relative p-1 md:p-4 shrink-0">
                <img alt="Calathea" className="object-contain h-full mix-blend-multiply group-hover:scale-105 transition-transform duration-300" src="https://images.unsplash.com/photo-1584589167171-541ce45f1eea?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
              </div>
              <div className="flex items-center gap-1 text-[5px] sm:text-[8px] md:text-xs text-gray-500 mb-1 md:mb-2 font-medium shrink-0">
                <svg className="w-2 h-2 md:w-3 md:h-3 text-primary shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
                <span className="truncate">INDOOR, HUMIDITY</span>
              </div>
              <h3 className="text-[8px] sm:text-[10px] md:text-lg font-bold text-gray-900 mb-1 truncate shrink-0">Calathea Ornata</h3>
              <p className="text-[6px] sm:text-[8px] md:text-sm text-gray-500 mb-2 md:mb-3 line-clamp-2 grow">Striking pink stripes on dark green leaves. Needs high humidity to thrive.</p>
              <div className="font-bold text-primary text-[8px] sm:text-[10px] md:text-base shrink-0">IDR 200.000</div>
            </div>

          </div>
        </div>
      </section>

      {/* BEGIN: Exceptional Experiences */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-row gap-4 md:gap-16 items-center">
            <div className="w-1/2">
              <h2 className="text-[10px] sm:text-sm md:text-4xl font-bold text-gray-900 mb-2 md:mb-6 leading-tight">WE DELIVER EXCEPTIONAL<br />EXPERIENCES WITH GREENERY.</h2>
              <div className="relative rounded-xl md:rounded-3xl overflow-hidden shadow-xl aspect-video mb-2 md:mb-8">
                <img alt="Modern Plant Shop Interior" className="object-cover w-full h-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnGMIdJOzVWLeCrt-ZDDfdGUPCeMQrrOtR_Mqqp0nmyQdGo_CUzHMPQGMRcZF-LAQF00rtvQvnHwEqtTD_h8ZyFqmoIfssCTz0WjgocmIaquKwh-T8_MSO1FuEb9r3TvoOS-Hg_wln52fFRl_W1cANskbOetRHuQ6CIWALq9LG_Vj-sAyJslC8e9fwZoZXVTrAS99CcvFDRM80KhpZySxXGudinXndtU6CZpKmVR5gJMbFwlXuhxHeoDOiOpV1ilkIr0oXxTNWP-k" />
              </div>
            </div>
            <div className="w-1/2">
              <p className="text-gray-600 mb-2 md:mb-8 text-[6px] sm:text-[10px] md:text-lg font-medium leading-relaxed">
                GreenSpace was born from a simple idea — that the calming presence of nature should be accessible, effortless, and unforgettable in every home.
              </p>
              <div className="mb-2 md:mb-6 flex items-start gap-1 md:gap-4">
                <div className="mt-0.5 md:mt-1">
                  <svg className="w-3 h-3 md:w-6 md:h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                </div>
                <div className="w-full">
                  <h3 className="text-[8px] sm:text-xs md:text-xl font-bold text-gray-900 mb-1 md:mb-2">Expert Care Advice</h3>
                  <div className="relative rounded-lg md:rounded-2xl overflow-hidden shadow-lg h-16 sm:h-24 md:h-48 mb-2 md:mb-4">
                    <img alt="Watering Plants" className="object-cover w-full h-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC6Z5EmlKg_eTut0QqeGNHfwnXNzkVocfW8fX9u0Mh2E01f4D4V8cAUzRbEjpVKhnpu5KLyL_U8rZ0DU4Lo0NO6qO3evnue18s4wxk6x71aG3dJ48lP5U5KL1zz-R3mCbbfXhKWIC0P34RlTwmxejxo2pnbxXZZ7G0At0ZR3h6TWOiQP6v9l8hpWNM_nXwU7GHB5nOckLdbLmq06yIe_3DwIYYYsBmpw9DE0mgyrAHfGICPCIFEX5oAc2nfu0MhiuXWjphxtxeDhA" />
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-[5px] sm:text-[8px] md:text-sm leading-relaxed italic border-l-2 md:border-l-4 border-primary pl-2 md:pl-4">
                &quot;Every plant has a story and specific needs. We&apos;re here to help you understand them, ensuring your leafy companions thrive for years to come.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BEGIN: Journey Timeline Section */}
      <section className="py-24 bg-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">EXPLORE BREATHTAKING<br />BOTANICAL JOURNEYS</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Enjoy a hassle-free start to your urban jungle with our quick selection system. Choose your ideal plants, set your delivery date, and grow in minutes—it&apos;s that simple.
            </p>
          </div>
          <div className="relative max-w-4xl mx-auto py-10">
            {/* Dashed connecting line */}
            <div className="path-line hidden md:block"></div>

            {/* Step 1 */}
            <div className="flex flex-row items-center justify-start mb-6 md:mb-20 relative">
              <div className="w-1/2 flex justify-end pr-3 md:pr-12 text-right">
                <div className="bg-white p-2 md:p-4 rounded-xl md:rounded-2xl shadow-sm border border-gray-100 max-w-xs inline-block">
                  <h4 className="font-bold text-gray-900 text-[6px] md:text-sm mb-0.5 md:mb-1 uppercase tracking-wider">DISCOVER THE TROPICS</h4>
                  <p className="text-[5px] md:text-xs text-gray-500">Bring lush, large-leaved beauties into your living room</p>
                </div>
              </div>
              <div className="w-8 h-8 md:w-16 md:h-16 rounded-full bg-white border-2 md:border-4 border-surface shadow-md flex items-center justify-center relative z-10 overflow-hidden shrink-0">
                <img alt="Tropical" className="object-cover w-full h-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBC_BQUjvQ16GAfwxZfzAopqCnPzVJ9HoH-zBD9-nR2XlLAyqRu1Z-VQppiSsF5zK4tV3okT3ygH3-OdtNJ41hLBNbG8Q27ZYOP_Yizthy8S2JREiMdyS1q6W73fprP_PxDi3E68ame2wlk8XWRzXfUYXgFN4KK1bkXK9kvg-IBGYeQBRalJN7b8RIRTY5SoxkZKMQ-vzUqlRQQKQEwXhgaevLsv4C0-oi4qR1JoEqkE7NeK7kXINpeAgZ5zXw0rVzQC0DBZdjDots" />
              </div>
              <div className="w-1/2 pl-3 md:pl-12 block"></div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-row items-center justify-end mb-6 md:mb-20 relative">
              <div className="w-1/2 pr-3 md:pr-12 block"></div>
              <div className="w-8 h-8 md:w-16 md:h-16 rounded-full bg-white border-2 md:border-4 border-surface shadow-md flex items-center justify-center relative z-10 overflow-hidden shrink-0">
                <img alt="Desert" className="object-cover w-full h-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPVpcjaZSC6S5-5aIcdcurAupvNaHyXtilZqtbIYG4XJRP44SZweWRGY5ZH__1hAIGvWLAKOtJ6oSkJeI4N3yXxfIyMOjxnDaYbO7BKWtm3-g3-6mu8ay2urBtWIj8tkpPYyzUo3oOY9cqMNhZa8bLv7ff2HDG7YYFY5da1fhJWX0ZHU2DH4TVRHHr9d4x9RnW97Fl2sl9q3fcPhppFjmNz7WugwOndjSXnNvf5hNqsg17SUeitPGMKNi2062Pa6XecQOkdG2bWnY" />
              </div>
              <div className="w-1/2 flex justify-start pl-3 md:pl-12 text-left">
                <div className="bg-white p-2 md:p-4 rounded-xl md:rounded-2xl shadow-sm border border-gray-100 max-w-xs inline-block">
                  <h4 className="font-bold text-gray-900 text-[6px] md:text-sm mb-0.5 md:mb-1 uppercase tracking-wider">DESERT OASIS AT HOME</h4>
                  <p className="text-[5px] md:text-xs text-gray-500">Low maintenance succulents and cacti for busy lives</p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-row items-center justify-start relative">
              <div className="w-1/2 flex justify-end pr-3 md:pr-12 text-right">
                <div className="bg-white p-2 md:p-4 rounded-xl md:rounded-2xl shadow-sm border border-gray-100 max-w-xs inline-block">
                  <h4 className="font-bold text-gray-900 text-[6px] md:text-sm mb-0.5 md:mb-1 uppercase tracking-wider">PURIFY YOUR AIR</h4>
                  <p className="text-[5px] md:text-xs text-gray-500">Breathe easier with our collection of natural air filters</p>
                </div>
              </div>
              <div className="w-8 h-8 md:w-16 md:h-16 rounded-full bg-white border-2 md:border-4 border-surface shadow-md flex items-center justify-center relative z-10 overflow-hidden shrink-0">
                <img alt="Air Purifying" className="object-cover w-full h-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaxwkBD5bF734DVv1BaX6-dsk-DuGh9b0J0_vIUZvvSba4KEisU6yZVRswtLBHsdlupUV3Muf02Yk47ZjRpiXNn7Wn34umHnE_XNUm6xHwfEu17oSsLE-fXIfhgjfAOtmlvK_FeZjh-5kMn0sVGPljDEQ0SSccB4LuZK1iApqbGJH_2_n1hQjltri55FPRcAOhJFTrXFJAqAUtk3ePeL60qA0c57pVg50I4l-1BkrvUmbwovfthNImf8-Jw8b65aFAsxMiAuu9kRk" />
              </div>
              <div className="w-1/2 pl-3 md:pl-12 block"></div>
            </div>

          </div>
        </div>
      </section>

      {/* BEGIN: Highlight Product Section */}
      <section className="py-24 bg-primary-dark relative overflow-hidden">
        {/* Decorative background circles */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white/5 pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/10 pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-white/20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-lg md:text-3xl lg:text-4xl font-bold text-white mb-1 md:mb-2 tracking-widest uppercase">PREMIUM FLORA</h2>
          <h3 className="text-sm md:text-2xl lg:text-3xl font-light text-white/80 mb-6 md:mb-12 tracking-widest">UNMATCHED ELEGANCE</h3>

          <div className="relative max-w-3xl mx-auto mb-6 md:mb-12">
            <img alt="Featured Premium Plant" className="w-full h-auto rounded-xl md:rounded-3xl shadow-2xl relative z-10 object-cover aspect-video" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQKcNlM8UOl0O3pof2XL6uyz1kjlNEDiryT0UN_husSElP9gXfwabl7nHXk3QMCi74SO01FsnUGL4FA6QcRO-LL9CSBLXhazYvqtdOvyz0swt4L-0-yp4OcTu-j4-oAuD48FkUCgzpN_vIIfMzInVuqicVt86u0nlmJ8oYNwTAchaJD7de5l5uOJIX6noPS1tWvcQOdKDDfTCVYTontyD7mW92oNwr9FfXKUr6BfHlu8SoowYeI3Pzu0rTXACSuiH8InUaW1ZbA_A" />
          </div>

          <h4 className="text-sm md:text-2xl font-bold text-white mb-2 md:mb-4">ALOCASIA DRAGON SCALE</h4>
          <p className="text-[10px] md:text-base text-gray-300 max-w-2xl mx-auto mb-4 md:mb-8 font-light leading-relaxed">
            Known for its deeply textured leaves resembling dragon scales, this stunning specimen adds a touch of the exotic to any premium collection. Grown carefully in controlled environments for optimal health.
          </p>
          <div className="flex justify-center items-center gap-2 md:gap-6">
            <button className="w-6 h-6 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors backdrop-blur-sm text-xs md:text-base">
              ←
            </button>
            <Link className="bg-white text-primary-dark px-4 py-2 md:px-8 md:py-3 rounded-full font-bold text-[8px] md:text-sm tracking-wider hover:bg-gray-100 transition-colors flex items-center gap-1 md:gap-2 shadow-lg" href="/shop">
              SEE MORE DETAILS →
            </Link>
            <button className="w-6 h-6 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors backdrop-blur-sm text-xs md:text-base">
              →
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
