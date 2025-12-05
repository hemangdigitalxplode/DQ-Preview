/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { ValueProp } from '@/utils/type'
import React from 'react'

export interface AboutProps {
  renderAction: 'preview' | 'live' | string
  title: ValueProp
  content: ValueProp
  items?: any
  buttons?: any
  inlineEditor?: (
    event: React.MouseEvent<HTMLElement>,
    props: any,
    key: string,
  ) => void
}

type DefaultPropsType = Required<
  Omit<AboutProps, 'renderAction' | 'inlineEditor'>
> & {
  // keep inlineEditor optional
  inlineEditor?: AboutProps['inlineEditor']
}

const defaultProps: DefaultPropsType = {
  title: { value: 'Know Details About Our Company', style: {} },
  content: {
    value:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor eros. Donec vitae tortor lacus. Phasellus aliquam ante in maximus.',
    style: {},
  },
  inlineEditor: undefined,
  items: [
    {
      id: 0,
      title: {
        value: 'We are Creative Digital Agency Based in USA',
        style: {},
      },
      description: {
        value: `
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce condimentum sapien ac leo cursus dignissim. In ac lectus vel orci accumsan ultricies at in libero accumsan.</p>
        <p>Phasellus ex massa, facilisis ac vestibulum eget, ultrices quis nulla. Integer vitae magna lacus. Sed venenatis auctor dolor.</p>
        <p>Aliquam erat volutpat. Cras eu neque sed nisl varius sodales in a justo.</p>
      `,
        style: {},
      },
      images: [
        {
          value:
            'https://img.freepik.com/free-photo/group-people-working-together-project_23-2149304238.jpg',
          alt: 'Achievement Story',
          style: {},
        },
        {
          value:
            'https://img.freepik.com/free-photo/group-people-working-together-project_23-2149304238.jpg',
          alt: 'Achievement Story',
          style: {},
        },
      ],
    },
    {
      id: 1,
      title: { value: 'Web Development', style: {} },
      description: {
        value:
          'We build scalable, high-performing web applications with modern frameworks.',
        style: {},
      },
      images: [
        {
          value:
            'https://img.freepik.com/free-photo/group-people-working-together-project_23-2149304238.jpg',
          alt: 'Achievement Story',
          style: {},
        },
        {
          value:
            'https://img.freepik.com/free-photo/group-people-working-together-project_23-2149304238.jpg',
          alt: 'Achievement Story',
          style: {},
        },
      ],
    },
    {
      id: 2,
      title: { value: 'Web Development', style: {} },
      description: {
        value:
          'We build scalable, high-performing web applications with modern frameworks.',
        style: {},
      },
      images: [
        {
          value:
            'https://img.freepik.com/free-photo/group-people-working-together-project_23-2149304238.jpg',
          alt: 'Achievement Story',
          style: {},
        },
        {
          value:
            'https://img.freepik.com/free-photo/group-people-working-together-project_23-2149304238.jpg',
          alt: 'Achievement Story',
          style: {},
        },
      ],
    },
  ],
  buttons: [
    {
      value: 'Get Started',
      href: '/contact',
      variant: 'primary',
      style: {},
    },
    {
      value: 'How it Work',
      href: '/about',
      variant: 'secondary',
      style: {},
    },
  ],
}

const Contact: React.FC<AboutProps> = (props) => {
  const finalProps =
    props?.renderAction === 'preview'
      ? defaultProps
      : ({ ...defaultProps, ...(props ?? {}) } as DefaultPropsType)

  return (
    <>
      <section className='pt-28 pb-24 sm:pt-36 lg:pt-[170px] lg:pb-[120px] bg-[#111722] text-white'>
        <div className='px-4 container mx-auto'>
          <div className='max-w-5xl mx-auto'>
            <div className='relative text-center mb-10 pt-6 md:mb-20 lg:pt-16'>
              <span
                className='
                absolute top-0 left-1/2 -translate-x-1/2
                leading-none font-extrabold
                bg-linear-to-b from-[#4a6cf766]/40 to-[#4a6cf766]/0
                bg-clip-text text-transparent
                opacity-50 md:text-[95px] text-3xl
              '
              >
                Contact
              </span>

              <h2
                className='mb-5 text-3xl font-semibold sm:text-4xl md:text-[50px] md:leading-[60px]'
                onClick={
                  typeof finalProps.inlineEditor === 'function'
                    ? (e) => finalProps.inlineEditor!(e, finalProps, 'title')
                    : undefined
                }
                style={finalProps.title.style}
              >
                {finalProps.title.value}
              </h2>
              <p
                className='mt-3 text-[#79808a] max-w-2xl mx-auto'
                onClick={
                  typeof finalProps.inlineEditor === 'function'
                    ? (e) => finalProps.inlineEditor!(e, finalProps, 'content')
                    : undefined
                }
                style={finalProps.content.style}
              >
                {finalProps.content.value}
              </p>
            </div>
          </div>

          <div className='mx-auto max-w-[780px]'>
            <div>
              <div className='-mx-4 flex flex-wrap'>
                <div className='w-full px-4 sm:w-1/2'>
                  <div className='mb-12'>
                    <label
                      htmlFor='name'
                      className='md:mb-3 mb-1 block text-base'
                    >
                      Your Name
                    </label>
                    <input
                      type='text'
                      name='name'
                      id='name'
                      placeholder='Full Name'
                      className='placeholder:text-[#79808a]/40 focus:border-[#4a6cf7] border-[#79808a]/20 w-full border-b bg-transparent md:py-5 py-3 text-base font-medium outline-hidden'
                    />
                  </div>
                </div>

                <div className='w-full px-4 sm:w-1/2'>
                  <div className='mb-12'>
                    <label
                      htmlFor='email'
                      className='md:mb-3 mb-1 block text-base'
                    >
                      Email Address
                    </label>
                    <input
                      type='email'
                      name='email'
                      id='email'
                      placeholder='Email Address'
                      className='placeholder:text-[#79808a]/40 focus:border-[#4a6cf7] border-[#79808a]/20 w-full border-b bg-transparent md:py-5 py-3 text-base font-medium outline-hidden'
                    />
                  </div>
                </div>

                <div className='w-full px-4 sm:w-1/2'>
                  <div className='mb-12'>
                    <label
                      htmlFor='phone'
                      className='md:mb-3 mb-1 block text-base'
                    >
                      Phone (Optional)
                    </label>
                    <input
                      type='text'
                      name='phone'
                      id='phone'
                      placeholder='Phone Number'
                      className='placeholder:text-[#79808a]/40 focus:border-[#4a6cf7] border-[#79808a]/20 w-full border-b bg-transparent md:py-5 py-3 text-base font-medium outline-hidden'
                    />
                  </div>
                </div>

                <div className='w-full px-4 sm:w-1/2'>
                  <div className='mb-12'>
                    <label
                      htmlFor='subject'
                      className='md:mb-3 mb-1 block text-base'
                    >
                      Subject
                    </label>
                    <input
                      type='text'
                      name='subject'
                      id='subject'
                      placeholder='Type Subject'
                      className='placeholder:text-[#79808a]/40 focus:border-[#4a6cf7] border-[#79808a]/20 w-full border-b bg-transparent md:py-5 py-3 text-base font-medium outline-hidden'
                    />
                  </div>
                </div>

                <div className='w-full px-4'>
                  <div className='mb-10'>
                    <label
                      htmlFor='message'
                      className='md:mb-3 mb-1 block text-base'
                    >
                      Message
                    </label>
                    <textarea
                      rows={4}
                      name='message'
                      id='message'
                      placeholder='Type Message'
                      className='placeholder:text-[#79808a]/40 focus:border-[#4a6cf7] border-[#79808a]/20 w-full border-b bg-transparent md:py-5 py-3 text-base font-medium outline-hidden'
                    ></textarea>
                  </div>
                </div>

                <div className='w-full px-4'>
                  <div className='mb-12'>
                    <label
                      htmlFor='supportCheckbox'
                      className='flex cursor-pointer select-none text-[#79808a]'
                    >
                      <div className='relative'>
                        <input
                          type='checkbox'
                          id='supportCheckbox'
                          className='sr-only'
                        />
                        <div className='box mt-1 mr-4 flex h-5 w-5 items-center justify-center rounded-sm border'>
                          <span>
                            <svg
                              width='11'
                              height='8'
                              viewBox='0 0 11 8'
                              fill='#615fff'
                            >
                              <path
                                d='M10.0915 0.951972L10.0867 0.946075L10.0813 0.940568C9.90076 0.753564 9.61034 0.753146 9.42927 0.939309L4.16201 6.22962L1.58507 3.63469C1.40401 3.44841 1.11351 3.44879 0.932892 3.63584C0.755703 3.81933 0.755703 4.10875 0.932892 4.29224L0.932878 4.29225L0.934851 4.29424L3.58046 6.95832C3.73676 7.11955 3.94983 7.2 4.1473 7.2C4.36196 7.2 4.55963 7.11773 4.71406 6.9584L10.0468 1.60234C10.2436 1.4199 10.2421 1.1339 10.0915 0.951972Z'
                                strokeWidth='0.4'
                              ></path>
                            </svg>
                          </span>
                        </div>
                      </div>
                      I have read the terms of the Service &amp; I accept
                      Privacy Policy
                    </label>
                  </div>
                </div>

                <div className='w-full px-4'>
                  <button
                    className='bg-[#4a6cf7] font-heading hover:bg-[#4a6cf7]/90 flex w-full items-center justify-center rounded-sm px-8 py-3.5 text-base text-white cursor-pointer'
                    onClick={
                      typeof finalProps.inlineEditor === 'function'
                        ? (e) =>
                            finalProps.inlineEditor!(
                              e,
                              finalProps,
                              `buttons[${0}].label`,
                            )
                        : undefined
                    }
                    style={finalProps.buttons[0].style}
                  >
                    {finalProps.buttons[0].label}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
