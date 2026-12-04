'use client';
import { siteConfig } from '@/data/site'
import Link from 'next/link'
import React, { useState } from 'react'
import { Menu, X } from "lucide-react";
import Image from "next/image";
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  

  return (
    <header  className="absolute top-0 left-0 z-50 w-full bg-[#1c1c1a]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1 md:px-12 sticky">
              {/* Brand */}
<Link href="/" className="relative z-50">
<Image
  src="/images/logo.jpg"
  alt={siteConfig.name}
  width={370}
  height={90}
  priority
  className="h-16 w-auto object-contain md:h-20"
/>

</Link>

 {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex ">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-white/80 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

                    {/* Mobile menu button */}
        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-white md:hidden"
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
        </nav>

      {/* Mobile navigation */}
          {isMenuOpen && (
            <div  className="absolute left-0 top-full w-full bg-[#1c1c1a] px-6 py-6 md:hidden">
              <div className="flex flex-col gap-5">
                  {siteConfig.navigation.map((item) =>(
                      <Link 
                       href={item.href}
                          onClick={() => setIsMenuOpen(false)}
                         className="text-sm text-white/80 transition-colors hover:text-white"
                      >
                      {item.label}
                      </Link>
                  ))

                  }
              </div>
            </div>
          )}


    </header>
  )
}

export default Navbar