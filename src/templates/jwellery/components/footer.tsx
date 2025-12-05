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

type collections = {
    label: string;
    href: string;
    style: {};
}[]

type customerCare = {
    label: string;
    href: string;
    style: {};
}[]

interface FooterGCProps {
  renderAction?: 'preview' | 'live' | string; // optional
  style?: StyleObject;
  links?: FooterLink[];
  collections?: collections;
  customerCare?: customerCare;
  contact?: FooterContact;
  paragraphContent?: ValueProp<string>;
  socials?: Socials;
  copyright?: ValueProp<string>;
  socialLinks?: Record<string, string>; // platform -> url
  designBy?: ValueProp<string>;
  termsOfUse?: FooterLink;
  privacyPolicy?: FooterLink;
  cookiePolicy?: FooterLink;
}

/* --------------------------------
 * Defaults (preview data)
 * -------------------------------- */

const footerDefault: Required<Omit<FooterGCProps, 'renderAction'>> = {
  style: {},
  links: [
    { label: 'About Us', href: 'about', style: {} },
    { label: 'Our Story', href: 'our-story', style: {} },
    { label: 'Sustainability', href: 'sustainability', style: {} },
    { label: 'Careers', href: 'careers', style: {} },
    { label: 'Press', href: 'press', style: {} },
  ],
  collections: [
    { label: 'New Arrivals', href: 'new-arrivals', style: {} },
    { label: 'Best Sellers', href: 'best-sellers', style: {} },
    { label: 'Necklaces', href: 'necklaces', style: {} },
    { label: 'Earrings', href: 'earrings', style: {} },
    { label: 'Rings', href: 'rings', style: {} },
  ],
  customerCare: [
    { label: 'Contact Us', href: 'contact-us', style: {} },
    { label: 'Shipping Info', href: 'shipping-info', style: {} },
    { label: 'Returns & Exchanges', href: 'returns-exchanges', style: {} },
    { label: 'FAQs', href: 'faqs', style: {} },
    { label: 'Track Order', href: 'track-order', style: {} },
  ],
  contact: {
    email: { value: 'hello@example.com', style: {} },
    phone: { value: '+91 98765 43210', style: {} },
    address: { value: 'Koramangala, Bengaluru, India', style: {} },
  },
  
  socials: { items: ['facebook', 'instagram', 'twitter', 'linkedin'], style: {} },
  copyright: { value: '© 2025 Your Brand. All rights reserved.', style: {} },
  socialLinks: {
    facebook: '#',
    instagram: '#',
    twitter: '#',
    linkedin: '#',
  },
  paragraphContent: {
    value: 'Volutpat ac vitae lectus eget sollicitudin massa. Habitant sagittis orci eu maecenas sit at at tempor sed. Massa congue odio risus nunc mi fermentum in.',
    style: {},
  },
  designBy: { value: 'Design by Tokotema', style: {} }, 
  termsOfUse: { label: 'Term of Use', href: '/terms-of-use', style: {} }, 
  privacyPolicy: { label: 'Privacy Policy', href: '/privacy-policy', style: {} }, 
  cookiePolicy: { label: 'Cookie Policy', href: '/cookie-policy', style: {} }, 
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
  className='relative bg-[#122223] text-slate-200 pt-16 pb-8'
  style={finalProps.style}
>
  <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
    <div className='grid grid-cols-1 md:grid-cols-5 lg:grid-cols-5 gap-8'>
      {/* Contact - Make this section larger on desktop */}
      <div className='lg:col-span-2 pe-19'>
        <h4 className='text-white font-normal mb-4 text-4xl'>ADORNIX</h4>
        <p className='text-[#595c5d] text-base'>
          {finalProps.paragraphContent?.value}
        </p>
        <div className='flex gap-3 mt-6'>
          <Link
            href={urlFor('facebook')}
            className='w-10 h-10 flex justify-center items-center bg-[#8c722d] rounded-full hover:bg-white/20'
          >
            <SocialIcon platform='facebook' />
          </Link>
          <Link
            href={urlFor('twitter')}
            className='w-10 h-10 flex justify-center items-center bg-[#8c722d] rounded-full hover:bg-white/20'
          >
            <SocialIcon platform='twitter' />
          </Link>
          <Link
            href={urlFor('linkedin')}
            className='w-10 h-10 flex justify-center items-center bg-[#8c722d] rounded-full hover:bg-white/20'
          >
            <SocialIcon platform='linkedin' />
          </Link>
          <Link
            href={urlFor('instagram')}
            className='w-10 h-10 flex justify-center items-center bg-[#8c722d] rounded-full hover:bg-white/20'
          >
            <SocialIcon platform='instagram' />
          </Link>
        </div>
      </div>

      {/* Company */}
      <div className='lg:col-span-1'>
        <h5 className='text-white font-normal mb-4 text-2xl'>COMPANY</h5>
        <ul className='text-[#595c5d] space-y-3 text-base'>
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

      {/* Collections */}
      <div className='lg:col-span-1'>
        <h5 className='text-white font-normal mb-4 text-2xl'>COLLECTIONS</h5>
        <ul className='text-[#595c5d] space-y-3 text-base'>
          {finalProps.collections &&
            finalProps.collections.map((l, i) => (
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

      {/* Customer Care */}
      <div className='lg:col-span-1'>
        <h5 className='text-white font-normal mb-4 text-2xl'>CUSTOMER CARE</h5>
        <ul className='text-[#595c5d] space-y-3 text-base'>
          {finalProps.customerCare &&
            finalProps.customerCare.map((l, i) => (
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

<div className='mt-10 border-t border-slate-700/40 pt-6'>
  <div className='flex flex-col md:flex-row items-center justify-between gap-6'>
    {/* Copyright & Design */}
    <div className='flex flex-col md:flex-row items-center gap-4'>
      <p className='text-[#595c5d] text-base'>
        {finalProps.copyright?.value || 'Copyright © 2025 Adornix'}
      </p>
      <span className='text-[#595c5d] text-base'>
        {finalProps.designBy?.value || 'Design by Tokotema'}
      </span>
    </div>

    {/* Footer Policy Links */}
    <div className='flex flex-wrap gap-4'>
      <ul className='flex space-x-4'>
        <li>
          <Link className='text-[#595c5d] hover:text-white transition-colors' href={finalProps.termsOfUse?.href || '#'}>
            {finalProps.termsOfUse?.label || 'Term of Use'}
          </Link>
        </li>
        <li>
          <Link className='text-[#595c5d] hover:text-white transition-colors' href={finalProps.privacyPolicy?.href || '#'}>
            {finalProps.privacyPolicy?.label || 'Privacy Policy'}
          </Link>
        </li>
        <li>
          <Link className='text-[#595c5d] hover:text-white transition-colors' href={finalProps.cookiePolicy?.href || '#'}>
            {finalProps.cookiePolicy?.label || 'Cookie Policy'}
          </Link>
        </li>
      </ul>
    </div>
  </div>
</div>


  </div>
</footer>

  )
}

export default Footer
