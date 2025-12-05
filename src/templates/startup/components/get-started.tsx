'use client'

import React from 'react'

interface StyleObject {
  [key: string]: string | number | undefined
}

export interface ValueProp<T = string> {
  value: T
  style?: StyleObject
}

export interface GetStartedProps {
  renderAction?: 'preview' | 'live' | string
  title?: ValueProp
  content?: ValueProp
  email?: ValueProp
  inlineEditor?: (
    event: React.MouseEvent<HTMLElement>,
    props: GetStartedProps,
    key: string,
  ) => void
}

type DefaultPropsType = Required<
  Omit<GetStartedProps, 'renderAction' | 'inlineEditor'>
> & {
  // keep inlineEditor optional
  inlineEditor?: GetStartedProps['inlineEditor']
}
const defaultProps: DefaultPropsType = {
  title: {
    value: 'Need Any Help? Say hello',
    style: {},
  },
  content: {
    value:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit Donec vitae tortor aliquam ante.',
    style: {},
  },
  email: { value: 'info@gostartup.com', style: {} },
  inlineEditor: undefined,
}

/* ---------------------------
 * Component
 * --------------------------- */
const GetStarted: React.FC<GetStartedProps> = (props) => {
  const isPreview = props?.renderAction === 'preview'
  const final: GetStartedProps = isPreview
    ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (defaultProps as any)
    : (props ?? {})

  return (
    <>
      <section className='bg-[#111722] text-white'>
        <div className='max-w-[1320px] mx-auto'>
          <div className='relative overflow-hidden bg-cover bg-center '>
            <div className='absolute top-0 left-0 -z-10 h-full w-full bg-cover bg-center' />
            <div className='absolute bottom-0 top-0 left-1/2 sz-10 -translate-x-1/2'>
              <svg
                width='1215'
                height='259'
                viewBox='0 0 1215 259'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
                aria-hidden
                className='h-full'
              >
                <g opacity='0.6' filter='url(#filter0_f_63_363)'>
                  <rect
                    x='450'
                    y='189'
                    width='315'
                    height='378'
                    fill='url(#paint0_linear_63_363)'
                  />
                </g>
                <defs>
                  <filter
                    id='filter0_f_63_363'
                    x='0'
                    y='-261'
                    width='1215'
                    height='1278'
                    filterUnits='userSpaceOnUse'
                    colorInterpolationFilters='sRGB'
                  >
                    <feFlood floodOpacity='0' result='BackgroundImageFix' />
                    <feBlend
                      mode='normal'
                      in='SourceGraphic'
                      in2='BackgroundImageFix'
                      result='shape'
                    />
                    <feGaussianBlur
                      stdDeviation='225'
                      result='effect1_foregroundBlur_63_363'
                    />
                  </filter>

                  <linearGradient
                    id='paint0_linear_63_363'
                    x1='420.718'
                    y1='263.543'
                    x2='585.338'
                    y2='628.947'
                    gradientUnits='userSpaceOnUse'
                  >
                    <stop stopColor='#ABBCFF' />
                    <stop offset='0.859375' stopColor='#4A6CF7' />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className='flex flex-wrap items-center py-14 z-10 relative'>
              <div className='w-full px-4 lg:w-1/2'>
                <div className='relative max-w-[500px] pt-6 mb-5 lg:pt-16'>
                  <span
                    className='
                      absolute top-0 left-0
                      leading-none font-extrabold
                      bg-linear-to-b from-[#4a6cf766]/40 to-[#4a6cf766]/0
                      bg-clip-text text-transparent
                      opacity-50 md:text-[95px] text-3xl
                    '
                  >
                    SUPPORT
                  </span>
                  <h2
                    className='font-heading text-dark mb-5 text-3xl font-semibold sm:text-4xl md:text-[50px] md:leading-[60px] dark:text-white'
                    style={final.title?.style}
                    onClick={
                      typeof final.inlineEditor === 'function'
                        ? (e) => final.inlineEditor!(e, final, 'title')
                        : undefined
                    }
                  >
                    {final.title?.value}
                  </h2>
                  <p
                    className='text-[#79808a] text-base'
                    style={final.content?.style}
                    onClick={
                      typeof final.inlineEditor === 'function'
                        ? (e) => final.inlineEditor!(e, final, 'content')
                        : undefined
                    }
                  >
                    {final.content?.value}
                  </p>
                </div>
              </div>

              <div className='w-full px-4 lg:w-1/2'>
                <div className='wow fadeInUp flex items-center'>
                  <span className='mr-10 h-1 w-full max-w-[200px] bg-white'></span>
                  <a
                    href='mailto:info@gostartup.com'
                    className='font-heading text-dark text-xl md:text-3xl lg:text-xl xl:text-3xl dark:text-white'
                    style={final.email?.style}
                    onClick={
                      typeof final.inlineEditor === 'function'
                        ? (e) => final.inlineEditor!(e, final, 'email')
                        : undefined
                    }
                  >
                    {final.email?.value}
                  </a>
                </div>
              </div>
            </div>

            {/* <div className="md:flex items-center justify-between">
              <div className="relative max-w-[500px] mb-5 lg:mb-0">
                <h2
                  className="font-heading text-white mb-5 text-3xl font-semibold sm:text-4xl md:text-[50px] md:leading-[60px]"
                  style={final.title?.style}
                >
                  {final.title?.value}sss
                </h2>
                <p
                  className="text-slate-400 text-base"
                  style={final.content?.style}
                >
                  {final.content?.value}
                </p>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="flex items-center" data-wow-delay=".2s">
                  <span className="bg-white mr-10 h-1 w-full max-w-[200px]"></span>
                  <a
                    href="mailto:info@gostartup.com"
                    className="font-heading text-white text-xl md:text-3xl lg:text-xl xl:text-3xl"
                    style={final.email?.style}
                  >
                    {final.email?.value}
                  </a>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* <section>
        <div className="px-4 max-w-[1320px] mx-auto">
          <div
            className="drop-shadow-light relative overflow-hidden bg-cover bg-center px-10 py-[60px] sm:px-[70px] dark:drop-shadow-none"
          >
            <div className="bg-noise-pattern absolute top-0 left-0 -z-10 h-full w-full bg-cover bg-center opacity-10 dark:opacity-40"></div>

            <div className="absolute bottom-0 left-1/2 -z-10 -translate-x-1/2">
              <svg width="1215" height="259" viewBox="0 0 1215 259" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g opacity="0.6" filter="url(#filter0_f_63_363)">
                  <rect x="450" y="189" width="315" height="378" fill="url(#paint0_linear_63_363)"></rect>
                </g>
                <defs>
                  <filter id="filter0_f_63_363" x="0" y="-261" width="1215" height="1278" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                    <feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood>
                    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
                    <feGaussianBlur stdDeviation="225" result="effect1_foregroundBlur_63_363"></feGaussianBlur>
                  </filter>
                  <linearGradient id="paint0_linear_63_363" x1="420.718" y1="263.543" x2="585.338" y2="628.947" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#ABBCFF"></stop>
                    <stop offset="0.859375" stop-color="#4A6CF7"></stop>
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="md:flex items-center justify-between">
              <div className="relative max-w-[500px] mb-5 lg:mb-0">
                <h2
                  className="font-heading text-white mb-5 text-3xl font-semibold sm:text-4xl md:text-[50px] md:leading-[60px]"
                  style={final.title?.style}
                >
                  {final.title?.value}
                </h2>
                <p
                  className="text-slate-400 text-base"
                  style={final.content?.style}
                >
                  {final.content?.value}
                </p>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="flex items-center" data-wow-delay=".2s">
                  <span className="bg-white mr-10 h-1 w-full max-w-[200px]"></span>
                  <a
                    href="mailto:info@gostartup.com"
                    className="font-heading text-white text-xl md:text-3xl lg:text-xl xl:text-3xl"
                    style={final.email?.style}
                  >
                    {final.email?.value}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* <section style={styles.section} aria-labelledby='get-started-heading'>
        <div style={styles.container}>
          <div style={styles.card}>
            <div style={styles.left}>
              <h2 style={titleStyle}>{titleVP.value}</h2>

              {contentVP.value ? (
                <p style={contentStyle}>{contentVP.value}</p>
              ) : null}
            </div>

            <div style={styles.ctaWrap}>
              {typeof onCta === 'function' ? (
                <button
                  type='button'
                  onClick={handleClick}
                  aria-label={ctaVP.value}
                  style={ctaStyle}
                >
                  {ctaVP.value}
                </button>
              ) : (
                <Link href={ctaHref} aria-label={ctaVP.value} style={ctaStyle}>
                  {ctaVP.value}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section> */}
    </>
  )
}

export default GetStarted
