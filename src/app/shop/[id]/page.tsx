import Link from 'next/link'

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  // We can use params.id later if we need dynamic data
  return (
    <div className="flex-grow">
      {/* Main Content */}
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter relative items-start">
        {/* Image Gallery (Left Column) - Sticky on Desktop */}
        <div className="lg:col-span-7 flex flex-col gap-4 lg:sticky lg:top-28 lg:h-max">
          <div className="w-full aspect-[4/5] md:aspect-[16/10] bg-surface-container-low rounded-xl overflow-hidden relative group botanical-shadow">
            <img 
              alt="Monstera Deliciosa leaf" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBx5mccJ6E9nzKBE0CnctulFreBU7ZNA4tSQm04yhOaHHtDmEafQLMm_S-MfNx84IN999r_hLuynRVJRCxAw-w-TcdyXnjr9eDy57dyYxkDp9IeuUfTZNZEWZNlth0wH4ncrpdCsw1Z8WQ1-0oWOe72uGipOh2UCovknyZaK0AblHK4c2H_IXwVLgOsV8iQt01jhNSkqMBA5zL8Cn2F3wPsy2R6Dxj4a7W67Rk_5jf22xLQfsWT8bAiV30twh-Pvy8-S4wltC_vkXQ"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            <button className="aspect-square bg-surface-container-low rounded-lg overflow-hidden border-2 border-primary botanical-shadow">
              <img alt="Thumbnail 1" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxlmSRKZqnqKcyZq8AAl2X4SWJHJsl96QPYIT1jZ-hynEBBKTa4cMvFBcvVleDlEiHYbwKobyn_eWIoHME5NSeVyZTctCYvteWxWG9u1xhsD3EeW-GcS0rqdGVEztGOB_TuXXBANC_fwxht5At8Tmo-kbwH4zEx92KUaB-YVavCrTUYn-bBTsskKhaCxo6Zw4hHDmfmnMsfvZkUXIX3Y79gL-2NkhFc2csIn25pylNANkJUnSh9E2hHgrTLvfeow4018xOajfZyuw" />
            </button>
            <button className="aspect-square bg-surface-container-low rounded-lg overflow-hidden border-2 border-transparent hover:border-outline-variant transition-colors">
              <img alt="Thumbnail 2" className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmGR7jdV2nlxwnyZzEQfF6Jj_zoglE0G3Y9ZwDrFyc8DUCEj0IEil68Yw6Ovb3Xc_VuFPFR3aAS36oouHYVGD0Xm7bJ8ovj3GxS5Sc3nQKzNf1YQzb6Jx_neCvzSXJL3cbyxFfgSFZVWNFxZ4REQb8OEq3HpnMpkQQDKU5OjQg1m79lVW7LwY0cFgEjcsBs2sWY7_r81e4ND6Sa1EOB8JMKgm47lUhaql7NGNsQzn6fSQ6kD-_LIvdx3i52N18RuwQNN-8RrGHg9k" />
            </button>
            <button className="aspect-square bg-surface-container-low rounded-lg overflow-hidden border-2 border-transparent hover:border-outline-variant transition-colors">
              <img alt="Thumbnail 3" className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4ULwtD4A1E7t6gXHbUrGIdjTLdRsNTAbPOFq-83RbUK_9FQDw-4HlzTgUNwB1Tm2RoDCyPpScszqZkiCJeG0NP7a8axCE9LbDHcVGPEpDUHgwg1GySbob_tG2IduPXQAbVeJ2IzFouDL-JMFfOWP67yGETnoPWRStpUan-bQwCeUeOJ_WgBgg9ZWdD8z8VEm6bhZ5cLl0LVWjaNMSYH3_uf1awvtimq-RttSvIiSHCJOjwKTVaXLjRcPnZvBtUExIBblTHGuNOi8" />
            </button>
            <button className="aspect-square bg-surface-container-low rounded-lg overflow-hidden border-2 border-transparent hover:border-outline-variant transition-colors flex items-center justify-center bg-surface-container-high">
              <span className="material-symbols-outlined text-outline">more_horiz</span>
            </button>
          </div>
        </div>

        {/* Product Details (Right Column) */}
        <div className="lg:col-span-5 flex flex-col gap-stack-lg lg:pl-gutter pt-8 lg:pt-0">
          <div className="flex flex-col gap-stack-sm">
            
            {/* Breadcrumb */}
            <nav className="text-sm text-on-surface-variant mb-4 font-label-md text-label-md flex items-center space-x-2">
              <Link className="hover:text-primary transition-colors" href="/">Home</Link>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              <Link className="hover:text-primary transition-colors" href="/shop">Shop</Link>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              <span className="text-primary font-medium line-clamp-1">Monstera Deliciosa</span>
            </nav>

            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-secondary text-surface-white rounded-full font-label-md text-[12px]">Bestseller</span>
              <div className="flex items-center gap-1 text-sage-text font-label-md text-[13px]">
                <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="">4.8</span>
                <span className="text-outline">(124 reviews)</span>
              </div>
            </div>
            
            <h1 className="font-headline-lg text-headline-lg text-deep-forest">Monstera Deliciosa</h1>
            <p className="font-body-md text-body-md italic text-sage-text">Monstera deliciosa</p>
            
            <div className="mt-4">
              <span className="font-price-display text-price-display text-primary">IDR 250.000</span>
            </div>
          </div>
          
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            Tanaman ikonik dengan daun berlubang yang artistik. Mudah dirawat dan cocok untuk mempercantik sudut ruangan. Bring a piece of the tropical rainforest into your home.
          </p>

          {/* Care Guide Bento */}
          <div className="bg-secondary-container rounded-xl p-6 botanical-shadow grid grid-cols-2 gap-4">
            <div className="col-span-2 pb-2 border-b border-outline-variant/30">
              <h3 className="font-headline-sm text-headline-sm text-deep-forest">Care Guide</h3>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-[20px]">water_drop</span>
                <span className="font-label-md text-label-md font-semibold">Water</span>
              </div>
              <p className="font-body-md text-[14px] text-on-secondary-container pl-7">1x seminggu</p>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-[20px]">light_mode</span>
                <span className="font-label-md text-label-md font-semibold">Light</span>
              </div>
              <p className="font-body-md text-[14px] text-on-secondary-container pl-7">Indirect light</p>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-[20px]">thermostat</span>
                <span className="font-label-md text-label-md font-semibold">Temp</span>
              </div>
              <p className="font-body-md text-[14px] text-on-secondary-container pl-7">18°C - 30°C</p>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-[20px]">psychology</span>
                <span className="font-label-md text-label-md font-semibold">Difficulty</span>
              </div>
              <p className="font-body-md text-[14px] text-on-secondary-container pl-7">Beginner friendly</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-4 mt-4">
            <div className="flex gap-4 items-center">
              <div className="flex items-center border border-outline-variant rounded-lg bg-surface-white h-12 w-32">
                <button className="px-3 text-outline hover:text-primary transition-colors flex-1 flex justify-center">
                  <span className="material-symbols-outlined">remove</span>
                </button>
                <span className="font-label-md text-label-md text-on-surface flex-1 text-center">1</span>
                <button className="px-3 text-outline hover:text-primary transition-colors flex-1 flex justify-center">
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>
            </div>
            <div className="flex gap-4">
              <Link href="/cart" className="flex-1 bg-deep-forest hover:bg-leafy-green text-surface-white font-label-md text-label-md py-4 rounded-lg transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg flex justify-center items-center gap-2">
                <span className="">Add to Cart</span>
              </Link>
              <button className="w-14 flex items-center justify-center border-2 border-primary text-primary rounded-lg hover:bg-primary-container/10 transition-colors">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
          </div>

          {/* Accordions */}
          <div className="mt-8 border-t border-outline-variant">
            <details className="group py-4 border-b border-outline-variant cursor-pointer">
              <summary className="flex justify-between items-center font-headline-sm text-[18px] text-deep-forest list-none">
                Benefits
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div className="pt-4 font-body-md text-on-surface-variant flex flex-col gap-2">
                <p className="flex items-center gap-2"><span className="material-symbols-outlined text-success-teal text-[18px]">air</span> Air purifying qualities</p>
                <p className="flex items-center gap-2"><span className="material-symbols-outlined text-success-teal text-[18px]">palette</span> High aesthetic appeal for modern interiors</p>
              </div>
            </details>
            <details className="group py-4 border-b border-outline-variant cursor-pointer">
              <summary className="flex justify-between items-center font-headline-sm text-[18px] text-deep-forest list-none">
                Shipping Information
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div className="pt-4 font-body-md text-on-surface-variant">
                <p className="">Delivered safely within 2-3 business days. Plants are carefully packaged in eco-friendly materials to ensure they arrive in perfect condition.</p>
              </div>
            </details>
          </div>
          
          <section className="mt-12 pt-12 border-t border-outline-variant">
            <h3 className="font-headline-md text-headline-md text-deep-forest mb-6">Customer Reviews</h3>
            <div className="flex flex-col gap-gutter">
              <div className="bg-surface-container-lowest p-6 rounded-xl botanical-shadow flex flex-col gap-3">
                <div className="flex text-[#F4A261]">
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                </div>
                <p className="font-body-md text-on-surface-variant italic">"The plant arrived in perfect condition and it's even bigger than I expected. Truly a statement piece!"</p>
                <p className="font-label-md text-primary font-semibold mt-auto">Sarah J.</p>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl botanical-shadow flex flex-col gap-3">
                <div className="flex text-[#F4A261]">
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                </div>
                <p className="font-body-md text-on-surface-variant italic">"The care guide included was so helpful. My Monstera is thriving in its new home."</p>
                <p className="font-label-md text-primary font-semibold mt-auto">Michael R.</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* You May Also Like Section */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg border-t border-outline-variant">
        <h3 className="font-headline-md text-headline-md text-deep-forest mb-8">You May Also Like</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
          <Link href="/shop/p2" className="flex flex-col gap-3 group cursor-pointer block">
            <div className="aspect-[3/4] bg-surface-container-low rounded-xl overflow-hidden botanical-shadow">
              <img alt="Snake Plant" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxlmSRKZqnqKcyZq8AAl2X4SWJHJsl96QPYIT1jZ-hynEBBKTa4cMvFBcvVleDlEiHYbwKobyn_eWIoHME5NSeVyZTctCYvteWxWG9u1xhsD3EeW-GcS0rqdGVEztGOB_TuXXBANC_fwxht5At8Tmo-kbwH4zEx92KUaB-YVavCrTUYn-bBTsskKhaCxo6Zw4hHDmfmnMsfvZkUXIX3Y79gL-2NkhFc2csIn25pylNANkJUnSh9E2hHgrTLvfeow4018xOajfZyuw" />
            </div>
            <div className="flex flex-col">
              <h4 className="font-headline-sm text-[16px] text-deep-forest line-clamp-1">Snake Plant Laurentii</h4>
              <p className="font-body-md text-primary">IDR 120.000</p>
            </div>
          </Link>
          <Link href="/shop/p3" className="flex flex-col gap-3 group cursor-pointer block">
            <div className="aspect-[3/4] bg-surface-container-low rounded-xl overflow-hidden botanical-shadow">
              <img alt="Calathea Ornata" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmGR7jdV2nlxwnyZzEQfF6Jj_zoglE0G3Y9ZwDrFyc8DUCEj0IEil68Yw6Ovb3Xc_VuFPFR3aAS36oouHYVGD0Xm7bJ8ovj3GxS5Sc3nQKzNf1YQzb6Jx_neCvzSXJL3cbyxFfgSFZVWNFxZ4REQb8OEq3HpnMpkQQDKU5OjQg1m79lVW7LwY0cFgEjcsBs2sWY7_r81e4ND6Sa1EOB8JMKgm47lUhaql7NGNsQzn6fSQ6kD-_LIvdx3i52N18RuwQNN-8RrGHg9k" />
            </div>
            <div className="flex flex-col">
              <h4 className="font-headline-sm text-[16px] text-deep-forest line-clamp-1">Calathea Ornata</h4>
              <p className="font-body-md text-primary">IDR 185.000</p>
            </div>
          </Link>
          <Link href="/shop/p5" className="flex flex-col gap-3 group cursor-pointer block">
            <div className="aspect-[3/4] bg-surface-container-low rounded-xl overflow-hidden botanical-shadow">
              <img alt="Peace Lily" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4ULwtD4A1E7t6gXHbUrGIdjTLdRsNTAbPOFq-83RbUK_9FQDw-4HlzTgUNwB1Tm2RoDCyPpScszqZkiCJeG0NP7a8axCE9LbDHcVGPEpDUHgwg1GySbob_tG2IduPXQAbVeJ2IzFouDL-JMFfOWP67yGETnoPWRStpUan-bQwCeUeOJ_WgBgg9ZWdD8z8VEm6bhZ5cLl0LVWjaNMSYH3_uf1awvtimq-RttSvIiSHCJOjwKTVaXLjRcPnZvBtUExIBblTHGuNOi8" />
            </div>
            <div className="flex flex-col">
              <h4 className="font-headline-sm text-[16px] text-deep-forest line-clamp-1">Peace Lily</h4>
              <p className="font-body-md text-primary">IDR 95.000</p>
            </div>
          </Link>
          <Link href="/shop/p6" className="flex flex-col gap-3 group cursor-pointer block">
            <div className="aspect-[3/4] bg-surface-container-low rounded-xl overflow-hidden botanical-shadow">
              <img alt="Fiddle Leaf Fig" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBx5mccJ6E9nzKBE0CnctulFreBU7ZNA4tSQm04yhOaHHtDmEafQLMm_S-MfNx84IN999r_hLuynRVJRCxAw-w-TcdyXnjr9eDy57dyYxkDp9IeuUfTZNZEWZNlth0wH4ncrpdCsw1Z8WQ1-0oWOe72uGipOh2UCovknyZaK0AblHK4c2H_IXwVLgOsV8iQt01jhNSkqMBA5zL8Cn2F3wPsy2R6Dxj4a7W67Rk_5jf22xLQfsWT8bAiV30twh-Pvy8-S4wltC_vkXQ" />
            </div>
            <div className="flex flex-col">
              <h4 className="font-headline-sm text-[16px] text-deep-forest line-clamp-1">Fiddle Leaf Fig</h4>
              <p className="font-body-md text-primary">IDR 310.000</p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  )
}
