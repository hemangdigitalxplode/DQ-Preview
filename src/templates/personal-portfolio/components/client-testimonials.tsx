'use client'

import React from 'react'
import Image from 'next/image'
import { ValueProp } from '@/utils/type'

/* --------------------------------
 * Types — YOUR strategy
 * -------------------------------- */
type Company = {
  name: ValueProp // e.g., "Lineicons"
  image?: ValueProp // image.value = src, image.alt = alt
}

type Author = {
  name: ValueProp // e.g., "Musharof Chy"
  role?: ValueProp // e.g., "Founder @ Lineicons"
  avatar?: ValueProp // avatar.value = src, avatar.alt = alt
}

type TestimonialItem = {
  company?: Company // optional brand row at top-left
  message: ValueProp // testimonial copy
  author: Author // person info at bottom-left
}

export interface TestimonialProps {
  renderAction?: 'preview' | 'live' | string
  eyebrow: ValueProp // small label above heading
  heading: ValueProp // main title
  subText?: ValueProp // description paragraph
  items: TestimonialItem[] // testimonial cards
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<Omit<TestimonialProps, 'renderAction'>> = {
  eyebrow: { value: 'Awesome Testimonials', style: {} },
  heading: { value: 'Hear From My Clients', style: {} },
  subText: {
    value:
      'There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form.',
    style: {},
  },
  items: [
    {
      company: {
        name: { value: 'Lineicons', style: {} },
        image: {
          value: 'https://cdn.lineicons.com/3.0/lineicons.svg',
          alt: 'Lineicons',
          style: {},
        },
      },
      message: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam laoreet tempus augue, ac venenatis lectus tempus ut. Sed sodales erat a libero.',
        style: {},
      },
      author: {
        name: { value: 'Musharof Chy', style: {} },
        role: { value: 'Founder @ Lineicons', style: {} },
        avatar: {
          value: 'https://randomuser.me/api/portraits/men/76.jpg',
          alt: 'Musharof',
          style: {},
        },
      },
    },
    {
      company: {
        name: { value: 'TailGrids', style: {} },
        image: {
          value: 'https://cdn-icons-png.flaticon.com/512/5968/5968830.png',
          alt: 'TailGrids',
          style: {},
        },
      },
      message: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam laoreet tempus augue, ac venenatis lectus tempus ut. Sed sodales erat a libero.',
        style: {},
      },
      author: {
        name: { value: 'Devid Sailio', style: {} },
        role: { value: 'Founder @ TailGrids', style: {} },
        avatar: {
          value: 'https://randomuser.me/api/portraits/men/85.jpg',
          alt: 'Devid Sailio',
          style: {},
        },
      },
    },
    {
      company: {
        name: { value: 'Ayro UI', style: {} },
        image: {
          value: 'https://cdn-icons-png.flaticon.com/512/5968/5968744.png',
          alt: 'Ayro UI',
          style: {},
        },
      },
      message: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam laoreet tempus augue, ac venenatis lectus tempus ut. Sed sodales erat a libero.',
        style: {},
      },
      author: {
        name: { value: 'Jenifer Lofeez', style: {} },
        role: { value: 'Founder @ Ayro UI', style: {} },
        avatar: {
          value: 'https://randomuser.me/api/portraits/women/79.jpg',
          alt: 'Jenifer Lofeez',
          style: {},
        },
      },
    },
    {
      company: {
        name: { value: 'UIdeck', style: {} },
        image: {
          value: 'https://cdn-icons-png.flaticon.com/512/5968/5968342.png',
          alt: 'UIdeck',
          style: {},
        },
      },
      message: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam laoreet tempus augue, ac venenatis lectus tempus ut. Sed sodales erat a libero.',
        style: {},
      },
      author: {
        name: { value: 'John Deo', style: {} },
        role: { value: 'Founder @ UIdeck', style: {} },
        avatar: {
          value: 'https://randomuser.me/api/portraits/men/60.jpg',
          alt: 'John Deo',
          style: {},
        },
      },
    },
  ],
}

/* --------------------------------
 * Component — preview/live toggle (your pattern)
 * -------------------------------- */
const ClientTestimonials: React.FC<TestimonialProps> = (props) => {
  const finalProps =
    props?.renderAction === 'preview'
      ? defaultProps
      : (props ?? ({} as TestimonialProps))

  return (
    <>
      <section className='py-20 bg-white text-slate-900'>
        <div className='max-w-7xl mx-auto px-6 lg:px-12 text-center'>
          <p
            className='text-indigo-500 font-semibold mb-2'
            style={finalProps.eyebrow.style}
          >
            {finalProps.eyebrow.value}
          </p>

          <h2
            className='text-4xl md:text-5xl font-extrabold'
            style={finalProps.heading.style}
          >
            {finalProps.heading.value}
          </h2>

          {finalProps.subText?.value && (
            <p
              className='mt-4 text-slate-500 max-w-2xl mx-auto'
              style={finalProps.subText.style}
            >
              {finalProps.subText.value}
            </p>
          )}

          {/* Testimonials Grid */}
          <div className='mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-left'>
            {finalProps.items.map((t, i) => (
              <div
                key={i}
                className='bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 p-8'
              >
                {/* Company row */}
                {(t.company?.name?.value || t.company?.image?.value) && (
                  <div className='flex items-center gap-2 mb-4'>
                    {t.company?.image?.value && (
                      <Image
                        src={t.company.image.value}
                        alt={t.company.image.alt || ''}
                        width={24}
                        height={24}
                        className='w-6 h-6'
                        style={t.company.image.style}
                      />
                    )}
                    {t.company?.name?.value && (
                      <h4
                        className='text-lg font-semibold'
                        style={t.company.name.style}
                      >
                        {t.company.name.value}
                      </h4>
                    )}
                  </div>
                )}

                {/* Message */}
                <p
                  className='text-slate-500 leading-relaxed mb-6'
                  style={t.message.style}
                >
                  {t.message.value}
                </p>

                {/* Author */}
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    {t.author?.avatar?.value && (
                      <Image
                        src={t.author.avatar.value}
                        alt={t.author.avatar.alt || ''}
                        width={40}
                        height={40}
                        className='w-10 h-10 rounded-full object-cover'
                        style={t.author.avatar.style}
                      />
                    )}
                    <div>
                      <p
                        className='text-sm font-semibold'
                        style={t.author.name.style}
                      >
                        {t.author.name.value}
                      </p>
                      {t.author.role?.value && (
                        <p
                          className='text-xs text-slate-400'
                          style={t.author.role.style}
                        >
                          {t.author.role.value}
                        </p>
                      )}
                    </div>
                  </div>
                  {/* Optional: right-side adornment could go here */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default ClientTestimonials
