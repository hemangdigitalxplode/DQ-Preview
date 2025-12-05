'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ValueProp } from '@/utils/type'

/** --------------------------------
 * Types (your strategy)
 * -------------------------------- */
type PostCard = {
  image: ValueProp // image.value = src, image.alt = alt
  category: ValueProp // badge text
  title: ValueProp // post title
  excerpt?: ValueProp // short description
  link: ValueProp // link.value = label, link.path = href
}

export interface BlogsProps {
  renderAction?: 'preview' | 'live' | string
  heading: ValueProp // "Our Blog"
  subText?: ValueProp // section description (optional)
  posts: PostCard[] // list of cards
  showMore?: ValueProp // button label; showMore.path as href (optional)
}

/** --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<Omit<BlogsProps, 'renderAction'>> = {
  heading: { value: 'Our Blog', style: {} },
  subText: {
    value:
      'There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form.',
    style: {},
  },
  posts: [
    {
      image: {
        value:
          'https://img.freepik.com/free-photo/modern-office-building-exterior_1127-3193.jpg',
        alt: 'UI/UX Design Trend 2024',
        style: {},
      },
      category: { value: 'UI/UX', style: {} },
      title: { value: 'UI/UX Design Trend 2024', style: {} },
      excerpt: {
        value:
          'Automate your Business for more results, Creating Business that.',
        style: {},
      },
      link: {
        value: 'Read More',
        path: '/blog/uiux-design-trends-2024',
        style: {},
      },
    },
    {
      image: {
        value:
          'https://img.freepik.com/free-photo/low-angle-shot-modern-business-buildings-blue-sky_181624-21662.jpg',
        alt: 'Tips for Graphics Design',
        style: {},
      },
      category: { value: 'Design', style: {} },
      title: { value: 'Tips for Graphics Design', style: {} },
      excerpt: {
        value:
          'Automate your Business for more results, Creating Business that.',
        style: {},
      },
      link: {
        value: 'Read More',
        path: '/blog/graphics-design-tips',
        style: {},
      },
    },
    {
      image: {
        value:
          'https://img.freepik.com/free-photo/modern-architecture-building-city-skyline_1127-2995.jpg',
        alt: 'Creative Web Design',
        style: {},
      },
      category: { value: 'Web', style: {} },
      title: { value: 'Creative Web Design', style: {} },
      excerpt: {
        value:
          'Automate your Business for more results, Creating Business that.',
        style: {},
      },
      link: {
        value: 'Read More',
        path: '/blog/creative-web-design',
        style: {},
      },
    },
    // duplicates from the original layout to make 6 cards
    {
      image: {
        value:
          'https://img.freepik.com/free-photo/modern-office-building-exterior_1127-3193.jpg',
        alt: 'UI/UX Design Trend 2024',
        style: {},
      },
      category: { value: 'UI/UX', style: {} },
      title: { value: 'UI/UX Design Trend 2024', style: {} },
      excerpt: {
        value:
          'Automate your Business for more results, Creating Business that.',
        style: {},
      },
      link: {
        value: 'Read More',
        path: '/blog/uiux-design-trends-2024',
        style: {},
      },
    },
    {
      image: {
        value:
          'https://img.freepik.com/free-photo/low-angle-shot-modern-business-buildings-blue-sky_181624-21662.jpg',
        alt: 'Tips for Graphics Design',
        style: {},
      },
      category: { value: 'Design', style: {} },
      title: { value: 'Tips for Graphics Design', style: {} },
      excerpt: {
        value:
          'Automate your Business for more results, Creating Business that.',
        style: {},
      },
      link: {
        value: 'Read More',
        path: '/blog/graphics-design-tips',
        style: {},
      },
    },
    {
      image: {
        value:
          'https://img.freepik.com/free-photo/modern-architecture-building-city-skyline_1127-2995.jpg',
        alt: 'Creative Web Design',
        style: {},
      },
      category: { value: 'Web', style: {} },
      title: { value: 'Creative Web Design', style: {} },
      excerpt: {
        value:
          'Automate your Business for more results, Creating Business that.',
        style: {},
      },
      link: {
        value: 'Read More',
        path: '/blog/creative-web-design',
        style: {},
      },
    },
  ],
  showMore: {
    value: 'Show More',
    path: '/blog',
    style: {},
  },
}

/** --------------------------------
 * Component (your preview/live toggle)
 * -------------------------------- */
const Blogs: React.FC<BlogsProps> = (props) => {
  const finalProps =
    props?.renderAction === 'preview'
      ? defaultProps
      : (props ?? ({} as BlogsProps))

  return (
    <>
      <section className='py-12 text-black'>
        <div className='max-w-7xl mx-auto px-6 lg:px-8'>
          {/* Header */}
          <div className='text-center'>
            <h2
              className='mt-3 text-4xl md:text-5xl font-extrabold text-slate-900'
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
          </div>

          {/* Posts */}
          <div className='mt-12 grid grid-cols-1 md:grid-cols-3 gap-8'>
            {finalProps.posts.map((post, idx) => (
              <article
                key={idx}
                className='bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300'
              >
                <Link
                  href={post.link.path || '#'}
                  className='relative w-full h-48 overflow-hidden group block'
                >
                  <Image
                    src={post.image.value}
                    alt={post.image.alt || ''}
                    fill
                    className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                    style={post.image.style}
                  />
                  <span
                    className='absolute top-3 right-3 text-white text-xs font-medium px-3 py-1 rounded-md shadow bg-indigo-600'
                    style={post.category.style}
                  >
                    {post.category.value}
                  </span>
                </Link>

                <div className='p-6 text-left'>
                  <Link href={post.link.path || '#'} style={post.title.style}>
                    <h3 className='text-lg font-semibold text-slate-900 hover:text-indigo-600 transition-colors duration-300'>
                      {post.title.value}
                    </h3>
                  </Link>

                  {post.excerpt?.value && (
                    <p
                      className='mt-3 text-sm text-slate-500 leading-relaxed'
                      style={post.excerpt.style}
                    >
                      {post.excerpt.value}
                    </p>
                  )}

                  <div className='mt-6'>
                    <Link
                      href={post.link.path || '#'}
                      className='inline-block text-sm font-medium text-indigo-600 hover:underline'
                      style={post.link.style}
                    >
                      {post.link.value}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Show More */}
          {finalProps.showMore?.value && (
            <div className='md:col-span-2 flex justify-center mt-12'>
              {finalProps.showMore.path ? (
                <Link
                  href={finalProps.showMore.path}
                  className='bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-300'
                  style={finalProps.showMore.style}
                >
                  {finalProps.showMore.value}
                </Link>
              ) : (
                <button
                  type='button'
                  className='bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-300 cursor-pointer'
                  style={finalProps.showMore.style}
                >
                  {finalProps.showMore.value}
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default Blogs
