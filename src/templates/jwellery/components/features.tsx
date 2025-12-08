/* eslint-disable prettier/prettier */
'use client'

import React from 'react'
import Image from 'next/image'
import { ValueProp } from '@/utils/type'

/* --------------------------------
 * Types — YOUR strategy
 * -------------------------------- */

type Card = {
  icon: ValueProp
  heading: ValueProp
  subText: ValueProp
}

export interface Features {
  renderAction?: 'preview' | 'live' | string
  eyebrow: ValueProp // small label, e.g., "ABOUT ME"
  cards?: Card[]
}

/* --------------------------------
 * Default preview data
 * -------------------------------- */
const defaultProps: Required<Omit<Features, 'renderAction'>> & {
  eyebrow?: ValueProp
} = {
  eyebrow: { value: 'QUALITY ASSURED', style: {} },
  cards: [
    {
      icon: {
        value: '',
        alt: '',
        style: {},
      },
      heading: {
        value: 'Quality Assured',
        style: {},
      },
      subText: {
        value:
          'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin id lorem integer adipiscing dolor adipiscing nibh',
        style: {},
      },
    },
    {
      icon: {
        value: '',
        alt: '',
        style: {},
      },
      heading: {
        value: 'Free Shipping',
        style: {},
      },
      subText: {
        value:
          'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin id lorem integer adipiscing dolor adipiscing nibh',
        style: {},
      },
    },
    {
      icon: {
        value: '',
        alt: '',
        style: {},
      },
      heading: {
        value: 'Easy Returns',
        style: {},
      },
      subText: {
        value:
          'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin id lorem integer adipiscing dolor adipiscing nibh',
        style: {},
      },
    },
  ],
}

/* --------------------------------
 * Component — preview/live toggle (your pattern)
 * -------------------------------- */
const Features: React.FC<Features> = (props) => {
  const p =
    props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

  return (
    <>
      {/* New code */}
      <section className='bg-[#e8ddd4] py-16'>
        <div className='max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10 text-center relative'>
          {p.cards?.map((item, index) => (
            <div
              key={index}
              className='relative flex flex-col items-center px-6'
            >
              {/* Divider Lines (only show between cards in desktop) */}
              {index !== 0 && (
                <div className='hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-[320px] w-px bg-[#bdaea0]'></div>
              )}

              {/* Icon */}
              <div className='bg-[#8c722d] text-white w-20 h-20 flex items-center justify-center text-3xl rounded-sm mb-6'>
                {item.icon.value ? (
                  <Image
                    src={item.icon.value}
                    alt={item.icon.alt || ''}
                    width={50}
                    height={50}
                    className='object-contain'
                  />
                ) : (
                  <span className='text-white'>⭐</span> // fallback icon
                )}
              </div>

              {/* Heading */}
              <h3
                className='text-[1.5rem] font-normal text-black uppercase tracking-wide mb-4 font-sans'
                style={item.heading.style}
              >
                {item.heading.value}
              </h3>

              {/* Description */}
              <p
                className='text-[#595c5d] text-[1rem] font-normal leading-[1.6rem] max-w-xs font-sans'
                style={item.subText.style}
              >
                {item.subText.value}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Features
