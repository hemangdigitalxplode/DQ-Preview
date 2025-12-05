'use client'

import React from 'react'
import Link from 'next/link'
import { ValueProp } from '@/utils/type'
import Image from 'next/image'

/* --------------------------
   Types — YOUR strategy
   -------------------------- */

type Button = {
  label: ValueProp // label.value is text
  path: string // href
  variant?: 'primary' | 'secondary' | string
  style?: React.CSSProperties
}

export interface HeroBannerProps {
  renderAction?: 'preview' | 'live' | string
  eyebrow?: ValueProp // small line above title (e.g., "Hey There 👋 I am")
  title: ValueProp // main headline (supports \n with whitespace-pre-line)
  subtitle?: ValueProp // secondary line (e.g., role)
  description?: ValueProp // paragraph under subtitle
  image?: ValueProp // image.value = src, image.alt = alt
  buttons?: Button[] // CTA buttons
  alignment?: ValueProp // content alignment
}

/* --------------------------
   Default preview data
   -------------------------- */
const defaultProps: Required<
  Omit<
    HeroBannerProps,
    | 'renderAction'
    | 'subtitle'
    | 'description'
    | 'image'
    | 'buttons'
    | 'alignment'
    | 'eyebrow'
  >
> & {
  subtitle?: ValueProp
  description?: ValueProp
  image?: ValueProp
  buttons?: Button[]
  alignment?: ValueProp
  eyebrow?: ValueProp
} = {
  eyebrow: { value: 'Hey There 👋 I am', style: {} },
  title: { value: 'John Deo', style: {} },
  subtitle: {
    value: 'Professional Graphic Designer',
    style: {},
  },
  description: {
    value:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean interdum consequat convallis.',
    style: {},
  },
  image: {
    value:
      'https://img.freepik.com/free-photo/portrait-smiling-young-man-glasses_23-2148301748.jpg',
    alt: 'John Deo - Graphic Designer',
    style: {},
  },
  buttons: [
    {
      label: { value: 'Contact Me', style: {} },
      path: '#contact',
      variant: 'primary',
    },
    {
      label: { value: 'Learn More', style: {} },
      path: '#about',
      variant: 'secondary',
    },
  ],
  alignment: { value: 'left', style: {} },
}

/* --------------------------
   Component — preview/live toggle
   -------------------------- */
const HeroBanner: React.FC<HeroBannerProps> = (props) => {
  const p =
    props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

  return (
    <>
      <section className='relative bg-white text-slate-900 py-24 overflow-hidden'>
        <div className='max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 items-center gap-12'>
          {/* Left: Text */}
          <div>
            {p.eyebrow?.value && (
              <p
                className='text-indigo-600 font-semibold mb-2'
                style={p.eyebrow.style}
              >
                {p.eyebrow.value}
              </p>
            )}

            <h1
              className='text-5xl md:text-6xl font-extrabold text-slate-900 mb-4'
              style={p.title.style}
            >
              {p.title.value}
            </h1>

            {p.subtitle?.value && (
              <h2
                className='text-xl md:text-2xl text-slate-400 font-medium'
                style={p.subtitle.style}
              >
                {p.subtitle.value && (
                  <p className='mt-6 text-slate-500 leading-relaxed max-w-md'>
                    {p.subtitle.value}
                  </p>
                )}
              </h2>
            )}

            {p.description?.value && (
              <p
                className='mt-6 text-slate-500 leading-relaxed max-w-md mx-auto md:mx-0'
                style={p.description.style}
              >
                {p.description.value}
              </p>
            )}

            {p.buttons?.length ? (
              <div className='mt-8 flex flex-wrap gap-4'>
                {p.buttons.map((b, i) => {
                  const base =
                    'font-semibold px-6 py-3 rounded-full transition-all duration-300'
                  const variant =
                    (b.variant || 'primary') === 'primary'
                      ? 'bg-indigo-600 hover:bg-indigo-500 hover:shadow-lg text-white'
                      : 'bg-slate-900 hover:bg-slate-800 hover:shadow-lg text-white'
                  return (
                    <Link
                      key={i}
                      href={b.path || '#'}
                      className={`${base} ${variant}`}
                      style={b.style || b.label.style}
                    >
                      {b.label.value}
                    </Link>
                  )
                })}
              </div>
            ) : null}
          </div>

          {/* Right: Image */}
          <div className='relative flex justify-center md:justify-end'>
            <div className='absolute -top-10 right-0 w-[420px] h-[420px] bg-indigo-500 rounded-full blur-3xl opacity-20' />
            {p.image?.value && (
              <div className='relative z-10'>
                <Image
                  fill
                  src={p.image.value}
                  alt={p.image.alt || ''}
                  className='rounded-lg object-cover max-w-full h-auto'
                  style={p.image.style}
                />
              </div>
            )}
          </div>
        </div>

        {/* Decorative blob */}
        <div className='absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-slate-100 to-slate-50 rounded-full blur-2xl' />
      </section>
    </>
  )
}

export default HeroBanner
