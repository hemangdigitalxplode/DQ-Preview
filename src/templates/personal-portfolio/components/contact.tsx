'use client'

import React from 'react'
import { ValueProp } from '@/utils/type'

/* --------------------------------
 * Types — YOUR strategy
 * -------------------------------- */

type ContactDetails = {
  phone?: ValueProp
  email?: ValueProp
  address?: ValueProp
  hours?: ValueProp
}

type Placeholders = {
  name: ValueProp
  company: ValueProp
  email: ValueProp
  phone: ValueProp
  message: ValueProp
}

export interface ContactProps {
  renderAction?: 'preview' | 'live' | string
  eyebrow: ValueProp // small label above heading (e.g., "Contact With Me")
  heading: ValueProp // main title (e.g., "Have a Project in Mind?")
  subText?: ValueProp // supporting paragraph under the title
  placeholders: Placeholders // input/textarea placeholders
  submit: ValueProp // button label
  details?: ContactDetails // optional contact info block (not shown by default UI)
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<Omit<ContactProps, 'renderAction' | 'details'>> & {
  details?: ContactDetails
} = {
  eyebrow: { value: 'Contact With Me', style: {} },
  heading: { value: 'Have a Project in Mind?', style: {} },
  subText: {
    value:
      'There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form.',
    style: {},
  },
  placeholders: {
    name: { value: 'Enter your name', style: {} },
    company: { value: 'Company (Optional)', style: {} },
    email: { value: 'Enter your email', style: {} },
    phone: { value: 'Phone number', style: {} },
    message: { value: 'Tell me about your project', style: {} },
  },
  submit: { value: 'Contact Me', style: {} },
  details: {
    phone: { value: '+91 98765 43210', style: {} },
    email: { value: 'hello@example.com', style: {} },
    address: { value: 'Koramangala, Bengaluru, India', style: {} },
    hours: { value: 'Mon–Sun: 11:00 AM – 11:00 PM', style: {} },
  },
}

/* --------------------------------
 * Component — preview/live toggle (your pattern)
 * -------------------------------- */
const Contact: React.FC<ContactProps> = (props) => {
  const p =
    props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

  return (
    <>
      <section className='py-20 bg-white'>
        <div className='max-w-4xl mx-auto px-6 text-center'>
          {/* Header */}
          <p className='text-indigo-500 font-medium' style={p.eyebrow.style}>
            {p.eyebrow.value}
          </p>

          <h2
            className='mt-3 text-4xl md:text-5xl font-extrabold text-slate-900'
            style={p.heading.style}
          >
            {p.heading.value}
          </h2>

          {p.subText?.value && (
            <p
              className='mt-4 text-slate-500 max-w-2xl mx-auto'
              style={p.subText.style}
            >
              {p.subText.value}
            </p>
          )}

          {/* Form */}
          <form className='mt-12 grid grid-cols-1 md:grid-cols-2 gap-6'>
            <input
              type='text'
              placeholder={p.placeholders.name.value}
              className='w-full bg-slate-100 border border-transparent rounded-md px-4 py-4 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition'
              style={p.placeholders.name.style}
              name='name'
            />

            <input
              type='text'
              placeholder={p.placeholders.company.value}
              className='w-full bg-slate-100 border border-transparent rounded-md px-4 py-4 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition'
              style={p.placeholders.company.style}
              name='company'
            />

            <input
              type='email'
              placeholder={p.placeholders.email.value}
              className='w-full bg-slate-100 border border-transparent rounded-md px-4 py-4 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition'
              style={p.placeholders.email.style}
              name='email'
            />

            <input
              type='tel'
              placeholder={p.placeholders.phone.value}
              className='w-full bg-slate-100 border border-transparent rounded-md px-4 py-4 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition'
              style={p.placeholders.phone.style}
              name='phone'
            />

            <textarea
              rows={6}
              placeholder={p.placeholders.message.value}
              className='md:col-span-2 w-full bg-slate-100 border border-transparent rounded-md px-4 py-4 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition'
              style={p.placeholders.message.style}
              name='message'
            />

            <div className='md:col-span-2 flex justify-center'>
              <button
                type='submit'
                className='inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-full transition'
                style={p.submit.style}
              >
                {p.submit.value}
              </button>
            </div>
          </form>

          {/* Optional: Contact details block (render if provided) */}
          {(p.details?.phone?.value ||
            p.details?.email?.value ||
            p.details?.address?.value ||
            p.details?.hours?.value) && (
            <div className='mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 text-left'>
              {p.details?.phone?.value && (
                <div className='p-4 rounded-lg bg-slate-50'>
                  <p className='text-xs uppercase tracking-wide text-slate-500 mb-1'>
                    Phone
                  </p>
                  <p style={p.details.phone.style}>{p.details.phone.value}</p>
                </div>
              )}
              {p.details?.email?.value && (
                <div className='p-4 rounded-lg bg-slate-50'>
                  <p className='text-xs uppercase tracking-wide text-slate-500 mb-1'>
                    Email
                  </p>
                  <p style={p.details.email.style}>{p.details.email.value}</p>
                </div>
              )}
              {p.details?.address?.value && (
                <div className='p-4 rounded-lg bg-slate-50 md:col-span-2'>
                  <p className='text-xs uppercase tracking-wide text-slate-500 mb-1'>
                    Address
                  </p>
                  <p style={p.details.address.style}>
                    {p.details.address.value}
                  </p>
                </div>
              )}
              {p.details?.hours?.value && (
                <div className='p-4 rounded-lg bg-slate-50 md:col-span-2'>
                  <p className='text-xs uppercase tracking-wide text-slate-500 mb-1'>
                    Hours
                  </p>
                  <p style={p.details.hours.style}>{p.details.hours.value}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default Contact
