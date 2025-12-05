'use client'

import React from 'react'
import Image from 'next/image'
import { ValueProp } from '@/utils/type'

/* --------------------------------
 * Types — YOUR strategy
 * -------------------------------- */
type SocialLink = {
  platform: 'facebook' | 'twitter' | 'youtube' | 'linkedin' | string
  href: ValueProp // href.value holds the URL
  style?: React.CSSProperties
}

export interface ConnectWithMeProps {
  renderAction?: 'preview' | 'live' | string
  eyebrow: ValueProp // small label, e.g., "ABOUT ME"
  heading: ValueProp // main title (supports line breaks via <br/> in value if you wish)
  subText?: ValueProp // description paragraph
  image?: ValueProp // optional decorative/side image (image.value = src, image.alt)
  alignment?: ValueProp // alignment control
  socials?: SocialLink[] // social icons/links
}

/* --------------------------------
 * Default preview data
 * -------------------------------- */
const defaultProps: Required<Omit<ConnectWithMeProps, 'renderAction'>> = {
  eyebrow: { value: 'ABOUT ME', style: {} },
  heading: { value: 'Better design,\nbetter experience', style: {} },
  subText: {
    value:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui ligula, malesuada vel convallis in, tincidunt ut mi. Vestibulum sit amet urna placerat, tempor soloa demanium testi lor.',
    style: {},
  },
  image: {
    value:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80',
    alt: 'Person working on design',
    style: {},
  },
  alignment: { value: 'left', style: {} },
  socials: [
    { platform: 'facebook', href: { value: '#', style: {} } },
    { platform: 'twitter', href: { value: '#', style: {} } },
    { platform: 'youtube', href: { value: '#', style: {} } },
    { platform: 'linkedin', href: { value: '#', style: {} } },
  ],
}

/* --------------------------------
 * Component — preview/live toggle (your pattern)
 * -------------------------------- */
const ConnectWithMe: React.FC<ConnectWithMeProps> = (props) => {
  const p =
    props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

  const align = p.alignment?.value || 'left'
  const alignItems =
    align === 'left'
      ? 'items-start'
      : align === 'right'
        ? 'items-end'
        : 'items-center'
  const textAlign =
    align === 'left'
      ? 'text-left'
      : align === 'right'
        ? 'text-right'
        : 'text-center'
  const justifyButtons =
    align === 'left'
      ? 'justify-start'
      : align === 'right'
        ? 'justify-end'
        : 'justify-center'

  const renderIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'facebook':
        return (
          <svg
            className='w-5 h-5'
            viewBox='0 0 24 24'
            fill='currentColor'
            aria-hidden='true'
          >
            <path d='M22 12a10 10 0 10-11.5 9.87v-6.99H8v-2.88h2.5V9.41c0-2.46 1.46-3.82 3.7-3.82 1.07 0 2.19.19 2.19.19v2.4h-1.23c-1.21 0-1.59.75-1.59 1.52v1.82H18l-.4 2.88h-2.5v6.99A10 10 0 0022 12z' />
          </svg>
        )
      case 'twitter':
        return (
          <svg
            className='w-5 h-5'
            viewBox='0 0 24 24'
            fill='currentColor'
            aria-hidden='true'
          >
            <path d='M12 2.04c-5.5 0-9.96 4.46-9.96 9.96 0 4.41 2.86 8.14 6.84 9.45.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.17-1.11-1.48-1.11-1.48-.91-.62.07-.61.07-.61 1.01.07 1.55 1.04 1.55 1.04.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10 10 0 0012 2.04z' />
          </svg>
        )
      case 'youtube':
        return (
          <svg
            className='w-5 h-5'
            viewBox='0 0 24 24'
            fill='currentColor'
            aria-hidden='true'
          >
            <path d='M23.498 6.186a3.003 3.003 0 00-2.116-2.126C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.382.56A3.003 3.003 0 00.502 6.186 31.27 31.27 0 000 12a31.27 31.27 0 00.502 5.814 3.003 3.003 0 002.116 2.126C4.5 20.5 12 20.5 12 20.5s7.5 0 9.382-.56a3.003 3.003 0 002.116-2.126A31.27 31.27 0 0024 12a31.27 31.27 0 00-.502-5.814zM9.75 15.02V8.98L15.5 12l-5.75 3.02z' />
          </svg>
        )
      case 'linkedin':
      default:
        return (
          <svg
            className='w-5 h-5'
            viewBox='0 0 24 24'
            fill='currentColor'
            aria-hidden='true'
          >
            <path d='M20.45 20.45h-3.56v-4.13c0-.99-.02-2.27-1.38-2.27-1.38 0-1.59 1.08-1.59 2.2v4.2H9.35V9h3.42v1.56h.05c.48-.9 1.66-1.85 3.42-1.85 3.66 0 4.34 2.41 4.34 5.54v6.76zM5.34 7.43a2.07 2.07 0 110-4.14 2.07 2.07 0 010 4.14zM6.99 20.45H3.7V9h3.29v11.45z' />
          </svg>
        )
    }
  }

  return (
    <>
      <section className='py-20 bg-white text-slate-900'>
        <div className='max-w-7xl mx-auto px-6 lg:px-12 relative'>
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 ${textAlign}`}
          >
            {/* Left - Headline */}
            <div className={`lg:col-span-6 flex flex-col ${alignItems}`}>
              <p
                className='text-sm font-medium text-indigo-500 mb-3'
                style={p.eyebrow.style}
              >
                {p.eyebrow.value}
              </p>

              <h2
                className='text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 whitespace-pre-line'
                style={p.heading.style}
              >
                {p.heading.value}
              </h2>

              {p.subText?.value && (
                <p
                  className='mt-6 text-slate-500 max-w-xl'
                  style={p.subText.style}
                >
                  {p.subText.value}
                </p>
              )}

              {/* Socials */}
              {p.socials?.length ? (
                <div
                  className={`mt-6 flex items-center gap-4 ${justifyButtons}`}
                >
                  {p.socials.map((s, i) => (
                    <a
                      key={i}
                      href={s.href.value || '#'}
                      className='w-10 h-10 rounded-full flex items-center justify-center border border-slate-200 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition'
                      aria-label={s.platform}
                      style={s.style}
                    >
                      {renderIcon(s.platform)}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Right - Optional image */}
            <div className='lg:col-span-6'>
              {p.image?.value && (
                <div className='lg:pl-12'>
                  <div className='rounded-3xl overflow-hidden shadow-xl ring-1 ring-black/5'>
                    <Image
                      src={p.image.value}
                      alt={p.image.alt || ''}
                      width={1200}
                      height={900}
                      className='w-full h-full object-cover'
                      style={p.image.style}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Decorative circle on right (top) */}
          <div className='absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none'>
            <div className='w-40 h-40 rounded-full bg-gradient-to-br from-slate-100 to-slate-50 opacity-80' />
          </div>
        </div>
      </section>
    </>
  )
}

export default ConnectWithMe
