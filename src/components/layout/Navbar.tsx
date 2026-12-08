'use client';
import { siteConfig } from '@/data/site'
import Link from 'next/link'
import React, { useState } from 'react'
import { Menu, X, Search, ShoppingBag } from "lucide-react";
import Image from "next/image";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Nav items from the image: "The Collections", "Custom Art", "Our Story", "Connect"
  // Falling back to siteConfig.navigation if dynamic, or hardcoding matching links:
  const navItems = siteConfig.navigation || [
    { label: "The Collections", href: "/collections" },
    { label: "Custom Art", href: "/custom-art" },
    { label: "Our Story", href: "/our-story" },
    { label: "Connect", href: "/connect" },
  ];

  return (
    <header className="absolute top-0 left-0 z-50 w-full bg-[#141414] border-b border-white/5">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
        {/* Brand / Logo */}
        <Link href="/" className="relative z-50 flex items-center">
          <Image
            src="/images/logo.jpg"
            alt={siteConfig.name || "MIRAKI Art Wall & Decor"}
            width={160}
            height={60}
            priority
            className="h-14 w-auto object-contain md:h-16"
          />
        </Link>

        {/* Center Desktop Navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs tracking-wider font-light text-[#dfdfdf] transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right Icons: Search & Shopping Bag */}
        <div className="hidden items-center gap-6 md:flex">
          <button 
            type="button" 
            aria-label="Search" 
            className="text-[#c4a275] hover:text-[#e2b984] transition-colors"
          >
            <Search size={20} strokeWidth={1.5} />
          </button>
          
          <Link 
            href="/cart" 
            className="relative text-[#c4a275] hover:text-[#e2b984] transition-colors"
            aria-label="Cart"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {/* Small Gold Notification Badge */}
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#d4af37]">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d4af37] opacity-75"></span>
            </span>
          </Link>
        </div>

        {/* Mobile menu button and action items */}
        <div className="flex items-center gap-4 md:hidden">
          <button 
            type="button" 
            aria-label="Search" 
            className="text-[#c4a275]"
          >
            <Search size={19} />
          </button>
          <Link href="/cart" className="relative text-[#c4a275]">
            <ShoppingBag size={19} />
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[#d4af37]" />
          </Link>
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white ml-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation overlay */}
      {isMenuOpen && (
        <div className="absolute left-0 top-full w-full bg-[#141414] border-t border-white/5 px-6 py-6 md:hidden shadow-lg">
          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-light text-white/80 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar;