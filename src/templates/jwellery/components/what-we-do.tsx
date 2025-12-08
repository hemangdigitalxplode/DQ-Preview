/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable quotes */
/* eslint-disable prettier/prettier */
'use client'

import { Link } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

/* --------------------------------
 * Types — YOUR strategy
 * -------------------------------- */

type StyleObject = Record<string, string | number | undefined>

export interface ValueProp<T = string> {
    value: T
    style?: StyleObject
    alt?: ValueProp
}

type Stats = {
    statsValue: {
        value: string
        style: {}
    }
    statsHeading: {
        value: string
        style: {}
    }
    statsDesc: {
        value: string
        style: {}
    }
}

type Button = {
    label: ValueProp // label.value is text
    path: string // href
    variant?: 'primary' | 'secondary' | string
    style?: React.CSSProperties
}

type breadcrumb = {
    title: ValueProp
    home: ValueProp
    current: ValueProp
}

export interface WhatWeDoProps {
    renderAction?: 'preview' | 'live' | string
    eyebrow: ValueProp // e.g., "What I Offer?"
    heading: ValueProp // e.g., "My Services"
    subText?: ValueProp // supporting copy under heading
    stats: Stats[] // service cards
    buttons?: Button[]
    image?: ValueProp
    breadcrumb: breadcrumb
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<
    Omit<WhatWeDoProps, 'renderAction' | 'subText'>
> & {
    subText?: ValueProp
} = {
    eyebrow: { value: 'CRAFTED WITH CARE', style: {} },
    heading: { value: 'TIMELESS JEWELRY FOR MODERN LIVING', style: {} },
    subText: {
        value:
            'Mattis eget eget nec neque lorem diam. Erat arcu ut platea vitae nunc in. Et non facilisis feugiat accumsan nibh cursus varius ut.',
        style: {},
    },

    image: {
        value:
            'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-16.jpg',
        alt: { value: 'Image description', style: {} },
        style: {},
    },
    breadcrumb: {
        title: { value: "ABOUT US", style: {} },
        home: { value: "HOME", style: {} },
        current: { value: "ABOUT US", style: {} }
    },

    stats: [
        {
            statsValue: { value: '300 +', style: {} },
            statsHeading: { value: 'Jewelry Styless', style: {} },
            statsDesc: {
                value:
                    'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin id lorem integer adipiscing',
                style: {},
            },
        },
        {
            statsValue: { value: '5000 +', style: {} },
            statsHeading: { value: 'Orders Shipped', style: {} },
            statsDesc: {
                value:
                    'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin id lorem integer adipiscing.',
                style: {},
            },
        },
    ],
    buttons: [
        {
            label: { value: 'LEARN MORE ABOUT US', style: {} },
            path: '#contact',
            variant: 'primary',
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

const WhatWeDo: React.FC<WhatWeDoProps> = (props) => {
    const p =
        props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

    return (
        <>
            {/* ---------------- BREADCRUMB SECTION ---------------- */}
            <div className='bg-[#d4cfc7] py-10'>
                <div className='max-w-7xl mx-auto px-4 flex justify-between items-center'>

                    <h1 className='uppercase text-xl font-sans font-medium'>
                        {defaultProps.breadcrumb.title.value}
                    </h1>

                    <nav className='text-sm text-gray-700 flex gap-2'>
                        <a href='/' className='hover:underline'>
                            {defaultProps.breadcrumb.home.value}
                        </a>
                        <span>/</span>
                        <span>
                            {defaultProps.breadcrumb.current.value}
                        </span>
                    </nav>
                </div>
            </div>
            {/* New code */}
            <section className='max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
                {p.image && (
                    <div className='relative mx-auto overflow-hidden md:h-[650] h-[400] w-full'>
                        <Image
                            fill
                            src={p.image.value}
                            alt={p.image.alt?.value || ''}
                            style={p.image.style}
                            className='sm:object-cover'
                        />
                    </div>
                )}

                <div>
                    <p className='text-sm tracking-widest text-[#8c722d] font-medium mb-2 font-sans uppercase'>
                        {p.eyebrow.value}
                    </p>

                    <h1
                        style={p.heading.style}
                        className='text-3xl md:text-[3rem] font-normal text-black leading-tight mb-6 font-sans uppercase'
                    >
                        {p.heading.value}
                    </h1>

                    {p.subText?.value && (
                        <p
                            className='text-[#555] text-[1rem] font-normal leading-relaxed max-w-lg mb-8'
                            style={p.subText.style}
                        >
                            {p.subText.value}
                        </p>
                    )}

                    {/* <button className=''>LEARN MORE ABOUT US</button> */}

                    {p.buttons?.[0] && (
                        <button className='bg-[#122223] hover:bg-[#8c722d] transition-all text-white px-8 py-4 rounded-full text-sm tracking-wide font-semibold'>
                            {p.buttons[0].label.value}
                        </button>
                    )}

                    <div className='border-b border-gray-300 my-10'></div>

                    <div className='grid grid-cols-2 gap-10'>
                        {p.stats.map((item, index) => (
                            <div key={index}>
                                <h2
                                    className='text-[3rem] font-normal text-black mb-2 font-sans'
                                    style={item.statsValue?.style}
                                >
                                    {item.statsValue?.value}
                                </h2>

                                <p
                                    className='text-[#8c722d] font-normal tracking-wide uppercase text-[1.25rem] mb-3'
                                    style={item.statsHeading?.style}
                                >
                                    {item.statsHeading?.value}
                                </p>

                                <p
                                    className='text-[#595c5d] text-[0.875rem] font-normal leading-[-0.04rem] max-w-xs'
                                    style={item.statsDesc?.style}
                                >
                                    {item.statsDesc?.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default WhatWeDo
