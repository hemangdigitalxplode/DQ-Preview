'use client'

import React from 'react'
import Image from 'next/image'
import { ValueProp } from '@/utils/type'

/* --------------------------------
 * Types — YOUR strategy
 * -------------------------------- */

type Point = {
  title: ValueProp
  text: ValueProp
}

export interface MissionVisionProps {
  renderAction?: 'preview' | 'live' | string
  eyebrow: ValueProp // e.g., "Our Mission & Vision"
  heading: ValueProp // e.g., "Empowering Innovation and Building Trust"
  subText?: ValueProp // paragraph under heading
  image?: ValueProp // image.value = src, image.alt
  points: Point[] // 3 bullets
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<
  Omit<MissionVisionProps, 'renderAction' | 'subText' | 'image'>
> & {
  subText?: ValueProp
  image?: ValueProp
} = {
  eyebrow: { value: 'Our Mission & Vision', style: {} },
  heading: { value: 'Empowering Innovation and Building Trust', style: {} },
  subText: {
    value:
      'Our mission is to empower businesses through innovative digital solutions that drive growth, enhance user experience, and foster meaningful connections. Our vision is to be a global leader in digital transformation, setting benchmarks for excellence and creativity.',
    style: {},
  },
  image: {
    value:
      'https://img.freepik.com/free-photo/aerial-view-man-using-computer-laptop-wooden-table_53876-24824.jpg',
    alt: 'Our Mission',
    style: {},
  },
  points: [
    {
      title: { value: 'Driven by Passion', style: {} },
      text: {
        value:
          'Our team’s enthusiasm fuels innovation and excellence in every project.',
        style: {},
      },
    },
    {
      title: { value: 'Global Perspective', style: {} },
      text: {
        value:
          'We bring worldwide experience and insights to create impactful results for our clients.',
        style: {},
      },
    },
    {
      title: { value: 'Building Lasting Partnerships', style: {} },
      text: {
        value:
          'We value trust and collaboration, ensuring long-term success for our partners and clients.',
        style: {},
      },
    },
  ],
}

/* --------------------------------
 * Component — preview/live toggle (your pattern)
 * -------------------------------- */
const MissionVision: React.FC<MissionVisionProps> = (props) => {
  const p =
    props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

  return (
    <>
      <section className='py-20 bg-[#0a0f14] text-white'>
        <div className='container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center'>
          {/* Image */}
          <div className='relative'>
            <div className='rounded-3xl overflow-hidden shadow-xl ring-1 ring-white/10 md:h-[550px] h-[400px]'>
              {p.image?.value ? (
                <Image
                  src={p.image.value}
                  alt={p.image.alt || ''}
                  fill
                  className='object-cover'
                  style={p.image.style}
                />
              ) : (
                <div className='w-full h-full bg-white/5' />
              )}
            </div>
          </div>

          {/* Copy */}
          <div>
            <p
              className='text-sm font-medium text-indigo-400 mb-2'
              style={p.eyebrow.style}
            >
              {p.eyebrow.value}
            </p>

            <h2
              className='text-4xl md:text-5xl font-extrabold leading-snug'
              style={p.heading.style}
            >
              {p.heading.value}
            </h2>

            {p.subText?.value && (
              <p
                className='mt-4 text-slate-400 max-w-xl'
                style={p.subText.style}
              >
                {p.subText.value}
              </p>
            )}

            <div className='mt-10 space-y-5'>
              {p.points.map((pt, i) => (
                <div key={i} className='flex items-start gap-4'>
                  <div className='w-12 h-12 shrink-0 flex items-center justify-center rounded-full bg-indigo-600/10 border border-indigo-500/40 text-indigo-400'>
                    <svg
                      className='w-6 h-6'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      viewBox='0 0 24 24'
                      aria-hidden='true'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='M5 13l4 4L19 7'
                      />
                    </svg>
                  </div>
                  <div>
                    <h4
                      className='text-lg font-semibold'
                      style={pt.title.style}
                    >
                      {pt.title.value}
                    </h4>
                    <p className='text-slate-400 text-sm' style={pt.text.style}>
                      {pt.text.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default MissionVision
