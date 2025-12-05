/* eslint-disable prettier/prettier */
'use client'

import React from 'react'
import Link from 'next/link'
import { ValueProp } from '@/utils/type'
import Image from 'next/image'

/* --------------------------
   Types — YOUR strategy
   -------------------------- */

type Button = {
  label: ValueProp 
  path: string 
  variant?: 'primary' | 'secondary' | string
  style?: React.CSSProperties
}

export interface HeroBannerProps {
  renderAction?: 'preview' | 'live' | string
  eyebrow?: ValueProp 
  title: ValueProp
  subtitle?: ValueProp 
  description?: ValueProp 
  image?: ValueProp 
  buttons?: Button[]
  alignment?: ValueProp 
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
  eyebrow: { value: 'SHINE WITH PURPOSE', style: {} },
  title: { value: 'CRAFTED FOR <br/> YOUR  EVERY <br/> MOMENT', style: {} },
  subtitle: {
    value: '',
    style: {},
  },
  description: {
    value:
      'Our handcrafted jewelry blends modern design with lasting quality. Whether you\'re dressing up or down, there\'s always a piece made for you.',
    style: {},
  },
  image: {
    value:
      'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-1.png',
    alt: 'John Deo - Graphic Designer',
    style: {},
  },
  buttons: [
    {
      label: { value: 'BROWSE JWELLERY', style: {} },
      path: '#contact',
      variant: 'primary',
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

      <section className='relative bg-white text-slate-900 pt-5 overflow-hidden'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-10'>
          {/* Left: Text */}
          <div>
            {p.eyebrow?.value && (
              <p
                className='text-[#8c722d] font-semibold mb-2 font-sans uppercase'
                style={p.eyebrow.style}
              >
                {p.eyebrow.value}
              </p>
            )}

            <h1
              className='text-5xl md:text-[4rem] font-[400] text-slate-900 mb-4 leading-tight font-sans uppercase'
              style={p.title.style}
              dangerouslySetInnerHTML={{ __html: p.title.value }}
            />

            {p.subtitle?.value && (
              <h2
                className='text-xl md:text-2xl text-slate-400 font-medium'
                style={p.subtitle.style}
              >
                {p.subtitle.value && (
                  <p className='mt-6 text-slate-500 leading-relaxed max-w-md font-sans uppercase'>
                    {p.subtitle.value}
                  </p>
                )}
              </h2>
            )}

            {p.description?.value && (
              <p
                className='mt-6 text-black text-lg md:text-xl leading-relaxed max-w-md mx-auto md:mx-0 font-sans'
                style={p.description.style}
              >
                {p.description.value}
              </p>
            )}

            {p.buttons?.length ? (
              <div className='mt-8 flex flex-wrap gap-4'>
                {p.buttons.map((b, i) => {
                  const base =
                    'font-semibold px-[40px] py-5 rounded-full transition-all duration-300'
                  const variant =
                    (b.variant || 'primary') === 'primary'
                      ? 'bg-[#122223] hover:bg-[#8c722d] hover:shadow-lg text-white'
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
            {p.image?.value && (
              <div className='relative w-[300px] md:w-[450px] aspect-[4/5]'>
                <Image
                  fill
                  src={p.image.value}
                  alt={p.image.alt || ''}
                  className='rounded-lg object-cover'
                  style={p.image.style}
                />
              </div>
            )}
          </div>
        </div>

      </section>
    </>
  )
}

export default HeroBanner