/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ValueProp } from '@/utils/type'
import { Check, Star } from 'lucide-react'

/* --------------------------------
 * Types — YOUR strategy
 * -------------------------------- */

type ContactDetails = {
    numbers: ValueProp
    title: ValueProp
    para: ValueProp
    contact: ValueProp
}

export interface GlobalSectionProps {
    renderAction?: 'preview' | 'live' | string
    heading: ValueProp
    mapPath: ValueProp
    subText?: ValueProp
    paragarph: ValueProp
    contact_details: ContactDetails[]
    link: ValueProp
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<
    Omit<GlobalSectionProps, 'renderAction' | 'subText'>
> & {
    subText?: ValueProp
} = {
    heading: { value: 'Elegant Spaces Around The World', style: {} },
    mapPath: { value: 'ETHICAL SOURCING ', style: {} },
    subText: {
        value: 'Global Presence',
        style: {},
    },
    paragarph: {
        value:
            'Mattis eget eget nec neque lorem diam. Erat arcu ut platea vitae nunc in. Et non facilisis feugiat accumsan nibh cursus varius ut.',
        style: {},
    },
    link: {
        value: 'View Locations',
        path: 'see-best-seller',
        style: {},
    },
    contact_details: [
        {
            numbers: {
                value: '01',
                style: {},
            },
            title: { value: 'New York Boutique', style: {} },
            para: {
                value:
                    '245 Madison Ave, NY 10016',
                style: {},
            },
            contact: {
                value: '+1 (212) 555-8741',
                style: {}
            }
        },
        {
            numbers: {
                value: '02',
                style: {},
            },
            title: { value: 'Paris Flagship', style: {} },
            para: {
                value:
                    '38 Rue Étienne Marcel, 75002',
                style: {},
            },
            contact: {
                value: '+33 1 45 67 8901',
                style: {}
            }
        },
        {
            numbers: {
                value: '03',
                style: {},
            },
            title: { value: 'Tokyo Showroom', style: {} },
            para: {
                value:
                    'Minato-ku, Aoyama 3-5-2, Tokyo',
                style: {},
            },
            contact: {
                value: '+81 3-1234-5678',
                style: {}
            }
        },
    ],
}

/* --------------------------------
 * Component — preview/live toggle (your pattern)
 * -------------------------------- */
const GlobalSection: React.FC<GlobalSectionProps> = (props) => {
    const p =
        props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

    return (
        <section className='bg-[#f3ebe4] py-20 px-6'>
            <div className='max-w-7xl mx-auto md:px-6 lg:px-12 grid md:grid-cols-2 gap-12 items-center'>

                {/* Map Section - Editable */}
                <div className='w-full'>
                    <iframe
                        src={p?.mapPath?.value || ''}
                        width='100%'
                        height='350'
                        loading='lazy'
                        className='rounded-xl shadow-md'
                    ></iframe>
                </div>

                {/* Heading + Paragraph + Button */}
                <div>
                    <p
                        className='text-xs tracking-[0.3em] text-[#122223] uppercase'
                        style={p.heading.style}
                    >
                        {p.subText?.value}
                    </p>

                    <h2
                        className='text-4xl font-sans uppercase md:text-5xl font-normal text-gray-900 leading-tight'
                        style={p.subText?.style}
                    >
                        {p.heading.value}
                    </h2>

                    <p className='text-gray-800 font-sans mt-6 max-w-md' style={p.paragarph?.style}>
                        {p.paragarph?.value}
                    </p>

                    {p?.link?.value && (
                        <button
                            className='mt-10 bg-[#122223] text-white px-10 py-4 rounded-full text-sm tracking-wide hover:bg-[#8c722d] transition-all uppercase'
                            style={p.link?.style}
                        >
                            {p.link.value}
                        </button>
                    )}
                </div>
            </div>

            {/* Dynamically Mapped Store Locations */}
            {p.contact_details?.length > 0 && (
                <div className='mt-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center'>
                    {p.contact_details.map((item, index) => (
                        <div key={index}>
                            <p
                                className='text-[2rem] font-sans uppercase md:text-[2rem] font-normal text-gray-900 leading-tight'
                                style={item.numbers.style}
                            >
                                {item.numbers.value}
                            </p>

                            <h3
                                className='mt-2 text-4xl md:text-4xl font-normal text-[#122223] uppercase'
                                style={item.title.style}
                            >
                                {item.title.value}
                            </h3>

                            <p
                                className='mt-4 text-sm text-[#122223] tracking-wide font-sans uppercase'
                                style={item.para.style}
                            >
                                {item.para.value}
                            </p>

                            <p
                                className='mt-2 text-black font-semibold flex items-center justify-center gap-2'
                                style={item.contact.style}
                            >
                                <img
                                    src='https://img.icons8.com/ios-filled/50/8c722d/phone.png'
                                    alt='phone'
                                    className='w-4 h-4'
                                />
                                {item.contact.value}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </section>
    )
}


export default GlobalSection
