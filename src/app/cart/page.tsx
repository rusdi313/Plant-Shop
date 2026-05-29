import Link from 'next/link';

export default function CartPage() {
  return (
    <div className="flex-grow max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop py-stack-lg">
      {/* Page Header */}
      <header className="mb-stack-lg">
        <h1 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl text-deep-forest">Your Cart</h1>
        <p className="font-body-lg text-body-lg text-sage-text mt-2">Review your selected foliage before checkout.</p>
      </header>
      
      {/* Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        
        {/* Cart Items Canvas (Left Column) */}
        <div className="lg:col-span-8 flex flex-col gap-stack-md">
          {/* Desktop Table Header (Visual only) */}
          <div className="hidden sm:grid grid-cols-12 gap-4 px-6 pb-2 border-b border-surface-variant text-sage-text font-label-md text-label-md">
            <div className="col-span-6">Product</div>
            <div className="col-span-3 text-center">Quantity</div>
            <div className="col-span-3 text-right">Total</div>
          </div>
          
          {/* Cart Item 1: Monstera */}
          <article className="bg-surface-white rounded-xl botanical-shadow border border-surface-container-low p-stack-md flex flex-col sm:flex-row items-start sm:items-center gap-6 group transition-all duration-300 hover:border-surface-variant">
            {/* Image */}
            <div className="w-full sm:w-32 h-40 sm:h-32 flex-shrink-0 overflow-hidden rounded-lg bg-surface-container-lowest relative">
              <img 
                alt="Monstera Deliciosa" 
                className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMbI90cXT0Vuoxo6k4vIGGByS41_Cba5b1Ncz358LrgYdkxGaDJKxnzX4kiqt7vx_QQ-Lhc1GCiauN8Oa0xQa6Ic7zTgb6eunwEfF8QKhFrsmL6npvXZvSZl4Rs1SfSSuqQDaX7VJk4k9cc1M_Z-fYWU5TSbS0KI4baUjz4kp7avDnnCSMjfKkoVzTbpiQP36b_zIr3k3NmZA6TuB-pt1v6rCYkX0ru_2UZgbZlJqaa6vPa0hTUsKExkbPAR26N1uLg2NwUr72cYg"
              />
            </div>
            {/* Details */}
            <div className="flex-grow flex flex-col justify-between h-full sm:col-span-6">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-deep-forest mb-1">Monstera Deliciosa</h3>
                <p className="font-body-md text-body-md text-sage-text mb-3">Large • 8" Nursery Pot</p>
                {/* Care Chip */}
                <span className="inline-flex items-center gap-1 bg-secondary-container text-deep-forest px-3 py-1 rounded-full font-label-md text-label-md text-[12px]">
                  <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>water_drop</span> Moderate Water
                </span>
              </div>
            </div>
            {/* Quantity Control */}
            <div className="sm:col-span-3 flex justify-center w-full sm:w-auto mt-4 sm:mt-0">
              <div className="flex items-center border border-outline-variant rounded-full bg-surface-white overflow-hidden">
                <button aria-label="Decrease quantity" className="w-10 h-10 flex items-center justify-center text-outline hover:text-primary hover:bg-surface-container-low transition-colors">
                  <span className="material-symbols-outlined">remove</span>
                </button>
                <span className="w-8 text-center font-label-md text-label-md text-deep-forest">1</span>
                <button aria-label="Increase quantity" className="w-10 h-10 flex items-center justify-center text-outline hover:text-primary hover:bg-surface-container-low transition-colors">
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>
            </div>
            {/* Price & Action */}
            <div className="sm:col-span-3 flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto mt-4 sm:mt-0 gap-4">
              <span className="font-price-display text-price-display text-primary">$65.00</span>
              <button aria-label="Remove item" className="text-outline hover:text-alert-red transition-colors flex items-center gap-1 font-label-md text-label-md text-[13px]">
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>delete</span>
                <span className="sm:hidden">Remove</span>
              </button>
            </div>
          </article>
          
          {/* Cart Item 2: Snake Plant */}
          <article className="bg-surface-white rounded-xl botanical-shadow border border-surface-container-low p-stack-md flex flex-col sm:flex-row items-start sm:items-center gap-6 group transition-all duration-300 hover:border-surface-variant">
            {/* Image */}
            <div className="w-full sm:w-32 h-40 sm:h-32 flex-shrink-0 overflow-hidden rounded-lg bg-surface-container-lowest relative">
              <img 
                alt="Snake Plant Laurentii" 
                className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAq8fgb00Egcl5eqak5bPQqh5oMkmndH7ShsU2stqjFOI_pGIOQX3uyG9Yy6oYkPIjV-jl6ql7nURinQiUrTwsPyA9L3AttwgBTfRzA2ecJjGT_tOPd-P6wNhmOj7QnUi60VaX28o4s-6WDIpUyiJwDM25n47xMosNBPNDxFRa62GRJs-6Bh-lPYQpkbFCDcTNDTXqwjbn8HHe071-OVmCM_iG7nI7M8mM-RwxOrl9d2B5hQ-ilPLxuWUQUpATH6rhX_i7HYQCgq0"
              />
            </div>
            {/* Details */}
            <div className="flex-grow flex flex-col justify-between h-full sm:col-span-6">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-deep-forest mb-1">Snake Plant Laurentii</h3>
                <p className="font-body-md text-body-md text-sage-text mb-3">Medium • 6" Ceramic Pot</p>
                {/* Care Chip */}
                <span className="inline-flex items-center gap-1 bg-secondary-container text-deep-forest px-3 py-1 rounded-full font-label-md text-label-md text-[12px]">
                  <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>light_mode</span> Low Light Tolerant
                </span>
              </div>
            </div>
            {/* Quantity Control */}
            <div className="sm:col-span-3 flex justify-center w-full sm:w-auto mt-4 sm:mt-0">
              <div className="flex items-center border border-outline-variant rounded-full bg-surface-white overflow-hidden">
                <button aria-label="Decrease quantity" className="w-10 h-10 flex items-center justify-center text-outline hover:text-primary hover:bg-surface-container-low transition-colors">
                  <span className="material-symbols-outlined">remove</span>
                </button>
                <span className="w-8 text-center font-label-md text-label-md text-deep-forest">1</span>
                <button aria-label="Increase quantity" className="w-10 h-10 flex items-center justify-center text-outline hover:text-primary hover:bg-surface-container-low transition-colors">
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>
            </div>
            {/* Price & Action */}
            <div className="sm:col-span-3 flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto mt-4 sm:mt-0 gap-4">
              <span className="font-price-display text-price-display text-primary">$45.00</span>
              <button aria-label="Remove item" className="text-outline hover:text-alert-red transition-colors flex items-center gap-1 font-label-md text-label-md text-[13px]">
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>delete</span>
                <span className="sm:hidden">Remove</span>
              </button>
            </div>
          </article>
        </div>

        {/* Order Summary (Right Column Sticky) */}
        <aside className="lg:col-span-4 bg-surface-white rounded-xl botanical-shadow border border-surface-container-low p-gutter lg:sticky lg:top-28 h-fit">
          <h2 className="font-headline-md text-headline-md text-deep-forest mb-stack-lg pb-4 border-b border-surface-variant">Order Summary</h2>
          
          <div className="space-y-4 mb-stack-lg">
            <div className="flex justify-between items-center font-body-md text-body-md text-on-surface">
              <span className="text-sage-text">Subtotal</span>
              <span className="font-medium">$110.00</span>
            </div>
            <div className="flex justify-between items-center font-body-md text-body-md text-on-surface">
              <span className="text-sage-text">Estimated Shipping</span>
              <span className="font-medium">$12.00</span>
            </div>
            <div className="flex justify-between items-center font-body-md text-body-md text-on-surface">
              <span className="text-sage-text flex items-center gap-1">
                Estimated Tax 
                <span className="material-symbols-outlined text-outline-variant cursor-help" style={{ fontSize: '16px' }} title="Calculated based on location">info</span>
              </span>
              <span className="font-medium">$8.80</span>
            </div>
          </div>
          
          <div className="border-t border-surface-variant pt-stack-md mb-stack-lg">
            <div className="flex justify-between items-end">
              <span className="font-headline-sm text-headline-sm text-deep-forest">Total</span>
              <span className="font-price-display text-price-display text-primary">$130.80</span>
            </div>
          </div>
          
          {/* Primary Call to Action */}
          <Link href="/checkout" className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-full flex items-center justify-center gap-2 hover:bg-leafy-green hover:-translate-y-1 transition-all duration-300 shadow-md">
            Proceed to Checkout
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>lock</span>
          </Link>
          
          {/* Trust Indicators */}
          <div className="mt-stack-md pt-4 flex flex-col items-center gap-3 text-sage-text">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-leafy-green" style={{ fontSize: '24px' }}>local_shipping</span>
              <span className="font-label-md text-label-md text-[12px]">Carbon-neutral shipping</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-leafy-green" style={{ fontSize: '24px' }}>verified_user</span>
              <span className="font-label-md text-label-md text-[12px]">Secure checkout</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
