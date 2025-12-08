/* eslint-disable prettier/prettier */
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

}

export interface AboutTeamProps {
    renderAction?: 'preview' | 'live' | string
    eyebrow: ValueProp // small top label (e.g., "Recent Posts")
    heading: ValueProp // main section heading
    subText?: ValueProp // section description
    posts: PostCard[] // list of cards
}

/** --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<Omit<AboutTeamProps, 'renderAction'>> = {
    eyebrow: { value: 'Crafted By Experts', style: {} },
    heading: { value: 'Driven By Beauty And Purpose', style: {} },
    subText: {
        value:
            'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin id lorem integer adipiscing dolor.',
        style: {},
    },
    posts: [
        {
            image: {
                value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-25.jpg',
                alt: 'Elodie Thorne',
                style: {},
            },
            title: { value: 'Elodie Thorne', style: {} },
            excerpt: {
                value:
                    'Creative Director',
                style: {},
            }
        },
        {
            image: {
                value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-27.jpg',
                alt: 'Matteo Rivers',
                style: {},
            },
            title: { value: 'Matteo Rivers', style: {} },
            excerpt: {
                value:
                    'Product Design',
                style: {},
            }
        },
        {
            image: {
                value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-26-1.jpg',
                alt: 'Soraya Neves',
                style: {},
            },
            title: { value: 'Soraya Neves', style: {} },
            excerpt: {
                value:
                    'Ethical Sourcing Lead',
                style: {},
            }
        },
    ],
}

/** --------------------------------
 * Component (your preview/live toggle)
 * -------------------------------- */
const AboutTeam: React.FC<AboutTeamProps> = (props) => {
    const finalProps =
        props?.renderAction === 'preview'
            ? defaultProps
            : (props ?? ({} as AboutTeamProps))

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
                                className='bg-[#f3ebe4] p-4 overflow-hidden transition-all duration-300 text-left'
                            >
                                <div
                                    className='relative w-full overflow-hidden group block h-[336]'
                                >
                                    <Image
                                        src={post.image.value}
                                        alt={post.image.alt || ''}
                                        fill
                                        className='w-full object-cover transition-transform duration-500 group-hover:scale-110'
                                        style={post.image.style}
                                    />

                                </div>

                                <div className='p-4'>
                                    <h3 className='mt-3 text-2xl uppercase font-sans font-400 text-slate-900 hover:text-[#8c722d] transition-colors duration-300'>
                                        {post.title.value}
                                    </h3>
                                    {post.excerpt?.value && (
                                        <p
                                            className='mt-3 text-base font-sans text-[#595c5d] leading-relaxed uppercase'
                                            style={post.excerpt.style}
                                        >
                                            {post.excerpt.value}
                                        </p>
                                    )}

                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default AboutTeam
