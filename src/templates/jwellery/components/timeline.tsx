/* eslint-disable prettier/prettier */
'use client'

import React from 'react'
import { ValueProp } from '@/utils/type'

/* --------------------------------
 * Types — YOUR strategy
 * -------------------------------- */

type TimelineItem = {
    step?: ValueProp // e.g., "1", "2", "3", "4"
    date: ValueProp // e.g., "Jan 2010"
    title: ValueProp // e.g., "Founded"
    text: ValueProp // body copy
}

export interface TimelineProps {
    renderAction?: 'preview' | 'live' | string
    eyebrow: ValueProp // small label (e.g., "Our Journey")
    heading: ValueProp // main title (e.g., "Company Timeline")
    subText?: ValueProp // paragraph under heading
    items: TimelineItem[] // timeline entries (renders in alternating layout)
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<
    Omit<TimelineProps, 'renderAction' | 'subText'>
> & {
    subText?: ValueProp
} = {
    eyebrow: { value: 'Our Journey', style: {} },
    heading: { value: 'Company Timeline', style: {} },
    subText: {
        value:
            'Milestones that shaped our growth — from first steps to major achievements.',
        style: {},
    },
    items: [
        {
            step: { value: '1', style: {} },
            date: { value: 'Jan 2010', style: {} },
            title: { value: 'Founded', style: {} },
            text: {
                value:
                    'We started as a small team with a big idea — building digital products that matter.',
                style: {},
            },
        },
        {
            step: { value: '2', style: {} },
            date: { value: 'Aug 2013', style: {} },
            title: { value: 'First Product Launch', style: {} },
            text: {
                value:
                    'Launched our first platform — gained early adopters and learned fast.',
                style: {},
            },
        },
        {
            step: { value: '3', style: {} },
            date: { value: 'May 2018', style: {} },
            title: { value: 'Global Expansion', style: {} },
            text: {
                value:
                    'Opened new offices and expanded our team, focusing on scalable solutions.',
                style: {},
            },
        },
        {
            step: { value: '4', style: {} },
            date: { value: '2024', style: {} },
            title: { value: 'Today & Beyond', style: {} },
            text: {
                value:
                    'Continuing to innovate — focused on product excellence, people, and impact.',
                style: {},
            },
        },
    ],
}

/* --------------------------------
 * Small icon (same for all items, customizable per your needs)
 * -------------------------------- */
const DotIcon = () => (
    <svg
        className='w-5 h-5'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
    >
        <path d='M12 2v6' />
        <path d='M12 22v-6' />
        <path d='M4.9 4.9l4.24 4.24' />
        <path d='M19.1 19.1l-4.24-4.24' />
    </svg>
)

/* --------------------------------
 * Component — preview/live toggle (your pattern)
 * -------------------------------- */
const Timeline: React.FC<TimelineProps> = (props) => {
    const p =
        props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

    return (
        <>
            <section className='py-20 bg-[#0a0f14] text-white'>
                <div className='container mx-auto px-6 lg:px-12'>
                    {/* Header */}
                    <div className='text-center'>
                        <p className='text-indigo-400 font-medium' style={p.eyebrow.style}>
                            {p.eyebrow.value}
                        </p>
                        <h2
                            className='text-3xl md:text-4xl font-extrabold mt-2'
                            style={p.heading.style}
                        >
                            {p.heading.value}
                        </h2>
                        {p.subText?.value && (
                            <p
                                className='mt-3 text-slate-400 max-w-2xl mx-auto'
                                style={p.subText.style}
                            >
                                {p.subText.value}
                            </p>
                        )}
                    </div>

                    {/* Timeline */}
                    <div className='mt-20 relative'>
                        {/* center line */}
                        <div className='hidden md:block absolute left-1/2 -translate-x-1/2 w-1 bg-slate-700 h-full' />

                        <div className='space-y-10'>
                            {p.items.map((item, idx) => {
                                const left = idx % 2 === 0 // alternate sides
                                return (
                                    <div
                                        key={idx}
                                        className='md:flex md:items-start md:justify-between'
                                    >
                                        {/* Left column (when idx even) */}
                                        <div
                                            className={`md:w-1/2 ${left ? 'md:pr-8' : 'md:order-2 md:pl-8'
                                                }`}
                                        >
                                            <div
                                                className={`bg-[#071026] border border-white/5 rounded-xl p-6 shadow-sm hover:shadow-md transition ${left ? 'md:ml-auto' : ''
                                                    }`}
                                            >
                                                <div className='flex items-center gap-3'>
                                                    <div className='w-10 h-10 flex items-center justify-center rounded-full bg-indigo-600/10 border border-indigo-500/30 text-indigo-400'>
                                                        <DotIcon />
                                                    </div>
                                                    <div>
                                                        <h3
                                                            className='text-lg font-semibold'
                                                            style={item.title.style}
                                                        >
                                                            {item.title.value}
                                                        </h3>
                                                        <p
                                                            className='text-sm text-slate-400'
                                                            style={item.date.style}
                                                        >
                                                            {item.date.value}
                                                        </p>
                                                    </div>
                                                </div>

                                                <p
                                                    className='mt-4 text-slate-300'
                                                    style={item.text.style}
                                                >
                                                    {item.text.value}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Right column step badge */}
                                        <div
                                            className={`md:w-1/2 ${left
                                                ? 'md:pl-8 md:flex md:justify-start md:items-center'
                                                : 'md:order-1 md:pr-8 md:flex md:justify-end md:items-center'
                                                }`}
                                        >
                                            {item.step?.value && (
                                                <div className='md:order-first hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-[#0a0f14] border-2 border-indigo-600/60 -translate-x-4 text-white text-sm font-medium'>
                                                    {item.step.value}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Timeline
