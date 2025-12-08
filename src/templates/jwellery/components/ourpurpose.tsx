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

type Member = {
    icon: ValueProp
    title: ValueProp
    para: ValueProp
}

export interface OurPurposeProps {
    renderAction?: 'preview' | 'live' | string
    heading: ValueProp
    imagetitle: ValueProp
    subText?: ValueProp
    paragarph: ValueProp
    members: Member[]
    link: ValueProp
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<Omit<OurPurposeProps, 'renderAction' | 'subText'>> & {
    subText?: ValueProp
} = {
    heading: { value: 'Values That Define Our Craft', style: {} },
    imagetitle: { value: 'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin id lorem integer adipiscing dolor.', style: {} },
    subText: {
        value: 'Rooted In Purpose',
        style: {},
    },
    paragarph: {
        value:
            'Mattis eget eget nec neque lorem diam. Erat arcu ut platea vitae nunc in. Et non facilisis feugiat accumsan nibh cursus varius ut.',
        style: {},
    },
    link: {
        value: 'SEE BESTSELLERS',
        path: 'see-best-seller',
        style: {},
    },
    members: [
        {
            icon: {
                value: 'https://img.icons8.com/ios/50/star--v1.png',
                alt: 'Quality First',
                style: {},
            },
            title: { value: 'QUALITY FIRST', style: {} },
            para: {
                value:
                    'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin id lorem integer adipiscing dolor.',
                style: {},
            },
        },
        {
            icon: {
                value: 'https://img.icons8.com/ios/50/like--v1.png',
                alt: 'Ethical Sourcing',
                style: {},
            },
            title: { value: 'Ethical Sourcing', style: {} },
            para: {
                value:
                    'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin id lorem integer adipiscing dolor.',
                style: {},
            },
        },
        {
            icon: {
                value: 'https://img.icons8.com/ios/50/like--v1.png',
                alt: 'Customer Love',
                style: {},
            },
            title: { value: 'Customer Love', style: {} },
            para: {
                value:
                    'Enim pellentesque faucibus nam quam praesent. Turpis adipiscing nibh sollicitudin id lorem integer adipiscing dolor.',
                style: {},
            },
        },
    ],
}

/* --------------------------------
 * Component — preview/live toggle (your pattern)
 * -------------------------------- */
const OurPurpose: React.FC<OurPurposeProps> = (props) => {
    const p =
        props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

    return (
        <>
            <section className='bg-[#fff] py-20 px-4 md:px-12'>
                <div>
                    <div className='max-w-7xl mx-auto md:px-6 lg:px-12 grid md:grid-cols-2 gap-12 items-center'>
                        {/* Left Image */}
                        {/* Right Content */}
                        <div>
                            {p.subText?.value && (
                                <p
                                    className='font-sans uppercase text-xs tracking-widest text-gray-600 mb-2'
                                    style={p.subText.style}
                                >
                                    {p.subText.value}
                                </p>
                            )}

                            <h2 className='text-4xl font-sans uppercase md:text-5xl font-normal text-gray-900 leading-tight'>
                                {p.heading.value}
                            </h2>

                            {p.paragarph?.value && (
                                <p className='text-gray-600 font-sans mt-6 max-w-md'>
                                    {p.paragarph.value}
                                </p>
                            )}

                            {/* Feature 1 */}
                            <div className='md:p-6 py-0'>
                                {p.members.map((m, idx) => (
                                    <div className='flex items-start gap-4 mt-10' key={idx}>
                                        <div className='w-25 md:w-20 h-20 bg-[#8c722d] flex items-center justify-center'>
                                            <Image
                                                src={m.icon.value}
                                                alt={m.icon.alt || ''}
                                                width={26}
                                                height={26}
                                                className='invert object-cover group-hover:scale-105 transition-transform duration-500'
                                                style={m.icon.style}
                                            />
                                        </div>

                                        <div className='md:px-4'>
                                            <h4 className='text-2xl font-normal text-gray-900 font-sans uppercase'>
                                                {m.title.value}
                                            </h4>
                                            <p className='text-gray-600 mt-2 max-w-sm'>
                                                {m.para.value}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Button */}

                        </div>
                        {/* Left image */}
                        <div>
                            <div className='flex items-center gap-3 mt-6 md:px-16 pb-5'>
                                <p className='text-gray-600 font-sans mt-6 max-w-md text-end'>
                                    {p.imagetitle.value}
                                </p>
                            </div>
                            <img
                                src='https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-24.jpg'
                                alt='Model'
                                className='w-full h-auto object-cover rounded-sm mt-0 md:mt-[50px] lg:mt-[50px]'
                            />
                            {/* Bottom label */}

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default OurPurpose
