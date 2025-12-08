/* eslint-disable prettier/prettier */
/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable prettier/prettier */
/* eslint-disable jsx-quotes */
/* eslint-disable prettier/prettier */
import React from 'react'
import { ValueProp } from '@/utils/type'
import '@fortawesome/fontawesome-free/css/all.min.css'

export interface ContactProps {
    renderAction?: 'preview' | 'live' | string;

    eyebrow: ValueProp;
    heading: ValueProp;
    subText: ValueProp;

    placeholders: {
        name: ValueProp;
        company: ValueProp;
        email: ValueProp;
        phone: ValueProp;
        message: ValueProp;
    };

    breadcrumb: {
        title: ValueProp;
        home: ValueProp;
        current: ValueProp;
    }
    submit: ValueProp;

    details: {
        phone: ValueProp;
        email: ValueProp;
        address: ValueProp;
    };
}

const defaultProps: Required<Omit<ContactProps, 'renderAction'>> = {
    eyebrow: { value: 'GET IN TOUCH', style: {} },
    heading: { value: 'Connect With Our Jewelry Experts', style: {} },
    subText: { value: 'Mattis eget eget nec neque lorem diam. Erat arcu ut platea vitae nunc in. Et non facilisis feugiat accumsan nibh cursus varius ut.', style: {} },

    placeholders: {
        name: { value: 'Enter your name', style: {} },
        company: { value: 'Enter your company', style: {} },
        email: { value: 'Enter your email', style: {} },
        phone: { value: 'Enter your phone number', style: {} },
        message: { value: 'Write your message…', style: {} },
    },

    breadcrumb: {
        title: { value: 'CONTACT US', style: {} },
        home: { value: 'HOME', style: {} },
        current: { value: 'CONTACT US', style: {} }
    },
    submit: { value: 'Send Message', style: {} },

    details: {
        phone: { value: '+1 (212) 555-8741', style: {} },
        email: { value: 'hi@adornix.com', style: {} },
        address: { value: '@adornixjewels', style: {} }
    },
}

const Contact: React.FC<ContactProps> = (props) => {
    const finalProps = props?.renderAction === 'preview' ? defaultProps : (props ?? {})

    return (
        <>

            {/* ---------------- BREADCRUMB SECTION ---------------- */}
            <div className="bg-[#d4cfc7] py-10">
                <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">

                    <h1 className="uppercase text-xl font-sans font-medium">
                        {finalProps.breadcrumb.title.value}
                    </h1>

                    <nav className="text-sm text-gray-700 flex gap-2">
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

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    {/* ------------------- TOP TEXT ------------------- */}
                    <p className="font-sans uppercase text-center text-sm font-normal text-[#8c722d] tracking-wider uppercase">{finalProps.eyebrow?.value}</p>
                    <h2 className="font-sans uppercase text-center text-3xl md:text-5 xl font-normal mt-2 uppercase">{finalProps.heading?.value}</h2>
                    <p className="font-sans text-center text-gray-700 mt-3 max-w-2xl mx-auto leading-relaxed">{finalProps.subText?.value}</p>

                    {/* ---------------- CONTACT ROW ---------------- */}
                    <div className="font-sans uppercase flex justify-center gap-9 mt-10 text-lg md:text-xl font-normal">
                        <span className="flex items-center gap-2 text-3xl">
                            <i className="text-[#8c722d] fa fa-phone" aria-hidden="true"></i> {finalProps.details.phone?.value}
                        </span>
                        <span className="flex items-center gap-2 text-3xl ">
                            <i className="text-[#8c722d] fa fa-envelope" aria-hidden="true"></i> {finalProps.details.email?.value}
                        </span>
                        <span className="flex items-center gap-2 text-3xl ">
                            <i className=" text-[#8c722d] fab fa-instagram"></i> {finalProps.details.address?.value}
                        </span>
                    </div>

                    {/* ---------------- FORM ---------------- */}
                    <form className="bg-[#d4c8bb] p-10 mt-12 rounded-md" method="post" action={'#'}>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <input className="w-full px-4 py-3 border border-[#c5b7a9] bg-transparent outline-none" placeholder={finalProps.placeholders.name?.value} />
                            <input className="w-full px-4 py-3 border border-[#c5b7a9] bg-transparent outline-none" placeholder={finalProps.placeholders.company?.value} />
                            <input className="w-full px-4 py-3 border border-[#c5b7a9] bg-transparent outline-none" placeholder={finalProps.placeholders.email?.value} />
                            <input className="w-full px-4 py-3 border border-[#c5b7a9] bg-transparent outline-none col-span-1 md:col-span-3" placeholder={finalProps.placeholders.phone?.value} />
                        </div>

                        <textarea
                            rows={5}
                            className="w-full px-4 py-3 border border-[#c5b7a9] bg-transparent outline-none mt-6"
                            placeholder={finalProps.placeholders.message?.value}
                        ></textarea>

                        <button className="w-full mt-6 py-4 bg-[#8c722d] text-white rounded-full font-normal cursor-pointer">{finalProps.submit?.value}</button>
                    </form>
                </div>
            </section>

        </>
    )
}

export default Contact
