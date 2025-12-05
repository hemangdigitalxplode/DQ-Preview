'use client'

import React from 'react'

/* --------------------------------
 * Types — YOUR strategy
 * -------------------------------- */

type StyleObject = Record<string, string | number | undefined>

export interface ValueProp<T = string> {
  value: T
  style?: StyleObject
}

type ServiceItem = {
  title: ValueProp
  description: ValueProp
}

export interface ServicesProps {
  renderAction?: 'preview' | 'live' | string
  eyebrow: ValueProp // e.g., "What I Offer?"
  heading: ValueProp // e.g., "My Services"
  subText?: ValueProp // supporting copy under heading
  items: ServiceItem[] // service cards
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<
  Omit<ServicesProps, 'renderAction' | 'subText'>
> & {
  subText?: ValueProp
} = {
  eyebrow: { value: 'What I Offer?', style: {} },
  heading: { value: 'My Services', style: {} },
  subText: {
    value:
      'There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form.',
    style: {},
  },
  items: [
    {
      title: { value: 'User Research', style: {} },
      description: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque ligula vel in.',
        style: {},
      },
    },
    {
      title: { value: 'Visual Design', style: {} },
      description: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque ligula vel in.',
        style: {},
      },
    },
    {
      title: { value: 'User Testing', style: {} },
      description: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque ligula vel in.',
        style: {},
      },
    },
    {
      title: { value: 'Prototype', style: {} },
      description: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque ligula vel in.',
        style: {},
      },
    },
  ],
}

/* --------------------------------
 * Small helpers
 * -------------------------------- */

const Icon = ({ i }: { i: number }) => {
  switch (i % 4) {
    case 0:
      return (
        <>
          <path d='M15 14a3 3 0 11-6 0 3 3 0 016 0z' />
          <path d='M2 12c0 4.418 3.582 8 8 8s8-3.582 8-8S12 4 12 4 2 7.582 2 12z' />
        </>
      )
    case 1:
      return (
        <>
          <rect x='3' y='3' width='18' height='18' rx='2' />
          <path d='M8 12h8M12 8v8' />
        </>
      )
    case 2:
      return (
        <>
          <path d='M17 20h5V7a2 2 0 00-2-2h-3' />
          <path d='M2 20h5V4H2z' />
        </>
      )
    default:
      return <path d='M4 7h16M4 12h16M4 17h16' />
  }
}

/* --------------------------------
 * Component — preview/live toggle (your pattern)
 * -------------------------------- */

const Services: React.FC<ServicesProps> = (props) => {
  const p =
    props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

  return (
    <>
      <section className='py-20'>
        <div className='max-w-7xl mx-auto px-6 lg:px-12 text-center'>
          <p className='text-indigo-400 font-medium' style={p.eyebrow.style}>
            {p.eyebrow.value}
          </p>

          <h2
            className='mt-3 text-4xl md:text-5xl font-extrabold'
            style={p.heading.style}
          >
            {p.heading.value}
          </h2>

          {p.subText?.value && (
            <p
              className='mt-4 text-slate-400 max-w-2xl mx-auto'
              style={p.subText.style}
            >
              {p.subText.value}
            </p>
          )}

          <div className='mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch'>
            {p.items.map((svc, i) => (
              <div
                key={i}
                className='group rounded-2xl overflow-hidden transition-all duration-300 transform hover:-translate-y-1 shadow-lg border border-white/5 hover:bg-indigo-600'
              >
                <div className='p-6 md:p-8'>
                  <div className='mx-auto w-16 h-16 rounded-full flex items-center justify-center bg-indigo-100 group-hover:bg-white/20 transition-colors duration-300'>
                    <svg
                      className='w-6 h-6 text-indigo-400 group-hover:text-white transition-colors duration-300'
                      viewBox='0 0 24 24'
                      fill='currentColor'
                    >
                      <Icon i={i} />
                    </svg>
                  </div>

                  <h3
                    className='mt-6 text-lg font-semibold group-hover:text-white transition-colors duration-300'
                    style={svc.title.style}
                  >
                    {svc.title.value}
                  </h3>

                  <p
                    className='mt-4 text-sm text-slate-400 group-hover:text-white'
                    style={svc.description.style}
                  >
                    {svc.description.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Services
