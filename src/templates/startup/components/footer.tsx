'use client'

import React from 'react'

/* --------------------------------
 * Type Definitions
 * -------------------------------- */

interface StyleObject {
  [key: string]: string | number | undefined
}

export interface ValueProp<T = string> {
  value?: T
  style?: StyleObject
  alt?: string
  href?: string
}

export interface LinkItem {
  label: string
  href: string
  style?: StyleObject
}

export interface ContactDetails {
  email?: ValueProp<string> | string
  phone?: ValueProp
  address?: ValueProp<string> | string
}

export interface Socials {
  items?: string[] // e.g. ['facebook','twitter']
  style?: StyleObject
}

interface SocialLink {
  href: string
  label: string
  style: StyleObject
}

export interface FooterProps {
  renderAction?: 'preview' | 'live' | string
  links?: LinkItem[]
  socials?: Socials | string[]
  copyRight?: ValueProp
  socialLinks?: SocialLink[] // map name -> url
  showContact?: boolean // when false, contact block is hidden
  showSocials?: boolean
  brandTitle: ValueProp
  brandText: ValueProp
  image: ValueProp
  email?: ValueProp
  phone?: ValueProp
  address?: ValueProp
  inlineEditor?: (
    event: React.MouseEvent<HTMLElement>,
    props: FooterProps,
    key: string,
  ) => void
}

type DefaultPropsType = Required<
  Omit<FooterProps, 'renderAction' | 'inlineEditor'>
> & {
  // keep inlineEditor optional
  inlineEditor?: FooterProps['inlineEditor']
}

const defaultProps: DefaultPropsType = {
  links: [
    { label: 'Home', href: '/template1/home', style: {} },
    { label: 'About', href: '/template1/about', style: {} },
    { label: 'Services', href: '/template1/services', style: {} },
    { label: 'Contact', href: '/template1/contact', style: {} },
  ],
  email: { href: 'hello@swaadrestaurant.com', style: {} },
  phone: { href: '+91 98765 43210', style: {} },
  address: { href: 'Koramangala, Bengaluru, India', style: {} },
  image: {
    value:
      'https://img.freepik.com/free-photo/group-people-working-together-project_23-2149304238.jpg',
    alt: 'Achievement Story',
    style: {},
  },
  socials: { items: ['facebook', 'instagram', 'twitter'], style: {} },
  copyRight: {
    value: '© 2025 Swaad Restaurant. All rights reserved.',
    style: {},
  },
  brandTitle: { value: 'hello@swaadrestaurant.com', style: {} },
  brandText: {
    value: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    style: {},
  },
  socialLinks: [
    {
      href: '',
      label: 'facebook',
      style: {},
    },
    {
      href: '',
      label: 'instagram',
      style: {},
    },
    {
      href: '',
      label: 'twitter',
      style: {},
    },
  ],
  showContact: true,
  showSocials: true,
  inlineEditor: undefined,
}

const svgIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case 'facebook':
    case 'fb':
      return (
        <svg
          width='24'
          height='24'
          viewBox='0 0 24 24'
          className='fill-current'
        >
          <path d='M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z'></path>
        </svg>
      )
    case 'twitter':
    case 'x':
      return (
        <svg
          width='22'
          height='22'
          viewBox='0 0 22 22'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            fillRule='evenodd'
            clipRule='evenodd'
            d='M13.9831 19.25L9.82094 13.3176L4.61058 19.25H2.40625L8.843 11.9233L2.40625 2.75H8.06572L11.9884 8.34127L16.9034 2.75H19.1077L12.9697 9.73737L19.6425 19.25H13.9831ZM16.4378 17.5775H14.9538L5.56249 4.42252H7.04674L10.808 9.6899L11.4584 10.6039L16.4378 17.5775Z'
            fill='currentColor'
          ></path>
        </svg>
      )
    case 'instagram':
    case 'ig':
      return (
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='22'
          height='22'
          viewBox='0 0 512 512'
          fill='currentColor'
          aria-hidden='true'
          role='img'
        >
          <g>
            <path d='M510.95 150.5c-1.2-27.2-5.598-45.898-11.9-62.102-6.5-17.199-16.5-32.597-29.6-45.398-12.802-13-28.302-23.102-45.302-29.5-16.296-6.3-34.898-10.7-62.097-11.898C334.648.3 325.949 0 256.449 0s-78.199.3-105.5 1.5c-27.199 1.2-45.898 5.602-62.097 11.898-17.204 6.5-32.602 16.5-45.403 29.602-13 12.8-23.097 28.3-29.5 45.3-6.3 16.302-10.699 34.9-11.898 62.098C.75 177.801.449 186.5.449 256s.301 78.2 1.5 105.5c1.2 27.2 5.602 45.898 11.903 62.102 6.5 17.199 16.597 32.597 29.597 45.398 12.801 13 28.301 23.102 45.301 29.5 16.3 6.3 34.898 10.7 62.102 11.898 27.296 1.204 36 1.5 105.5 1.5s78.199-.296 105.5-1.5c27.199-1.199 45.898-5.597 62.097-11.898a130.934 130.934 0 0 0 74.903-74.898c6.296-16.301 10.699-34.903 11.898-62.102 1.2-27.3 1.5-36 1.5-105.5s-.102-78.2-1.3-105.5zm-46.098 209c-1.102 25-5.301 38.5-8.801 47.5-8.602 22.3-26.301 40-48.602 48.602-9 3.5-22.597 7.699-47.5 8.796-27 1.204-35.097 1.5-103.398 1.5s-76.5-.296-103.403-1.5c-25-1.097-38.5-5.296-47.5-8.796C94.551 451.5 84.45 445 76.25 436.5c-8.5-8.3-15-18.3-19.102-29.398-3.5-9-7.699-22.602-8.796-47.5-1.204-27-1.5-35.102-1.5-103.403s.296-76.5 1.5-103.398c1.097-25 5.296-38.5 8.796-47.5C61.25 94.199 67.75 84.1 76.352 75.898c8.296-8.5 18.296-15 29.398-19.097 9-3.5 22.602-7.7 47.5-8.801 27-1.2 35.102-1.5 103.398-1.5 68.403 0 76.5.3 103.403 1.5 25 1.102 38.5 5.3 47.5 8.8 11.097 4.098 21.199 10.598 29.398 19.098 8.5 8.301 15 18.301 19.102 29.403 3.5 9 7.699 22.597 8.8 47.5 1.2 27 1.5 35.097 1.5 103.398s-.3 76.301-1.5 103.301z' />
            <path d='M256.45 124.5c-72.598 0-131.5 58.898-131.5 131.5s58.902 131.5 131.5 131.5c72.6 0 131.5-58.898 131.5-131.5s-58.9-131.5-131.5-131.5zm0 216.8c-47.098 0-85.302-38.198-85.302-85.3s38.204-85.3 85.301-85.3c47.102 0 85.301 38.198 85.301 85.3s-38.2 85.3-85.3 85.3zM423.852 119.3c0 16.954-13.747 30.7-30.704 30.7-16.953 0-30.699-13.746-30.699-30.7 0-16.956 13.746-30.698 30.7-30.698 16.956 0 30.703 13.742 30.703 30.699z' />
          </g>
        </svg>
      )
    case 'linkedin':
    case 'in':
      return (
        <svg
          width='24'
          height='24'
          viewBox='0 0 24 24'
          className='fill-current'
        >
          <path d='M6.93994 5.00002C6.93968 5.53046 6.72871 6.03906 6.35345 6.41394C5.97819 6.78883 5.46938 6.99929 4.93894 6.99902C4.40851 6.99876 3.89991 6.78779 3.52502 6.41253C3.15014 6.03727 2.93968 5.52846 2.93994 4.99802C2.94021 4.46759 3.15117 3.95899 3.52644 3.5841C3.9017 3.20922 4.41051 2.99876 4.94094 2.99902C5.47137 2.99929 5.97998 3.21026 6.35486 3.58552C6.72975 3.96078 6.94021 4.46959 6.93994 5.00002ZM6.99994 8.48002H2.99994V21H6.99994V8.48002ZM13.3199 8.48002H9.33994V21H13.2799V14.43C13.2799 10.77 18.0499 10.43 18.0499 14.43V21H21.9999V13.07C21.9999 6.90002 14.9399 7.13002 13.2799 10.16L13.3199 8.48002Z'></path>
        </svg>
      )
    default:
      return null
  }
}

/* --------------------------------
 * Component
 * -------------------------------- */

const Footer: React.FC<FooterProps> = (props) => {
  const final = props?.renderAction === 'preview' ? defaultProps : (props ?? {})

  return (
    <>
      <footer className='bg-[#111722] text-white pt-14 sm:pt-20 lg:pt-[130px]'>
        <div className='px-4 max-w-[1320px] mx-auto'>
          <div className='-mx-4 flex flex-wrap'>
            <div className='w-full px-4 sm:w-1/2 md:w-5/12 lg:w-3/12 xl:w-4/12'>
              <div className='mb-20 max-w-[330px]'>
                <a href='index.html' className='mb-6 inline-block'>
                  <img
                    src={final.image.value}
                    alt='logo dark'
                    className='h-[50px]'
                    onClick={
                      typeof final.inlineEditor === 'function'
                        ? (e) => final.inlineEditor!(e, final, 'image')
                        : undefined
                    }
                  />
                </a>

                <p
                  className='text-[#79808a] mb-10 text-base'
                  style={final.brandText?.style}
                  onClick={
                    typeof final.inlineEditor === 'function'
                      ? (e) => final.inlineEditor!(e, final, 'brandText')
                      : undefined
                  }
                >
                  {final.brandText?.value}
                </p>

                <div className='flex items-center space-x-5'>
                  {final.socialLinks &&
                    final.socialLinks.map((s, i) => {
                      return (
                        <a
                          key={i}
                          href={s.href}
                          aria-label='social-link'
                          className='text-[#79808a] hover:text-[#4a6cf7]'
                          onClick={
                            typeof final.inlineEditor === 'function'
                              ? (e) =>
                                  final.inlineEditor!(e, final, 'brandText')
                              : undefined
                          }
                        >
                          {svgIcon(s.label)}
                        </a>
                      )
                    })}
                </div>
              </div>
            </div>

            <div className='w-full px-4 sm:w-1/2 md:w-5/12 lg:w-3/12 xl:w-4/12'>
              <div className='mb-20'>
                <h3 className='text-white mb-9 text-2xl font-medium'>
                  Get in touch
                </h3>

                <div className='space-y-7'>
                  {final.phone ? (
                    <div style={final?.phone?.style || {}}>
                      <p className='text-[#79808a] text-base'>
                        Toll Free Customer Care
                      </p>
                      <a
                        href={`tel:${final.phone.href}`}
                        className='text-white hover:text-[#4a6cf7] text-base'
                        onClick={
                          typeof final.inlineEditor === 'function'
                            ? (e) => final.inlineEditor!(e, final, 'phone')
                            : undefined
                        }
                      >
                        {final.phone.href || ''}
                      </a>
                    </div>
                  ) : null}
                  {final.email ? (
                    <div>
                      <p className='text-white text-base'>Need live support?</p>
                      <a
                        href={`mailto:${final.email.href?.replace(/mailto:/g, '')}`}
                        className='text-[#79808a] hover:text-[#4a6cf7] text-base'
                        onClick={
                          typeof final.inlineEditor === 'function'
                            ? (e) => final.inlineEditor!(e, final, 'email')
                            : undefined
                        }
                      >
                        {final.email.href?.replace(/mailto:/g, '')}
                      </a>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>

            <div className='w-full px-4 sm:w-1/2 md:w-5/12 lg:w-5/12 xl:w-3/12'>
              <div className='mb-20'>
                <h3 className='text-white mb-9 text-2xl font-medium'>
                  Newsletter
                </h3>
                <p className='text-[#79808a] mb-6 text-base'>
                  Subscribe to receive future updates
                </p>

                <form className='relative' action='#' method='post'>
                  <input
                    type='email'
                    name='email'
                    id='email'
                    aria-label='Email address'
                    placeholder='Email address'
                    className='placeholder:text-slate-400/40 text-white focus:border-primary w-full rounded-sm border py-3 pr-12 pl-5 text-base outline-none border-transparent bg-[#2C3443]'
                    required
                  />
                  <button
                    type='submit'
                    className='group absolute top-0 right-0 flex h-full w-12 items-center border-black justify-center border-l transition-colors duration-300 cursor-pointer'
                  >
                    <svg
                      width='20'
                      height='20'
                      viewBox='0 0 20 20'
                      className='fill-current transition-all duration-300 group-hover:translate-x-0.5 text-slate-400'
                      aria-hidden='true'
                    >
                      <path d='M3.1175 1.17367L18.5025 9.63533C18.5678 9.6713 18.6223 9.72414 18.6602 9.78834C18.6982 9.85255 18.7182 9.92576 18.7182 10.0003C18.7182 10.0749 18.6982 10.1481 18.6602 10.2123C18.6223 10.2765 18.5678 10.3294 18.5025 10.3653L3.1175 18.827C3.05406 18.8619 2.98262 18.8797 2.91023 18.8785C2.83783 18.8774 2.76698 18.8575 2.70465 18.8206C2.64232 18.7838 2.59066 18.7313 2.55478 18.6684C2.51889 18.6056 2.50001 18.5344 2.5 18.462V1.53867C2.50001 1.46626 2.51889 1.39511 2.55478 1.33222C2.59066 1.26934 2.64232 1.21689 2.70465 1.18005C2.76698 1.1432 2.83783 1.12324 2.91023 1.12212C2.98262 1.121 3.05406 1.13877 3.1175 1.17367ZM4.16667 10.8337V16.3478L15.7083 10.0003L4.16667 3.65283V9.167H8.33333V10.8337H4.16667Z' />
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className='md:border-t border-[#2E333D]'>
            <div className='-mx-4 flex flex-wrap py-5 md:py-7'>
              <div className='w-full px-4 md:w-1/2 lg:w-1/3'>
                <div className='md:mb-0 mb-5 md:border-0 md:pb-0 border-[#2E333D] border-b pb-5'>
                  <p
                    className='text-[#79808a] text-center text-base lg:text-start'
                    style={final.copyRight?.style}
                    onClick={
                      typeof final.inlineEditor === 'function'
                        ? (e) => final.inlineEditor!(e, final, 'copyRight')
                        : undefined
                    }
                  >
                    {final.copyRight?.value}
                  </p>
                </div>
              </div>

              <div className='w-full px-4 md:w-1/2 lg:w-2/3'>
                <div className='flex items-center justify-center space-x-5 md:mb-0 md:justify-end '>
                  <a
                    href='#'
                    className='text-[#79808a] hover:text-[#4a6cf7] text-base'
                  >
                    English
                  </a>
                  <a
                    href='#'
                    className='text-[#79808a] hover:text-[#4a6cf7] text-base'
                  >
                    Privacy Policy
                  </a>
                  <a
                    href='#'
                    className='text-[#79808a] hover:text-[#4a6cf7] text-base'
                  >
                    Support
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
