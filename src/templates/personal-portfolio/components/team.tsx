'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ValueProp } from '@/utils/type'

/* --------------------------------
 * Types — YOUR strategy
 * -------------------------------- */

type Social = {
  platform: 'facebook' | 'twitter' | 'linkedin' | string
  href: ValueProp // href.value holds URL
  style?: React.CSSProperties
}

type Member = {
  image: ValueProp // image.value = src, image.alt
  name: ValueProp // member name
  role: ValueProp // member role
  socials?: Social[] // optional social links
}

export interface TeamProps {
  renderAction?: 'preview' | 'live' | string
  heading: ValueProp // e.g., "Our Team"
  subText?: ValueProp // optional paragraph under heading
  members: Member[] // cards
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<Omit<TeamProps, 'renderAction' | 'subText'>> & {
  subText?: ValueProp
} = {
  heading: { value: 'Our Team', style: {} },
  subText: {
    value:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor eros. Donec vitae tortor lacus. Phasellus aliquam ante in maximus.',
    style: {},
  },
  members: [
    {
      image: {
        value:
          'https://img.freepik.com/free-photo/front-view-smiley-woman-radio-studio-with-microphone_23-2148808787.jpg',
        alt: 'Olivia Andrium',
        style: {},
      },
      name: { value: 'Olivia Andrium', style: {} },
      role: { value: 'Project Manager', style: {} },
      socials: [
        { platform: 'facebook', href: { value: '#', style: {} } },
        { platform: 'twitter', href: { value: '#', style: {} } },
        { platform: 'linkedin', href: { value: '#', style: {} } },
      ],
    },
    {
      image: {
        value:
          'https://img.freepik.com/free-photo/young-person-intership_23-2149315588.jpg',
        alt: 'Jemse Kemorun',
        style: {},
      },
      name: { value: 'Jemse Kemorun', style: {} },
      role: { value: 'Project Designer', style: {} },
      socials: [
        { platform: 'facebook', href: { value: '#', style: {} } },
        { platform: 'twitter', href: { value: '#', style: {} } },
        { platform: 'linkedin', href: { value: '#', style: {} } },
      ],
    },
    {
      image: {
        value:
          'https://img.freepik.com/free-photo/front-view-smiley-woman-radio-studio-with-microphone_23-2148808787.jpg',
        alt: 'Avi Pestarica',
        style: {},
      },
      name: { value: 'Avi Pestarica', style: {} },
      role: { value: 'Web Designer', style: {} },
      socials: [
        { platform: 'facebook', href: { value: '#', style: {} } },
        { platform: 'twitter', href: { value: '#', style: {} } },
        { platform: 'linkedin', href: { value: '#', style: {} } },
      ],
    },
  ],
}

/* --------------------------------
 * Helpers (icons)
 * -------------------------------- */
const SocialIcon = ({ platform }: { platform: string }) => {
  switch (platform.toLowerCase()) {
    case 'facebook':
      return (
        <svg className='w-4 h-4' viewBox='0 0 24 24' fill='currentColor'>
          <path d='M22 12a10 10 0 10-11.5 9.87v-6.99H8v-2.88h2.5V9.41c0-2.46 1.46-3.82 3.7-3.82 1.07 0 2.19.19 2.19.19v2.4h-1.23c-1.21 0-1.59.75-1.59 1.52v1.82H18l-.4 2.88h-2.5v6.99A10 10 0 0022 12z' />
        </svg>
      )
    case 'twitter':
    case 'x':
      return (
        <svg className='w-4 h-4' viewBox='0 0 24 24' fill='currentColor'>
          <path d='M22 5.92c-.63.28-1.3.47-2.01.55.72-.43 1.27-1.12 1.53-1.94-.68.4-1.43.69-2.23.85C18.5 4.6 17.58 4 16.54 4c-1.45 0-2.63 1.17-2.63 2.62 0 .21.02.41.07.6-2.19-.11-4.14-1.16-5.44-2.75-.23.4-.36.86-.36 1.35 0 .93.47 1.75 1.19 2.23-.55-.02-1.07-.17-1.52-.42v.04c0 1.3.93 2.38 2.16 2.62-.23.06-.47.09-.72.09-.18 0-.35-.02-.52-.05.35 1.08 1.37 1.86 2.58 1.88-0.95.75-2.15 1.2-3.46 1.2-.22 0-.43-.01-.64-.04C7.6 19.29 9.24 20 11.06 20c4.2 0 6.5-3.48 6.5-6.5v-.3c.45-.32.84-.72 1.15-1.18-.41.18-.85.3-1.3.36.47-.28.84-.73 1.01-1.26z' />
        </svg>
      )
    case 'linkedin':
    default:
      return (
        <svg className='w-4 h-4' viewBox='0 0 24 24' fill='currentColor'>
          <path d='M4.98 3.5C4.98 4.88 3.88 6 2.49 6S0 4.88 0 3.5 1.1 1 2.49 1 4.98 2.12 4.98 3.5zM0 8h4.98V24H0V8zm7.99 0H13v2.18h.07c.76-1.44 2.62-2.96 5.4-2.96C24 7.22 24 12.02 24 16.46V24h-4.98v-7.3c0-1.74 0-3.98-2.42-3.98-2.42 0-2.79 1.89-2.79 3.85V24H7.99V8z' />
        </svg>
      )
  }
}

/* --------------------------------
 * Component — preview/live toggle (your pattern)
 * -------------------------------- */
const Team: React.FC<TeamProps> = (props) => {
  const p =
    props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

  return (
    <>
      <section className='py-20'>
        <div className='max-w-6xl mx-auto px-4 text-center'>
          <h2
            className='text-4xl md:text-5xl font-extrabold text-black'
            style={p.heading.style}
          >
            {p.heading.value}
          </h2>

          {p.subText?.value && (
            <p
              className='mt-4 max-w-2xl mx-auto text-slate-400'
              style={p.subText.style}
            >
              {p.subText.value}
            </p>
          )}

          <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-12'>
            {p.members.map((m, idx) => (
              <div key={idx} className='group'>
                <div className='relative overflow-hidden rounded-md bg-white/5'>
                  {/* Image */}
                  <Image
                    src={m.image.value}
                    alt={m.image.alt || ''}
                    width={640}
                    height={800}
                    className='w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500'
                    style={m.image.style}
                  />

                  {/* Socials hover */}
                  {m.socials?.length ? (
                    <div className='absolute inset-x-0 bottom-6 flex justify-center pointer-events-none'>
                      <div className='flex gap-3 transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400'>
                        {m.socials.map((s, i) => (
                          <Link
                            key={i}
                            href={s.href.value || '#'}
                            aria-label={s.platform}
                            className='pointer-events-auto inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/60 ring-1 ring-white/10 text-white transition-transform transform hover:scale-110'
                            style={s.style}
                          >
                            <SocialIcon platform={s.platform} />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Name & Role */}
                <div className='mt-6 text-center'>
                  <h3
                    className='text-xl font-semibold text-black'
                    style={m.name.style}
                  >
                    {m.name.value}
                  </h3>
                  <p className='text-slate-400' style={m.role.style}>
                    {m.role.value}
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

export default Team
