'use client'

import React from 'react'
import Link from 'next/link'
import { ValueProp } from '@/utils/type'

type TestimonialItem = {
  tags: ValueProp[]    // FIXED
  title: ValueProp
  image: ValueProp
}

export interface CollectionProps {
  renderAction?: 'preview' | 'live' | string
  eyebrow: ValueProp
  heading: ValueProp
  subText?: ValueProp
  items: TestimonialItem[]
  link: ValueProp

  breadcrumb: {
    title: ValueProp;
    home: ValueProp;
    current: ValueProp;
  }
}

const defaultProps: Required<Omit<CollectionProps, 'renderAction'>> = {
  eyebrow: { value: 'Mattis eget eget nec neque lorem diam. Erat arcu ut platea vitae nunc in non facilisis feugiat.', style: {} },
  heading: { value: 'Handpicked Jewelry To Reflect You', style: {} },
  subText: {
    value:
      'Elevate Your Look',
    style: {},
  },
  breadcrumb: {
    title: { value: "COLLECTION", style: {} },
    home: { value: "HOME", style: {} },
    current: { value: "COLLECTION", style: {} }
  },
  link: {
    value: 'Explore Now',
    path: 'explore-now',
    style: {},
  },
  items: [
    {
      image: {
        value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-3.jpg',
        alt: 'Golden Loop',
        style: {},
      },
      title: { value: 'Golden Loop', style: {} },
      tags: [
        { value: 'New', style: {} },
        { value: 'Bold', style: {} },
        { value: 'Bestseller', style: {} },
      ],
    },
    {
      image: {
        value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-11.jpg',
        alt: 'Halo Shine',
        style: {},
      },
      title: { value: 'Halo Shine', style: {} },
      tags: [
        { value: 'New', style: {} },
        { value: 'Bold', style: {} },
        { value: 'Bestseller', style: {} },
      ],
    },
    {
      image: {
        value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-6.jpg',
        alt: 'Pearl Nest',
        style: {},
      },
      title: { value: 'Pearl Nest', style: {} },
      tags: [
        { value: 'New', style: {} },
        { value: 'Bold', style: {} },
        { value: 'Bestseller', style: {} },
      ],
    },
    {
      image: {
        value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-9.jpg',
        alt: 'Luna Drop',
        style: {},
      },
      title: { value: 'Luna Drop', style: {} },
      tags: [
        { value: 'New', style: {} },
        { value: 'Bold', style: {} },
        { value: 'Bestseller', style: {} },
      ],
    },
    {
      image: {
        value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-7.jpg',
        alt: 'Dusk Drop',
        style: {},
      },
      title: { value: 'Dusk Drop', style: {} },
      tags: [
        { value: 'New', style: {} },
        { value: 'Bold', style: {} },
        { value: 'Bestseller', style: {} },
      ],
    },
    {
      image: {
        value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-10.jpg',
        alt: 'Twist Hoops',
        style: {},
      },
      title: { value: 'Twist Hoops', style: {} },
      tags: [
        { value: 'New', style: {} },
        { value: 'Bold', style: {} },
        { value: 'Bestseller', style: {} },
      ],
    },
  ],
}

const Collection: React.FC<CollectionProps> = (props) => {
  const finalProps =
    props?.renderAction === 'preview'
      ? defaultProps
      : (props ?? ({} as CollectionProps))

  return (

    <>
      <div className="bg-[#d4cfc7] py-10">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">

          <h1 className="uppercase text-2xl font-sans font-medium">
            {finalProps.breadcrumb.title.value}
          </h1>

          <nav className="text-sm text-gray-700 font-sans flex gap-2">
            <a href="/" className="hover:underline">
              {finalProps.breadcrumb.home.value}
            </a>
            <span>/</span>
            <span>
              {finalProps.breadcrumb.current.value}
            </span>
          </nav>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 lg:px-20 py-16">

        <div className="flex items-end flex-col lg:flex-row justify-between gap-0 md:gap-20">
          <div>
            {finalProps.subText?.value && (
              <p
                className='text-sm tracking-widest font-sans uppercase text-gray-600 mb-2'
                style={finalProps.subText.style}
              >
                {finalProps.subText.value}
              </p>
            )}
            <h2 className="text-3xl md:text-5xl font-sans uppercase font-normal leading-tight">
              {finalProps.heading.value}
            </h2>
          </div>

          <div className="max-w-md md:px-10">
            <p className="text-gray-600 font-sans leading-relaxed mb-5">
              {finalProps.eyebrow.value}
            </p>

            <div className=''>
              <Link
                href={finalProps.link.path || '#'}
                className='px-10 py-4 bg-[#0e2a33] text-white rounded-full font-semibold tracking-widest hover:bg-[#a1823f] transition'
                style={finalProps.link.style}
              >
                {finalProps.link.value}
              </Link>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
          {finalProps.items.map((t, i) => (
            <div key={i} className="group">
              <div className="relative overflow-hidden rounded-sm">
                <img
                  src={t.image.value}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                  alt={t.image.alt}
                />

                {/* TAGS */}
                <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                  {t.tags?.map((tag, j) => (
                    <span
                      key={j}
                      className="text-[12px] bg-white/80 px-2 font-sans uppercase py-0.5 rounded-full font-medium"
                    >
                      {tag.value}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center mt-3">
                <h3 className="text-2xl font-normal font-sans uppercase tracking-wide">{t.title.value}</h3>
              </div>
            </div>
          ))}
        </div>

      </section>
    </>
  )
}

export default Collection
