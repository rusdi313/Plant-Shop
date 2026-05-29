"use client"

import { useState } from 'react';
import Link from 'next/link';

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState('card');

  return (
    <div className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg md:py-section-gap">
      <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-deep-forest mb-stack-lg">Secure Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start relative">
        {/* Left Column: Forms */}
        <div className="lg:col-span-7 space-y-stack-lg">
          {/* Shipping Address Section */}
          <section className="bg-surface-white p-stack-lg rounded-xl botanical-shadow">
            <div className="flex items-center gap-3 mb-stack-md border-b border-surface-variant pb-4">
              <div className="w-8 h-8 rounded-full bg-secondary-container text-deep-forest flex items-center justify-center font-bold font-label-md text-label-md">1</div>
              <h2 className="font-headline-md text-headline-md text-deep-forest">Shipping Address</h2>
            </div>
            <form className="space-y-stack-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                <div className="space-y-2">
                  <label className="font-label-md text-label-md text-on-surface-variant block" htmlFor="fullName">Full Name</label>
                  <input className="w-full border border-outline-variant rounded bg-transparent px-4 py-3 font-body-md text-body-md text-on-surface focus:border-2 focus:border-primary focus:outline-none transition-colors" id="fullName" placeholder="e.g. Jane Doe" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="font-label-md text-label-md text-on-surface-variant block" htmlFor="email">Email Address</label>
                  <input className="w-full border border-outline-variant rounded bg-transparent px-4 py-3 font-body-md text-body-md text-on-surface focus:border-2 focus:border-primary focus:outline-none transition-colors" id="email" placeholder="jane@example.com" type="email" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-label-md text-label-md text-on-surface-variant block" htmlFor="phone">Phone Number</label>
                <input className="w-full border border-outline-variant rounded bg-transparent px-4 py-3 font-body-md text-body-md text-on-surface focus:border-2 focus:border-primary focus:outline-none transition-colors" id="phone" placeholder="+1 (555) 000-0000" type="tel" />
              </div>
              <div className="space-y-2">
                <label className="font-label-md text-label-md text-on-surface-variant block" htmlFor="address">Street Address</label>
                <input className="w-full border border-outline-variant rounded bg-transparent px-4 py-3 font-body-md text-body-md text-on-surface focus:border-2 focus:border-primary focus:outline-none transition-colors" id="address" placeholder="123 Botanical Way, Apt 4B" type="text" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-md">
                <div className="md:col-span-2 space-y-2">
                  <label className="font-label-md text-label-md text-on-surface-variant block" htmlFor="city">City</label>
                  <input className="w-full border border-outline-variant rounded bg-transparent px-4 py-3 font-body-md text-body-md text-on-surface focus:border-2 focus:border-primary focus:outline-none transition-colors" id="city" placeholder="New York" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="font-label-md text-label-md text-on-surface-variant block" htmlFor="zip">ZIP Code</label>
                  <input className="w-full border border-outline-variant rounded bg-transparent px-4 py-3 font-body-md text-body-md text-on-surface focus:border-2 focus:border-primary focus:outline-none transition-colors" id="zip" placeholder="10001" type="text" />
                </div>
              </div>
            </form>
          </section>

          {/* Payment Method Section */}
          <section className="bg-surface-white p-stack-lg rounded-xl botanical-shadow">
            <div className="flex items-center gap-3 mb-stack-md border-b border-surface-variant pb-4">
              <div className="w-8 h-8 rounded-full bg-secondary-container text-deep-forest flex items-center justify-center font-bold font-label-md text-label-md">2</div>
              <h2 className="font-headline-md text-headline-md text-deep-forest">Payment Method</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="payment-methods">
              {/* Option 1: Credit Card */}
              <label className={`relative flex flex-col items-center justify-center p-6 rounded-xl cursor-pointer transition-all hover:bg-surface-container-low ${paymentMethod === 'card' ? 'border-2 border-primary bg-primary-container/5' : 'border border-outline-variant'}`}>
                <input checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="sr-only" name="payment" type="radio" value="card"/>
                <span className={`material-symbols-outlined mb-2 text-3xl ${paymentMethod === 'card' ? 'text-primary' : 'text-on-surface-variant'}`}>credit_card</span>
                <span className={`font-label-md text-label-md ${paymentMethod === 'card' ? 'text-deep-forest font-bold' : 'text-on-surface-variant font-medium'}`}>Credit Card</span>
                <div className={`absolute top-2 right-2 w-4 h-4 rounded-full flex items-center justify-center ${paymentMethod === 'card' ? 'border-2 border-primary' : 'border border-outline-variant'}`}>
                  <div className={`w-2 h-2 rounded-full bg-primary ${paymentMethod === 'card' ? 'opacity-100' : 'opacity-0'}`}></div>
                </div>
              </label>
              
              {/* Option 2: E-Wallet */}
              <label className={`relative flex flex-col items-center justify-center p-6 rounded-xl cursor-pointer transition-all hover:bg-surface-container-low ${paymentMethod === 'ewallet' ? 'border-2 border-primary bg-primary-container/5' : 'border border-outline-variant'}`}>
                <input checked={paymentMethod === 'ewallet'} onChange={() => setPaymentMethod('ewallet')} className="sr-only" name="payment" type="radio" value="ewallet"/>
                <span className={`material-symbols-outlined mb-2 text-3xl ${paymentMethod === 'ewallet' ? 'text-primary' : 'text-on-surface-variant'}`}>account_balance_wallet</span>
                <span className={`font-label-md text-label-md ${paymentMethod === 'ewallet' ? 'text-deep-forest font-bold' : 'text-on-surface-variant font-medium'}`}>E-Wallet</span>
                <div className={`absolute top-2 right-2 w-4 h-4 rounded-full flex items-center justify-center ${paymentMethod === 'ewallet' ? 'border-2 border-primary' : 'border border-outline-variant'}`}>
                  <div className={`w-2 h-2 rounded-full bg-primary ${paymentMethod === 'ewallet' ? 'opacity-100' : 'opacity-0'}`}></div>
                </div>
              </label>

              {/* Option 3: Bank Transfer */}
              <label className={`relative flex flex-col items-center justify-center p-6 rounded-xl cursor-pointer transition-all hover:bg-surface-container-low ${paymentMethod === 'transfer' ? 'border-2 border-primary bg-primary-container/5' : 'border border-outline-variant'}`}>
                <input checked={paymentMethod === 'transfer'} onChange={() => setPaymentMethod('transfer')} className="sr-only" name="payment" type="radio" value="transfer"/>
                <span className={`material-symbols-outlined mb-2 text-3xl ${paymentMethod === 'transfer' ? 'text-primary' : 'text-on-surface-variant'}`}>account_balance</span>
                <span className={`font-label-md text-label-md ${paymentMethod === 'transfer' ? 'text-deep-forest font-bold' : 'text-on-surface-variant font-medium'}`}>Bank Transfer</span>
                <div className={`absolute top-2 right-2 w-4 h-4 rounded-full flex items-center justify-center ${paymentMethod === 'transfer' ? 'border-2 border-primary' : 'border border-outline-variant'}`}>
                  <div className={`w-2 h-2 rounded-full bg-primary ${paymentMethod === 'transfer' ? 'opacity-100' : 'opacity-0'}`}></div>
                </div>
              </label>
            </div>
          </section>
        </div>

        {/* Right Column: Order Summary (Sticky) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 h-fit">
          <div className="bg-surface-white p-stack-lg rounded-xl botanical-shadow">
            <h2 className="font-headline-sm text-headline-sm text-deep-forest mb-stack-md pb-4 border-b border-surface-variant">Order Summary</h2>
            
            {/* Items List */}
            <div className="space-y-4 mb-stack-lg max-h-80 overflow-y-auto pr-2">
              {/* Item 1 */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-24 rounded-lg bg-surface-container overflow-hidden flex-shrink-0">
                  <img alt="Monstera Deliciosa" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMZa2zs2WCiN_k0SdXALPpgoXTSjQ-YxdETGzBYjXPX6kwviLRhBZE6jlo1iVie3zrvyJktCJ6OtUqi-5dWYns1Q-nfb_nSK3g5B-TdTo8dd3gwHXxzl7gOXZ9slRwhXXkIA_5kPYNB42r6ll8MjAc2-FQxz-ZqV4EUd5uzPcboiQQv4fXJ6EScc5fnRl2800xfk8S6-aa-FmOWmLIxkyotyrXz04nbU9gIcR0qwa0PTeqt6hwp8YWZBU_gh_g1fYHu6Qmdt8R7K8"/>
                </div>
                <div className="flex-grow">
                  <h3 className="font-body-md text-body-md font-bold text-deep-forest">Monstera Deliciosa</h3>
                  <p className="font-body-md text-body-md text-sage-text text-sm">Large • Ceramic Pot</p>
                  <p className="font-label-md text-label-md text-on-surface-variant mt-1">Qty: 1</p>
                </div>
                <div className="font-price-display text-price-display text-deep-forest text-lg">
                  $65.00
                </div>
              </div>
              
              {/* Item 2 */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-24 rounded-lg bg-surface-container overflow-hidden flex-shrink-0">
                  <img alt="Calathea Orbifolia" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAv5kNlDKA8eLL0KnnrhOynh8MG-QCwsPW4dvWU_CZBSeff8-rRuxEZQmn2ViFblxKecemTN0jdluV9yxIj8iLgHqxCsRxQqMWL21xq5VlhhRoVQ1NHVy-ueeVAuZvygz8v9hwppIWXb9Svv6ljo1mWHEkPPxMX3OxGwnByV27nyNGD3daAHvrOORkDHVM_CQ11VTqSJI_l2ClGYwvO3TOvS7J5z2R8c3YF7oR6WVknXcN26uyj2Ob0PR6reOR3pGH7JFiQAyDC66A"/>
                </div>
                <div className="flex-grow">
                  <h3 className="font-body-md text-body-md font-bold text-deep-forest">Calathea Orbifolia</h3>
                  <p className="font-body-md text-body-md text-sage-text text-sm">Medium • Terracotta</p>
                  <p className="font-label-md text-label-md text-on-surface-variant mt-1">Qty: 2</p>
                </div>
                <div className="font-price-display text-price-display text-deep-forest text-lg">
                  $90.00
                </div>
              </div>
            </div>
            
            {/* Calculation */}
            <div className="space-y-3 border-t border-surface-variant pt-4 mb-stack-lg">
              <div className="flex justify-between font-body-md text-body-md text-on-surface-variant">
                <span>Subtotal</span>
                <span>$155.00</span>
              </div>
              <div className="flex justify-between font-body-md text-body-md text-on-surface-variant">
                <span>Shipping</span>
                <span>$15.00</span>
              </div>
              <div className="flex justify-between font-body-md text-body-md text-on-surface-variant">
                <span>Taxes</span>
                <span>$12.40</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end border-t border-surface-variant pt-4 mb-stack-lg">
              <span className="font-headline-sm text-headline-sm text-deep-forest">Total</span>
              <span className="font-price-display text-price-display text-primary text-3xl">$182.40</span>
            </div>
            
            {/* Action Button */}
            <button className="w-full py-4 bg-deep-forest text-surface-white font-headline-sm text-headline-sm rounded-full hover:bg-leafy-green hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 shadow-md">
              <span className="material-symbols-outlined">lock</span>
              Complete Order
            </button>
            <p className="text-center font-label-md text-label-md text-outline mt-4">
              Payments are secure and encrypted.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
