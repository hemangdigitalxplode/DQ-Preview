'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

/* --------------------------------
 * Types matching your globalComponents schema
 * -------------------------------- */

type StyleObject = Record<string, string | number | undefined>

type ValueProp<T = string> = {
  value: T
  style?: StyleObject
  alt?: string // for images
  keyword?: string // for images
}

type NavLink = { label: string; href: string; style?: StyleObject }

export interface HeaderGCProps {
  renderAction?: 'preview' | 'live' | string // optional (keeps your pattern)
  style: StyleObject
  image?: ValueProp<string> // { value, alt, keyword, style }
  navLinks?: NavLink[]
  background?: string
  className?: string
}

/* --------------------------------
 * Defaults (preview data)
 * -------------------------------- */
const headerDefault: Required<Omit<HeaderGCProps, 'renderAction'>> = {
  style: {},
  image: {
    value:
      'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/Adornix.png',
    alt: 'Brand',
    keyword: 'image',
    style: {},
  },
  navLinks: [
    { label: 'HOME', href: 'home', style: {} },
    { label: 'ABOUT US', href: 'about', style: {} },
    { label: 'COLLECTIONS', href: 'services', style: {} },
    { label: 'PAGES', href: 'pages', style: {} },
    { label: 'CONTACT US', href: 'contact', style: {} },
  ],
  background: '',
  className: '',
}

/* --------------------------------
 * Header — uses your schema directly
 * -------------------------------- */
const Header: React.FC<HeaderGCProps> = (props) => {
  const finalProps =
    props?.renderAction === 'preview'
      ? headerDefault
      : (props as HeaderGCProps) || headerDefault

  return (
    <header
      className={`sticky top-0 left-0 w-full bg-white/80 backdrop-blur-sm z-50 ${finalProps.className}`}

      style={{ ...(finalProps.style || {}) }}
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between'>
        {/* Left: Logo */}
        <Link
          href='/home'
          className='flex items-center gap-3'
          aria-label='Home'
        >
          <div className='relative w-50 h-15 '>
            {finalProps?.image?.value ? (
              <Image
                src={finalProps.image.value}
                alt={finalProps.image.alt || 'Brand'}
                fill
                className='object-contain rounded-md'
                style={finalProps.image.style}
              />
            ) : (
              <span className='text-xl font-extrabold text-[#8c722d]'>
                Brand
              </span>
            )}
          </div>
        </Link>

        {/* Right: Nav + CTA */}
        <div className='hidden md:flex items-center gap-10'>
          <nav>
            <ul className='flex gap-8 items-center'>
              {finalProps?.navLinks &&
                finalProps.navLinks.map((l, i) => (
                  <li key={`${l.href}-${i}`}>
                    <Link
                      href={`/${l.href?.replace(/^\/+/, '') || ''}`}
                      className='font-medium hover:text-[#8c722d] transition-all'
                      style={l.style}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
          <Link
            href='#'
            className='bg-[#8c722d] text-white px-4 py-2 rounded-md hover:bg-[#7a6427] transition-all md:px-6 md:py-2 md:rounded-full'
          >
            SHOP NOW
          </Link>
        </div>

        {/* Mobile burger */}
        <div className='md:hidden'>
          <button
            className='p-2 rounded-md hover:bg-slate-100'
            aria-label='Menu'
          >
            <svg
              className='w-6 h-6'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M4 6h16M4 12h16M4 18h16'
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header