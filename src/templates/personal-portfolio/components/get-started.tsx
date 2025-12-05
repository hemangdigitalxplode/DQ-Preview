'use client'

import React from 'react'
import Link from 'next/link'
import { ValueProp } from '@/utils/type'

/* --------------------------------
 * Types — YOUR strategy
 * -------------------------------- */
export interface GetStartedProps {
  renderAction?: 'preview' | 'live' | string
  heading: ValueProp // main title
  subText?: ValueProp // supporting copy
  cta: ValueProp // cta.value = label, cta.path = href
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<
  Omit<GetStartedProps, 'renderAction' | 'subText'>
> & {
  subText?: ValueProp
} = {
  heading: {
    value: 'Looking for a collaboration?\nGet Started Today!',
    style: {},
  },
  subText: {
    value: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    style: {},
  },
  cta: {
    value: 'Get Started Now',
    path: '#',
    style: {},
  },
}

/* --------------------------------
 * Component — preview/live toggle (your pattern)
 * -------------------------------- */
const GetStarted: React.FC<GetStartedProps> = (props) => {
  const p =
    props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

  return (
    <>
      <section className='bg-[#0a0f14] py-16'>
        <div className='max-w-7xl mx-auto px-6 lg:px-12'>
          <div className='flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-[#0f172a] to-[#1e293b] rounded-lg p-10 md:p-14 shadow-lg'>
            <div className='text-center md:text-left'>
              <h2
                className='text-3xl md:text-4xl font-extrabold text-white leading-tight whitespace-pre-line'
                style={p.heading.style}
              >
                {p.heading.value}
              </h2>
              {p.subText?.value && (
                <p
                  className='mt-3 text-slate-400 text-base'
                  style={p.subText.style}
                >
                  {p.subText.value}
                </p>
              )}
            </div>

            <div className='mt-6 md:mt-0'>
              <Link
                href={p.cta.path || '#'}
                className='inline-block bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-md transition-colors duration-300 shadow-md'
                style={p.cta.style}
              >
                {p.cta.value}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default GetStarted
