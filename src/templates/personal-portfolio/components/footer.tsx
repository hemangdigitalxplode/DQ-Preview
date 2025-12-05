'use client'

import React from 'react'
import Link from 'next/link'

/* --------------------------------
 * Types matching your globalComponents schema
 * -------------------------------- */

type StyleObject = Record<string, string | number | undefined>

type ValueProp<T = string> = {
  value: T
  style?: StyleObject
}

type FooterLink = { label: string; href: string; style?: StyleObject }

type FooterContact = {
  email?: ValueProp<string>
  phone?: ValueProp<string>
  address?: ValueProp<string>
}

type Socials = {
  items: string[] // ["facebook","instagram","twitter"]
  style?: StyleObject
}

export interface FooterGCProps {
  renderAction?: 'preview' | 'live' | string // optional (keeps your pattern)
  style?: StyleObject
  links?: FooterLink[]
  contact?: FooterContact
  socials?: Socials
  copyright?: ValueProp<string>
  socialLinks?: Record<string, string> // platform -> url
}

/* --------------------------------
 * Defaults (preview data)
 * -------------------------------- */
const footerDefault: Required<Omit<FooterGCProps, 'renderAction'>> = {
  style: {},
  links: [
    { label: 'Home', href: 'home', style: {} },
    { label: 'About', href: 'about', style: {} },
    { label: 'Services', href: 'services', style: {} },
    { label: 'Contact', href: 'contact', style: {} },
  ],
  contact: {
    email: { value: 'hello@example.com', style: {} },
    phone: { value: '+91 98765 43210', style: {} },
    address: { value: 'Koramangala, Bengaluru, India', style: {} },
  },
  socials: { items: ['facebook', 'instagram', 'twitter'], style: {} },
  copyright: { value: '© 2025 Your Brand. All rights reserved.', style: {} },
  socialLinks: {
    facebook: '#',
    instagram: '#',
    twitter: '#',
    linkedin: '#',
  },
}

/* --------------------------------
 * Icons
 * -------------------------------- */
const SocialIcon = ({ platform }: { platform: string }) => {
  switch (platform.toLowerCase()) {
    case 'facebook':
      return (
        <svg
          className='w-5 h-5 text-slate-200'
          viewBox='0 0 24 24'
          fill='currentColor'
        >
          <path d='M22 12a10 10 0 10-11.5 9.87v-6.99H8v-2.88h2.5V9.41c0-2.46 1.46-3.82 3.7-3.82 1.07 0 2.19.19 2.19.19v2.4h-1.23c-1.21 0-1.59.75-1.59 1.52v1.82H18l-.4 2.88h-2.5v6.99A10 10 0 0022 12z' />
        </svg>
      )
    case 'twitter':
    case 'x':
      return (
        <svg
          className='w-5 h-5 text-slate-200'
          viewBox='0 0 24 24'
          fill='currentColor'
        >
          <path d='M12 2.04c-5.5 0-9.96 4.46-9.96 9.96 0 4.41 2.86 8.14 6.84 9.45.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.17-1.11-1.48-1.11-1.48-.91-.62.07-.61.07-.61 1.01.07 1.55 1.04 1.55 1.04.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10 10 0 0012 2.04z' />
        </svg>
      )
    case 'instagram':
      return (
        <svg
          className='w-5 h-5 text-slate-200'
          viewBox='0 0 24 24'
          fill='currentColor'
        >
          <path d='M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10zm6-1.25a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0zM12 9.5A2.5 2.5 0 119.5 12 2.5 2.5 0 0112 9.5z' />
        </svg>
      )
    case 'linkedin':
    default:
      return (
        <svg
          className='w-5 h-5 text-slate-200'
          viewBox='0 0 24 24'
          fill='currentColor'
        >
          <path d='M20.45 20.45h-3.56v-4.13c0-.99-.02-2.27-1.38-2.27-1.38 0-1.59 1.08-1.59 2.2v4.2H9.35V9h3.42v1.56h.05c.48-.9 1.66-1.85 3.42-1.85 3.66 0 4.34 2.41 4.34 5.54v6.76zM5.34 7.43a2.07 2.07 0 110-4.14 2.07 2.07 0 010 4.14zM6.99 20.45H3.7V9h3.29v11.45z' />
        </svg>
      )
  }
}

/* --------------------------------
 * Footer — uses your schema directly
 * -------------------------------- */
const Footer: React.FC<FooterGCProps> = (props) => {
  const finalProps =
    props?.renderAction === 'preview'
      ? footerDefault
      : (props as FooterGCProps) || footerDefault

  const urlFor = (platform: string) =>
    (finalProps?.socialLinks && finalProps?.socialLinks[platform]) ||
    (finalProps.socialLinks &&
      finalProps.socialLinks[platform.toLowerCase()]) ||
    '#'

  return (
    <footer
      className='relative bg-[#07112a] text-slate-200 pt-16 pb-8'
      style={finalProps.style}
    >
      <div className='absolute -left-36 bottom-0 w-64 h-64 rounded-full bg-gradient-to-tr from-[#22305a] to-[#4b6bd6] opacity-30 pointer-events-none' />

      <div className='container mx-auto px-6 lg:px-12'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
          {/* Contact */}
          <div>
            <h4 className='text-white font-semibold mb-4'>Contact Info</h4>
            <address className='not-italic mt-4 text-slate-400 space-y-2'>
              {finalProps.contact?.email?.value && (
                <Link
                  href={`mailto:${finalProps.contact.email.value}`}
                  className='block hover:text-white transition-colors'
                  style={finalProps.contact.email.style}
                >
                  {finalProps.contact.email.value}
                </Link>
              )}
              {finalProps.contact?.address?.value && (
                <div style={finalProps.contact.address.style}>
                  {finalProps.contact.address.value}
                </div>
              )}
              {finalProps.contact?.phone?.value && (
                <Link
                  href={`tel:${finalProps.contact.phone.value}`}
                  className='block hover:text-white transition-colors'
                  style={finalProps.contact.phone.style}
                >
                  {finalProps.contact.phone.value}
                </Link>
              )}
            </address>
          </div>

          {/* Simple links column(s) */}
          <div>
            <h5 className='text-white font-semibold mb-4'>Quick Links</h5>
            <ul className='text-slate-400 space-y-3'>
              {finalProps.links &&
                finalProps.links.map((l, i) => (
                  <li key={`${l.href}-${i}`}>
                    <Link
                      className='hover:text-white transition-colors'
                      href={`/${l.href?.replace(/^\/+/, '') || ''}`}
                      style={l.style}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className='mt-10 border-t border-slate-700/40 pt-8'>
          <div className='flex flex-col md:flex-row items-center justify-between gap-6'>
            <div className='order-2 md:order-1 w-full md:w-auto text-center md:text-left'>
              <p className='text-slate-400' style={finalProps.copyright?.style}>
                {finalProps.copyright?.value}
              </p>
            </div>

            {finalProps.socials?.items?.length ? (
              <div className='order-1 md:order-2 w-full md:w-auto flex justify-center md:justify-center gap-4'>
                {finalProps.socials.items.map((platform, i) => (
                  <Link
                    key={`${platform}-${i}`}
                    href={urlFor(platform)}
                    className='inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors'
                    aria-label={platform}
                    style={finalProps.socials && finalProps.socials.style}
                  >
                    <SocialIcon platform={platform} />
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
