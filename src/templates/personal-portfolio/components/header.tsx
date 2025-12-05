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
      'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=96&h=96&fit=crop',
    alt: 'Brand',
    keyword: 'image',
    style: {},
  },
  navLinks: [
    { label: 'Home', href: 'home', style: {} },
    { label: 'About', href: 'about', style: {} },
    { label: 'Services', href: 'services', style: {} },
    { label: 'Contact', href: 'contact', style: {} },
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
      <div className='container mx-auto px-6 lg:px-12 py-4 flex items-center justify-between'>
        {/* Brand (image or text fallback) */}
        <Link
          href='/home'
          className='flex items-center gap-3'
          aria-label='Home'
        >
          {finalProps.image?.value ? (
            <Image
              src={finalProps.image.value}
              alt={finalProps.image.alt || 'Brand'}
              width={36}
              height={36}
              className='rounded-md w-9 h-9'
              style={finalProps.image.style}
            />
          ) : (
            <span className='text-xl font-extrabold text-indigo-600'>
              Brand
            </span>
          )}
        </Link>

        {/* Desktop nav */}
        <nav className='hidden md:block'>
          <ul className='flex gap-8 items-center'>
            {finalProps?.navLinks &&
              finalProps?.navLinks.map((l, i) => (
                <li key={`${l.href}-${i}`}>
                  <Link
                    href={`/${l.href?.replace(/^\/+/, '') || ''}`}
                    className='font-medium hover:text-indigo-600'
                    style={l.style}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        {/* CTA placeholder (optional) */}
        <div className='hidden md:flex gap-4'>
          <Link
            href='#'
            className='bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-500'
          >
            Action
          </Link>
        </div>

        {/* Mobile burger (no drawer logic for brevity) */}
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
