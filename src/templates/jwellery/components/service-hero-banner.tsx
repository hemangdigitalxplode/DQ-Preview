'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ValueProp } from '@/utils/type'

/* --------------------------------
 * Types — YOUR strategy
 * -------------------------------- */
type Cta = {
  label: ValueProp // label.value = button text
  path: string // href
  variant?: 'primary' | 'secondary' | string
  style?: React.CSSProperties
}

type Overlay = {
  quote: ValueProp // overlay quote text
  attribution: ValueProp // e.g., "John Smith — CEO, VisionTech"
}

export interface ServiceHeroBannerProps {
  renderAction?: 'preview' | 'live' | string
  tag: ValueProp // small badge (e.g., "• Services")
  heading: ValueProp // main title (supports \n)
  headingHighlight?: ValueProp // optional colored span inside heading
  subText?: ValueProp // paragraph
  primaryCta?: Cta // main button
  secondaryCta?: Cta // secondary button
  image?: ValueProp // image.value = src, image.alt
  overlay?: Overlay // text on top of the image
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<
  Omit<
    ServiceHeroBannerProps,
    | 'renderAction'
    | 'subText'
    | 'primaryCta'
    | 'secondaryCta'
    | 'image'
    | 'overlay'
    | 'headingHighlight'
  >
> & {
  subText?: ValueProp
  primaryCta?: Cta
  secondaryCta?: Cta
  image?: ValueProp
  overlay?: Overlay
  headingHighlight?: ValueProp
} = {
  tag: { value: '• Services', style: {} },
  heading: {
    value: 'Our all-in-one digital solutions\nempower your business growth',
    style: {},
  },
  headingHighlight: { value: 'solutions', style: {} },
  subText: {
    value:
      'Simplify your workflow with our comprehensive suite of services — from web development to digital marketing. We help you manage your projects and deliver impactful results.',
    style: {},
  },
  primaryCta: {
    label: { value: 'Book a Consultation →', style: {} },
    path: '#contact',
    variant: 'primary',
  },
  secondaryCta: {
    label: { value: 'View Our Services →', style: {} },
    path: '#services',
    variant: 'secondary',
  },
  image: {
    value:
      'https://img.freepik.com/free-photo/serious-businessman-working-laptop-office_1262-15501.jpg',
    alt: 'Business Strategy',
    style: {},
  },
  overlay: {
    quote: {
      value: '"Working with our team transformed my business strategy."',
      style: {},
    },
    attribution: { value: 'John Smith — CEO, VisionTech', style: {} },
  },
}

/* --------------------------------
 * Component — preview/live toggle (your pattern)
 * -------------------------------- */
const ServiceHeroBanner: React.FC<ServiceHeroBannerProps> = (props) => {
  const p =
    props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

  const renderHeading = () => {
    const text = p.heading.value
    const highlight = p.headingHighlight?.value
    if (!highlight) {
      return (
        <span className='whitespace-pre-line' style={p.heading.style}>
          {text}
        </span>
      )
    }
    // naive highlight: wrap first occurrence
    const idx = text.toLowerCase().indexOf(highlight.toLowerCase())
    if (idx === -1) {
      return (
        <span className='whitespace-pre-line' style={p.heading.style}>
          {text}
        </span>
      )
    }
    const before = text.slice(0, idx)
    const match = text.slice(idx, idx + highlight.length)
    const after = text.slice(idx + highlight.length)
    return (
      <span className='whitespace-pre-line' style={p.heading.style}>
        {before}
        <span className='text-indigo-600' style={p.headingHighlight?.style}>
          {match}
        </span>
        {after}
      </span>
    )
  }

  return (
    <>
      <section className='bg-white text-slate-900 py-20'>
        <div className='max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-10 items-center'>
          {/* Left: Copy */}
          <div className='space-y-6'>
            <span
              className='inline-flex items-center bg-indigo-100 text-indigo-600 px-4 py-1.5 rounded-full text-sm font-medium'
              style={p.tag.style}
            >
              {p.tag.value}
            </span>

            <h1 className='text-4xl md:text-5xl font-extrabold leading-tight'>
              {renderHeading()}
            </h1>

            {p.subText?.value && (
              <p
                className='text-slate-600 text-lg max-w-lg'
                style={p.subText.style}
              >
                {p.subText.value}
              </p>
            )}

            <div className='flex flex-wrap gap-4 pt-4'>
              {p.primaryCta?.label?.value && (
                <Link
                  href={p.primaryCta.path || '#'}
                  className='bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-3 rounded-lg transition-all duration-300'
                  style={p.primaryCta.label.style || p.primaryCta.style}
                >
                  {p.primaryCta.label.value}
                </Link>
              )}

              {p.secondaryCta?.label?.value && (
                <Link
                  href={p.secondaryCta.path || '#'}
                  className='border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white font-medium px-6 py-3 rounded-lg transition-all duration-300'
                  style={p.secondaryCta.label.style || p.secondaryCta.style}
                >
                  {p.secondaryCta.label.value}
                </Link>
              )}
            </div>
          </div>

          {/* Right: Image with overlay */}
          <div className='relative rounded-3xl overflow-hidden shadow-2xl'>
            {p.image?.value ? (
              <Image
                src={p.image.value}
                alt={p.image.alt || ''}
                width={1280}
                height={960}
                className='w-full h-full object-cover'
                style={p.image.style}
              />
            ) : (
              <div className='w-full h-[320px] bg-slate-100' />
            )}
            {(p.overlay?.quote?.value || p.overlay?.attribution?.value) && (
              <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col justify-end p-8'>
                {p.overlay?.quote?.value && (
                  <p
                    className='text-white text-2xl font-semibold leading-snug mb-3'
                    style={p.overlay.quote.style}
                  >
                    {p.overlay.quote.value}
                  </p>
                )}
                {p.overlay?.attribution?.value && (
                  <span
                    className='text-slate-300 text-sm'
                    style={p.overlay.attribution.style}
                  >
                    {p.overlay.attribution.value}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default ServiceHeroBanner
