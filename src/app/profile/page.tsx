"use client"

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (!localStorage.getItem('isLoggedIn')) {
      router.push('/login');
    }
  }, [router]);

  if (!isMounted) return null;

  return (
    <div className="flex-1 max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop py-stack-lg md:py-section-gap flex flex-col md:flex-row gap-gutter pt-24">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 flex-shrink-0 mb-stack-lg md:mb-0">
        <div className="bg-surface-white rounded-xl botanical-shadow p-stack-md sticky top-32">
          <div className="flex items-center gap-stack-sm mb-stack-lg px-stack-sm">
            <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-primary-container font-headline-sm text-headline-sm">
              JD
            </div>
            <div>
              <p className="font-label-md text-label-md text-sage-text">Welcome back,</p>
              <p className="font-headline-sm text-headline-sm text-deep-forest">Halo, Jane Doe</p>
            </div>
          </div>
          <nav className="flex flex-col gap-stack-sm">
            <Link href="/profile" className="flex items-center gap-stack-sm px-stack-sm py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md transition-colors">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
              Overview
            </Link>
            <Link href="/cart" className="flex items-center gap-stack-sm px-stack-sm py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors font-label-md text-label-md">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>local_shipping</span>
              My Orders
            </Link>
            <Link href="#" className="flex items-center gap-stack-sm px-stack-sm py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors font-label-md text-label-md">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>favorite</span>
              Wishlist
            </Link>
            <Link href="/settings" className="flex items-center gap-stack-sm px-stack-sm py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors font-label-md text-label-md">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>settings</span>
              Settings
            </Link>
            <button onClick={() => { localStorage.removeItem('isLoggedIn'); router.push('/login'); }} className="flex w-full items-center gap-stack-sm px-stack-sm py-2 mt-4 rounded-lg text-alert-red hover:bg-error-container/30 transition-colors font-label-md text-label-md">
              <span className="material-symbols-outlined text-[20px]">logout</span>
              Sign Out
            </button>
          </nav>
        </div>
      </aside>

      {/* Dashboard Content */}
      <section className="flex-1 flex flex-col gap-stack-lg">
        {/* Welcome Banner */}
        <div className="bg-surface-white rounded-xl botanical-shadow p-stack-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-stack-md">
          <div className="z-10 relative">
            <h1 className="font-headline-lg text-headline-lg text-deep-forest mb-stack-sm">Halo, Jane Doe!</h1>
            <p className="font-body-lg text-body-lg text-sage-text max-w-md">Your urban oasis is growing beautifully. You have 2 orders arriving soon and 1 plant care reminder.</p>
          </div>
          <div className="w-full md:w-1/3 h-40 rounded-lg overflow-hidden relative z-10">
            <img alt="Serene indoor plants" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFTnwzcEoxos56Q62QDfOk58t9qqBGD2tIov8PdFQYdz1TfwLBlnyiK4DS-iopFlpHo5RNzgevr2SMwCkNr6aayjK2j9kBCe8f9V98hTs2xRmsAr4IZda2i7Y0u_PPalGSFMwUziTsQ8WK1LzzfiXbzit70ozM9YXHIg-D5nZCVZFYJoAHjmsccPfqb00ZFlw2yALUsPyICS66FmU4hdv5XQy8SJ3cvVsGC5t5WAbVO55lEvRrQNS7DT2EAUN9dIdwMvYshnUiIAU" />
          </div>
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-secondary-container rounded-full opacity-20 blur-3xl z-0"></div>
          <div className="absolute -left-10 -top-10 w-40 h-40 bg-primary-fixed-dim rounded-full opacity-20 blur-2xl z-0"></div>
        </div>

        {/* Bento Grid: Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {/* Recent Orders */}
          <div className="bg-surface-white rounded-xl botanical-shadow p-stack-lg flex flex-col h-full">
            <div className="flex justify-between items-center mb-stack-md">
              <h2 className="font-headline-sm text-headline-sm text-deep-forest">Recent Orders</h2>
              <a className="font-label-md text-label-md text-primary hover:underline" href="#">View All</a>
            </div>
            <div className="flex flex-col gap-stack-sm flex-1">
              {/* Order Item */}
              <div className="flex items-center gap-stack-sm p-stack-sm rounded-lg hover:bg-surface-container-low transition-colors border border-outline-variant/30">
                <div className="w-16 h-16 rounded bg-surface-variant overflow-hidden flex-shrink-0">
                  <img alt="Monstera plant" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7lY3NIp9FizMICpXKacx-IWwo0T7tQkRBAt0oh7MMwYfjL0oD1jcIGTEsYx6AP1P5HCpBv0rGm-79vKfzq8wOZFRr5HOfYm7lM6jOA2kcB-Ge-s4BmGo-6CkHf_SO71fiRLL5IfSsWOOepvk3FwgY4vXywVaAkMG5ov5X4TmUpHpYlSyD0D2Jvjdgl_2JM56qKVausBYTKK2C36Cy3xkFLy0z0eIBYD9sFJAmnYBOg2ktEd9KnqDltwMiFzd36lpIKGOn15RS0Lg" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-label-md text-label-md text-deep-forest truncate">Monstera Deliciosa</p>
                  <p className="font-body-md text-body-md text-sage-text text-sm">Order #ORD-8923</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <span className="inline-flex items-center px-2 py-1 rounded-full bg-secondary-container text-primary-container font-label-md text-[12px]">
                    Shipped
                  </span>
                </div>
              </div>
              {/* Order Item */}
              <div className="flex items-center gap-stack-sm p-stack-sm rounded-lg hover:bg-surface-container-low transition-colors border border-outline-variant/30">
                <div className="w-16 h-16 rounded bg-surface-variant overflow-hidden flex-shrink-0">
                  <img alt="Snake Plant" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiR9Ku0TlU3kqWRtNO_1GQx74IVMITB4lIXgTzn4QZ26o2jGCgxh2cqYj_ekRv9LbmwJiRVkLjZ_Bvlb15x2bnioB2_Y4HfgS1Od8ohQiLGiKe29iLq3tn4F_hmGWdIbQN9wqG-_yzeCZPyhb2Z_HqssSvwnwfnazz2Obmiccf0p5eiCqh9_XXXYhI36Z1Jt5QCpjcwgzV3iHWoN2fUM0tkK2MGyvduEkyRADHYu8dwH81dY_YoM4lBN9ngj0ebAuRKnRvt184COg" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-label-md text-label-md text-deep-forest truncate">Snake Plant Laurentii</p>
                  <p className="font-body-md text-body-md text-sage-text text-sm">Order #ORD-8810</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <span className="inline-flex items-center px-2 py-1 rounded-full bg-surface-container-highest text-on-surface-variant font-label-md text-[12px]">
                    Delivered
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Plant Collection Summary */}
          <div className="bg-surface-white rounded-xl botanical-shadow p-stack-lg flex flex-col h-full">
            <div className="flex justify-between items-center mb-stack-md">
              <h2 className="font-headline-sm text-headline-sm text-deep-forest">Plant Collection</h2>
              <a className="font-label-md text-label-md text-primary hover:underline" href="#">Manage</a>
            </div>
            <div className="grid grid-cols-2 gap-stack-sm flex-1">
              {/* Collection Card 1 */}
              <div className="relative group rounded-lg overflow-hidden aspect-square cursor-pointer">
                <img alt="Fiddle Leaf Fig" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAd3S7aVFoGNK-ZJrOUNXy83ExQ0fVr4xgQuoJ9qX5d_sSfe4KVPiARCW3tTetQI5yeIRLksIULKkdT2YSTH8Z-c-OKxzmwZSvIOuMDj_5rgrrOPFkkpiJUqcIIvit1x2HHHYnpuB3qk0BJHRDzWTEk-HQgfhcmFMRpibcVF5Z8U1ekkQkymRw61GTpqHXvx3nchzifKmbBEO4PjhsEZL4nWpWugz0gDelvnaPTixeAfcIhJTDVNjOEK8Ar9Oq7TJHxxQWdD7FFIV8" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/80 to-transparent flex flex-col justify-end p-stack-sm">
                  <p className="font-label-md text-label-md text-on-primary">Ficus Lyrata</p>
                  <p className="font-body-md text-body-md text-on-primary/80 text-sm">Thriving</p>
                </div>
              </div>
              {/* Collection Card 2 */}
              <div className="relative group rounded-lg overflow-hidden aspect-square cursor-pointer">
                <img alt="String of Pearls" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSRaJ6DbNyzJA4PoxZSrV0x_C6v-aIncV9UkOSBdzDX61ir2XL3CdocLMzbpbbg1qcRtulIWdt_Tnt4Umxz-gxThoKqebBWflQOrERKAQYEkJEQXz4cxzsLS7dqBiAT9ANgL1HTbWWSiU1ajAUuJEF3YIzEDB4Fvhkp28jgMDW05rkGstjmsyWi4HYBk8nRMMXwfDBtKIYpYEZM40Xd01UVgisDe6TefN6X5NXkp9oF6QsJ1Fqgdj9mGR3kZyQHV75lI6qUQo0BjY" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/80 to-transparent flex flex-col justify-end p-stack-sm">
                  <p className="font-label-md text-label-md text-on-primary">String of Pearls</p>
                  <p className="font-body-md text-body-md text-on-primary/80 text-sm">Needs Water</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions / Support */}
        <div className="bg-surface-container-low rounded-xl p-stack-lg border border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-stack-md">
          <div className="flex items-center gap-stack-md">
            <div className="w-12 h-12 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>support_agent</span>
            </div>
            <div>
              <h3 className="font-headline-sm text-headline-sm text-deep-forest">Need Help?</h3>
              <p className="font-body-md text-body-md text-sage-text">Our plant experts are here to assist you.</p>
            </div>
          </div>
          <button className="px-6 py-3 rounded-full border-2 border-primary text-primary font-label-md text-label-md hover:bg-primary hover:text-on-primary transition-colors duration-300">
            Contact Support
          </button>
        </div>
      </section>
    </div>
  )
}
