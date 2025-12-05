'use client'

import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { ValueProp } from '@/utils/type'

/** --------------------------------
 * Types (your strategy)
 * -------------------------------- */
type PostCard = {
  image: ValueProp // image.value = src, image.alt = alt
  title: ValueProp // post title
  excerpt?: ValueProp // short description
  link: ValueProp // link.value = label, link.path = href
}

export interface BlogProps {
  renderAction?: 'preview' | 'live' | string
  eyebrow: ValueProp // small top label (e.g., "Recent Posts")
  heading: ValueProp // main section heading
  subText?: ValueProp // section description
  posts: PostCard[] // list of cards
}

/** --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<Omit<BlogProps, 'renderAction'>> = {
  eyebrow: { value: 'Sparkle Journal', style: {} },
  heading: { value: 'Where Jewelry Meets Lifestyle', style: {} },
  subText: {
    value:
      'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin id lorem integer adipiscing dolor.',
    style: {},
  },
  posts: [
    {
      image: {
        value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-21-768x344.jpg',
        alt: 'How to Care for Gold Jewelry',
        style: {},
      },
      title: { value: 'How to Care for Gold Jewelry', style: {} },
      excerpt: {
        value:
          'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin.',
        style: {},
      },
      link: {
        value: 'READ MORE',
        path: '/blog/care-for-gold-jewelry',
        style: {},
      },
    },
    {
      image: {
        value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-21-1-768x344.jpg',
        alt: 'Minimalist Jewelry Looks for Work',
        style: {},
      },
      title: { value: 'Minimalist Jewelry Looks for Work', style: {} },
      excerpt: {
        value:
          'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin.',
        style: {},
      },
      link: {
        value: 'READ MORE',
        path: '/blog/minimalist-jewelry-looks-for-work',
        style: {},
      },
    },
    {
      image: {
        value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-21-2-768x344.jpg',
        alt: 'Our Commitment to Ethical Sourcing',
        style: {},
      },
      title: { value: 'Our Commitment to Ethical Sourcing', style: {} },
      excerpt: {
        value:
          'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin.',
        style: {},
      },
      link: {
        value: 'READ MORE',
        path: '/blog/ethical-sourcing',
        style: {},
      },
    },
  ],
}

/** --------------------------------
 * Component (your preview/live toggle)
 * -------------------------------- */
const Blog: React.FC<BlogProps> = (props) => {
  const finalProps =
    props?.renderAction === 'preview'
      ? defaultProps
      : (props ?? ({} as BlogProps))

  return (
    <>
      <section className='py-20 bg-slate-50'>
        <div className='max-w-7xl mx-auto px-6 lg:px-12 text-left'>
          {/* Header */}
          <div className='grid lg:grid-cols-3 '>
            <div className='text-left lg:col-span-2'>
              <p
                className='text-[#8c722d] font-sans uppercase font-medium'
                style={finalProps.eyebrow.style}
              >
                {finalProps.eyebrow.value}
              </p>

              <h2
                className='mt-3 text-4xl md:text-6xl font-sans uppercase md:text-5xl font-normal text-[#060b0c]'
                style={finalProps.heading.style}
              >
                {finalProps.heading.value}
              </h2>

            </div>
            <div className='text-left'>


              {finalProps.subText?.value && (
                <p
                  className='mt-4 lg:p-8 text-[#595c5d] font-sans max-w-2xl mx-auto'
                  style={finalProps.subText.style}
                >
                  {finalProps.subText.value}
                </p>
              )}
            </div>
          </div>

          {/* Posts */}
          <div className='mt-12 grid grid-cols-1 md:grid-cols-3 gap-8'>
            {finalProps.posts.map((post, idx) => (
              <article
                key={idx}
                className='bg-white text-left'
              >
                <Link
                  href={post.link.path || '#'}
                >
                  <div className="relative w-full h-64">
                    <Image
                      src={post.image.value}
                      alt={post.image.alt || ''}
                      fill
                      className="object-cover"
                      style={post.image.style}
                    />
                  </div>

                </Link>

                <div className='p-4'>
                  <Link href={post.link.path || '#'} style={post.title.style}>
                    <h3 className='text-2xl uppercase font-sans font-400 text-slate-900 hover:text-[#8c722d] transition-colors duration-300'>
                      {post.title.value}
                    </h3>
                  </Link>

                  {post.excerpt?.value && (
                    <p
                      className='mt-3 text-base font-sans text-[#595c5d] leading-relaxed'
                      style={post.excerpt.style}
                    >
                      {post.excerpt.value}
                    </p>
                  )}

                  <div className='mt-6'>
                    <Link
                      href={post.link.path || '#'}
                      className='inline-block text-sm font-sans font-medium text-[#8c722d] hover:underline'
                      style={post.link.style}
                    >
                      {post.link.value}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Blog
