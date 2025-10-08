'use client'
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Menu, X, ShoppingCart, PawPrint, Heart, Star } from 'lucide-react'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuRef = useRef(null)

  const menuItems = [
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
    { name: 'Gallery', url: '/gallery' },
    { name: 'Products', url: '/products' },
    { name: 'Contact', url: '/contactus' },
    { name: 'Blog', url: '/blog' },
  ]

  // close on outside click
  useEffect(() => {
    function onDocClick(e) {
      if (!menuRef.current) return
      if (mobileOpen && !menuRef.current.contains(e.target)) setMobileOpen(false)
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [mobileOpen])

  // lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <div className="bg-light">
      {/* Navbar */}
      <nav
        className="shadow-md sticky top-0 z-50 bg-cream"
        aria-label="Primary navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Logo */}
            <Link href={'/'} className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-green"
                aria-hidden
              >
                <PawPrint size={20} className="text-white" />
              </div>
              <span className="text-2xl font-bold text-green">
                PawsHub
              </span>
            </Link>

            {/* Center/Desktop nav */}
            <div className="hidden md:flex md:items-center md:space-x-8">
              {menuItems.map((item, idx) => (
                <Link
                  key={idx}
                  href={item?.url}
                  className="relative group text-gray-800 font-medium px-2 py-1 hover:text-green transition-colors duration-200"
                >
                  {item.name}
                  <span
                    className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green transition-all duration-300 group-hover:w-full"
                    aria-hidden
                  />
                </Link>
              ))}
            </div>

            {/* Right: Actions + Hamburger */}
            <div className="flex items-center space-x-3">
              {/* action icons (desktop only) */}
              <div className="hidden md:flex items-center space-x-3">
               
              </div>

              {/* mobile hamburger */}
              <button
                className="md:hidden p-2 rounded-md inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green"
                onClick={() => setMobileOpen((s) => !s)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          ref={menuRef}
          className={`bg-cream md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
            mobileOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 pt-3 pb-4 space-y-2 border-t border-lightGreen">
            {menuItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.url}
                className="block px-4 py-3 rounded-lg text-gray-800 font-medium hover:bg-lightGreen hover:text-green transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            {/* Mobile action buttons */}
            <div className="mt-2 px-4 flex items-center gap-3">
              <button className="flex-1 py-2 rounded-md bg-green text-white font-medium text-center">
                Shop Now
              </button>
              <button className="p-2 rounded-md border border-gray-200" aria-label="Cart">
                <ShoppingCart size={18} />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}
