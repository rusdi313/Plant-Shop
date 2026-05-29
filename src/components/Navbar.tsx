"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, Menu, ArrowRight } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'

export default function Navbar() {
  const pathname = usePathname()

  if (pathname?.startsWith('/admin') || pathname === '/') {
    return null
  }

  const navLinks = [
    { name: 'Home', href: '/home' },
    { name: 'Shop', href: '/shop' },
    { name: 'Care Guide', href: '/care' },
    { name: 'Settings', href: '/settings' },
  ]

  return (
    <nav className="fixed w-full z-50 glass-nav transition-all duration-300 border-b border-surface-dim/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-primary tracking-tight">
              GreenSpace
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-2 items-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href))
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors px-4 py-2 rounded-full ${isActive
                    ? "text-primary bg-white/50 border border-gray-200"
                    : "text-gray-700 hover:text-primary border border-transparent"
                    }`}
                >
                  {link.name}
                </Link>
              )
            })}
          </div>

          {/* Search, Cart & Contact */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <input
                className="w-48 pl-10 pr-4 py-2 rounded-full bg-white/50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm text-gray-700 placeholder-gray-500"
                placeholder="Search..."
                type="text"
              />
              <Search className="w-4 h-4 text-gray-500 absolute left-4 top-1/2 transform -translate-y-1/2" />
            </div>
            <Link href="/profile" className="p-2 text-gray-700 hover:text-primary transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>person</span>
            </Link>
            <Link href="/cart" aria-label="Shopping Cart" className="text-gray-700 hover:text-primary transition-transform duration-300 relative group">
              <span className="material-symbols-outlined text-[24px]">shopping_cart</span>
              <span className="absolute -top-1 -right-2 bg-alert-red text-surface-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">2</span>
            </Link>
            <Link href="/shop" className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-[#1B4332] transition-colors flex items-center gap-2">
              Shop Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Sheet>
              <SheetTrigger className="text-gray-700 hover:text-primary focus:outline-none">
                <Menu className="h-6 w-6" />
              </SheetTrigger>
              <SheetContent side="left" className="sm:max-w-xs">
                <nav className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href))
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        className={`text-lg font-medium ${isActive ? "text-primary" : "text-gray-700 hover:text-primary"}`}
                      >
                        {link.name}
                      </Link>
                    )
                  })}
                  <Link href="/contact" className={`text-lg font-medium ${pathname === '/contact' ? "text-primary" : "text-gray-700 hover:text-primary"}`}>
                    Contact
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </div>
    </nav>
  )
}
