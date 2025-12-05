'use client'

import { ColorPalette } from '@/utils/type'
import React, { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react' // icon for scroll to top

interface StyleObject {
  [key: string]: string | number | undefined
}

export interface ValueProp<T = string> {
  value: T
  style?: StyleObject
  alt?: string
}

export interface NavLink {
  label: string
  href: string
  style?: StyleObject
}

export interface HeaderProps {
  renderAction?: 'preview' | 'live' | string
  image?: ValueProp<string> | string
  navLinks?: NavLink[]
  background?: string | ValueProp<string>
  className?: string
  theme?: ColorPalette
  inlineEditor?: (
    event: React.MouseEvent<HTMLElement>,
    props: HeaderProps,
    key: string,
  ) => void
}

type DefaultPropsType = Required<
  Omit<HeaderProps, 'renderAction' | 'inlineEditor'>
> & {
  inlineEditor?: HeaderProps['inlineEditor']
}

const defaultProps: DefaultPropsType = {
  image: {
    value:
      'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=100&h=100&fit=crop',
    alt: 'Swaad image',
    style: {},
  },
  navLinks: [
    { label: 'Home', href: '/home', style: {} },
    { label: 'About', href: '/about', style: {} },
    { label: 'Services', href: '/services', style: {} },
    { label: 'Contact', href: '/contact', style: {} },
  ],
  background: '',
  className: '',
  inlineEditor: undefined,
  theme: {
    name: 'Royal Indigo',
    colors: ['#4F46E5', '#E0E7FF', '#F5F3FF', '#111827'],
    text: '#111827',
    textColors: ['#FFFFFF', '#111827', '#111827', '#FFFFFF'],
    cardColors: ['#FFFFFF', '#1E1B4B'],
    isDark: false,
  },
}

const extractValue = <T,>(input?: T | ValueProp<T> | string): T | string => {
  if (input == null) return ''
  if (typeof input === 'string' || typeof input === 'number') return input
  if (typeof input === 'object' && 'value' in input)
    return (input as ValueProp).value ?? ''
  return ''
}

const Header: React.FC<HeaderProps> = (props) => {
  const [isSticky, setIsSticky] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) setIsSticky(true)
      else setIsSticky(false)

      if (window.scrollY > 300) setShowScrollTop(true)
      else setShowScrollTop(false)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const isPreview = props?.renderAction === 'preview'
  const final = isPreview ? defaultProps : (props ?? {})

  const imageSrc = extractValue(final.image) as string
  const imageAlt =
    typeof final.image === 'object' && (final.image as ValueProp<string>).alt
      ? (final.image as ValueProp<string>).alt
      : 'image'
  const navLinks = final.navLinks ?? defaultProps.navLinks

  return (
    <>
      {/* Header */}
      <header
        className={`header fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isSticky ? 'bg-[#111722] shadow-lg py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className='flex w-full flex-wrap px-4 lg:flex-nowrap lg:items-center lg:px-5 xl:px-10 2xl:px-20'>
          {/* Logo */}
          <div className='relative z-50 max-w-[250px] lg:w-full xl:max-w-[350px]'>
            {imageSrc && (
              // eslint-disable-next-line @next/next/no-html-link-for-pages
              <a href='/' aria-label='Home' className='inline-block'>
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className='h-[50px] rounded-md object-cover'
                  onClick={
                    typeof final.inlineEditor === 'function'
                      ? (e) => final.inlineEditor!(e, final, 'image')
                      : undefined
                  }
                />
              </a>
            )}
          </div>

          {/* Navigation */}
          <div className='bg-dark top-0 left-0 z-40 justify-center p-5 lg:visible lg:static lg:flex lg:h-auto lg:justify-start lg:bg-transparent lg:p-0 lg:opacity-100 md:block hidden'>
            <div className='w-full self-center'>
              <nav>
                <ul className='navbar flex flex-col items-center justify-center space-y-5 text-center lg:flex-row lg:justify-start lg:space-y-0 lg:space-x-10'>
                  {navLinks.map((link, idx) => (
                    <li key={idx}>
                      <a
                        href={link.href === 'home' ? '/' : link.href}
                        onClick={
                          typeof final.inlineEditor === 'function'
                            ? (e) =>
                                final.inlineEditor!(
                                  e,
                                  final,
                                  `navLinks[${idx}].label`,
                                )
                            : undefined
                        }
                        className='text-[#79808a] hover:text-[#4a6cf7] inline-flex items-center justify-center text-center text-base py-3'
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button className='text-dark relative z-50 lg:hidden dark:text-white ml-auto'>
            <svg
              width='22'
              height='22'
              viewBox='0 0 22 22'
              className='menu fill-current'
            >
              <path d='M2.75 3.66666H19.25V5.49999H2.75V3.66666ZM2.75 10.0833H19.25V11.9167H2.75V10.0833ZM2.75 16.5H19.25V18.3333H2.75V16.5Z'></path>
            </svg>
          </button>
        </div>
      </header>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className='fixed bottom-6 right-6 z-[999] rounded-xs bg-[#4a6cf7] p-3 text-white shadow-lg hover:bg-[#3b5ce3] transition-all duration-300'
          aria-label='Scroll to top'
        >
          <ArrowUp size={20} />
        </button>
      )}
    </>
  )
}

export default Header
