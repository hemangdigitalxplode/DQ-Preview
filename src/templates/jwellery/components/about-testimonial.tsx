/* eslint-disable prettier/prettier */
'use client'

import React from 'react'
import { ValueProp } from '@/utils/type'

/* --------------------------------
 * Types
 * -------------------------------- */


type AboutTestimonialItem = ({
    testi_image: {
        value: string
        alt: string
        style: object
    };
} | {
    testi_text: {
        value: string;
        style: object
    };
} | {
    testi_name: {
        value: string;
        testi_post: string;
        style: object
    };
})

export interface AboutTestimonialProps {
    items: AboutTestimonialItem[]
    renderAction?: 'preview' | 'live'
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<Omit<AboutTestimonialProps, 'renderAction'>> = {

    aboutTestimonials: [
        {
            testi_image: {
                value: 'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/image-26.jpg',
                alt: 'testi-img',
                style: {}
            }
        },
        {
            testi_text: {
                value: 'To redefine everyday luxury through jewelry that’s elegant, ethical, and effortlessly wearable — made for real life and real beauty.',
                style: {}
            }
        },
        {
            testi_name: {
                value: 'Soraya Neves',
                testi_post: 'Ethical Sourcing Lead',
                style: {}
            }
        },
    ]
}

/* --------------------------------
 * COMPONENT
 * -------------------------------- */
const AboutTestimonial: React.FC<AboutTestimonialProps> = (props) => {
    const p =
        props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)


    return (
        //     <section className='bg-[#f7f3ef] py-14 px-4'>
        //         <div className='max-w-6xl mx-auto'>
        //             {/* Infinite Auto Scroll Wrapper */}
        //             <div className='overflow-hidden'>
        //                 <div className='flex gap-12 animate-slide'>
        //                     {finalItems.map((item, i) => (
        //                         <img
        //                             key={i}
        //                             src={item.image.value}
        //                             alt={item.image.alt}
        //                             style={item.image.style}
        //                             className='h-16 object-contain opacity-60 hover:opacity-100 transition duration-300'
        //                         />
        //                     ))}
        //                 </div>
        //             </div>
        //         </div>

        //         {/* Slider Animation */}
        //         <style>{`
        //     @keyframes slide {
        //       0% { transform: translateX(0); }
        //       100% { transform: translateX(-50%); }
        //     }
        //     .animate-slide {
        //       width: max-content;
        //       animation: slide 20s linear infinite;
        //     }
        //   `}</style>
        //     </section>
        <section className='bg-[#d0c7bd] py-20 px-6 flex justify-center'>
            <div className='max-w-3xl text-center'>
                {p.aboutTestimonials?.map((item, index) => (
                    <div key={index} className='mb-10'>

                        {/* ---- IMAGE ---- */}
                        {item.testi_image && (
                            <div className='w-24 h-24 mx-auto mb-6'>
                                <img
                                    src={item.testi_image.value}
                                    alt={item.testi_image.alt || 'Profile'}
                                    className='w-full h-full object-cover rounded-full border border-[#cfc5ba]'
                                    style={item.testi_image.style}
                                />
                            </div>
                        )}

                        {/* ---- TEXT ---- */}
                        {item.testi_text && (
                            <p
                                className='
                                    text-xl md:text-3xl lg:text-[2rem]
                                    text-[#122223]
                                    font-sans uppercase font-normal
                                    leading-[2.26rem]
                                    tracking-[-0.07rem]'
                            >
                                {item.testi_text.value}
                            </p>
                        )}

                        {/* ---- NAME + ROLE ---- */}
                        {item.testi_name && (
                            <>
                                <p
                                    className='mt-10 text-[#8c722d] text-lg lg:text-[2rem] tracking-[-0.07rem] md:text-xl font-semibold uppercase font-sans'
                                    style={item.testi_name.style}
                                >
                                    {item.testi_name.value}
                                </p>

                                {item.testi_name.testi_post && (
                                    <p className='text-sm md:text-base text-[#333] tracking-[-0.07rem] uppercase font-sans'>
                                        {item.testi_name.testi_post}
                                    </p>
                                )}
                            </>
                        )}
                    </div>
                ))}
            </div>
        </section>
    )
}
export default AboutTestimonial
