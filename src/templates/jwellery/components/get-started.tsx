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
  paraText?: ValueProp
  cta: ValueProp // cta.value = label, cta.path = href
  cta2: ValueProp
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
    value: 'WEAR BEAUTY WITH MEANING EVERYDAY',
    style: {},
  },
  subText: {
    value: 'Elevate Your Style',
    style: {},
  },
  paraText: {
    value: 'Mattis eget eget nec neque lorem diam. Erat arcu ut platea vitae nunc in. Et non facilisis feugiat accumsan nibh cursus varius ut.',
    style: {},
  },
  cta: {
    value: 'Shop Now',
    path: '#',
    style: {},
  },
  cta2: {
    value: 'Join Newsletter',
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
      <section className='w-full bg-black'>
        <div className="relative mx-auto max-w-7xl h-full py-30">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-12.jpg')" }}
          ></div>

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Content */}
          <div className="relative md:max-w-7xl z-5 m-auto flex flex-col items-center justify-center h-full text-center md:px-6">
        

              {p.subText?.value && (
                <p
                  className='text-yellow-500 tracking-widest  font-sans text-sm mb-3 uppercase'
                  style={p.subText.style}
                >
                  {p.subText.value}
                </p>
              )}
        

            <h1 className="text-white text-4xl md:text-5xl font-sans font-[400] md:px-40 leading-tight">
              {p.heading.value}
            </h1>

      
              {p.paraText?.value && (
                <p
                  className='text-slate-200 font-[400] max-w-2xl mt-6 text-lg font-sans font-sans'
                  style={p.paraText.style}
                >
                  {p.paraText.value}
                </p>
              )}       
            {/* Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href={p.cta.path || '#'}
                className='inline-block py-5 font-sans uppercase rounded-[40] px-20 bg-[#8c722d] hover:bg-[#122223] text-white font-semibold  transition-colors duration-300 shadow-md'
                style={p.cta.style}
              >
                {p.cta.value}
              </Link>

              <Link
                href={p.cta2.path || '#'}
                className='inline-block py-5 font-sans uppercase rounded-[40] px-20 bg-[#122223] hover:bg-[#8c722d] text-white font-semibold transition-colors duration-300 shadow-md'
                style={p.cta2.style}
              >
                {p.cta2.value}
              </Link>
            </div>
          </div>
        </div>

      </section>




    </>
  )
}

export default GetStarted
