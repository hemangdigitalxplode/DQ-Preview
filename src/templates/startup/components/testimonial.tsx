import React from 'react'

/* --------------------------------
 * Type Definitions
 * -------------------------------- */

type StyleObject = Record<string, string | number | undefined>

interface ValueProp<T = string> {
  value: T
  style?: StyleObject
  alt?: string
}

interface SocialLink {
  href?: string
  icon?: string // SVG string
}

interface TestimonialItem {
  name?: ValueProp
  message?: ValueProp
  image?: ValueProp
  role?: ValueProp
  socials?: SocialLink[]
}

export interface TestimonialProps {
  renderAction?: 'preview' | 'live' | string
  title?: ValueProp
  subTitle?: ValueProp
  items?: TestimonialItem[]
  inlineEditor?: (
    event: React.MouseEvent<HTMLElement>,
    props: TestimonialProps,
    key: string,
  ) => void
}

type DefaultPropsType = Required<
  Omit<TestimonialProps, 'renderAction' | 'inlineEditor'>
> & {
  // keep inlineEditor optional
  inlineEditor?: TestimonialProps['inlineEditor']
}

const defaultProps: DefaultPropsType = {
  title: { value: 'What Our Clients Say About Us', style: {} },
  subTitle: {
    value:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor eros. Donec vitae tortor lacus. Phasellus aliquam ante in maximus.',
    style: {},
  },
  items: [
    {
      name: { value: 'Deniyal Shifer', style: {} },
      role: { value: 'Founder @democompany.', style: {} },
      message: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce condimentum sapien ac leo cursus dignissim. In ac lectus vel orci accumsan ultricies at in libero accumsan Lorem Ipsum has been the industrys standard',
        style: {},
      },
      image: {
        value:
          'https://img.freepik.com/free-photo/front-view-smiley-woman-radio-studio-with-microphone_23-2148808787.jpg',
        alt: 'Radhika',
        style: {},
      },
      socials: [
        {
          href: '#',
          icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 10-11.5 9.87v-6.99H8v-2.88h2.5V9.41c0-2.46 1.46-3.82 3.7-3.82 1.07 0 2.19.19 2.19.19v2.4h-1.23c-1.21 0-1.59.75-1.59 1.52v1.82H18l-.4 2.88h-2.5v6.99A10 10 0 0022 12z"/></svg>',
        },
      ],
    },
  ],
  inlineEditor: undefined,
}

/* --------------------------------
 * Helpers
 * -------------------------------- */

function extractValue<T>(
  input: T | ValueProp<T> | undefined,
  fallback: T | string = '',
): T | string {
  if (input == null) return fallback
  if (typeof input === 'string' || typeof input === 'number') return input
  if (typeof input === 'object' && 'value' in input)
    return (input as ValueProp<T>).value ?? fallback
  return fallback
}

/* --------------------------------
 * Component
 * -------------------------------- */

const Testimonial: React.FC<TestimonialProps> = (props) => {
  const isPreview = props?.renderAction === 'preview'
  const final = isPreview ? defaultProps : (props ?? {})

  const title = extractValue(final.title, defaultProps.title.value) as string
  const subTitle = extractValue(
    final.subTitle,
    defaultProps.subTitle.value,
  ) as string

  return (
    <>
      <section className='pt-14 sm:pt-20 lg:pt-[140px] bg-[#111722] text-white'>
        <div className='px-4 max-w-[1320px] mx-auto'>
          <div className='relative mx-auto mb-12 pt-6 text-center md:mb-20 lg:pt-16'>
            <span
              className='
                absolute top-0 left-1/2 -translate-x-1/2
                leading-none font-extrabold
                bg-linear-to-b from-[#4a6cf766]/40 to-[#4a6cf766]/0
                bg-clip-text text-transparent
                opacity-50 md:text-[95px] text-3xl
              '
            >
              Testimonial
            </span>
            <h2
              className='font-heading text-dark mx-auto mb-5 max-w-[450px] text-3xl font-semibold sm:text-4xl md:text-[50px] md:leading-[60px] dark:text-white'
              style={final.title?.style}
              onClick={
                typeof final.inlineEditor === 'function'
                  ? (e) => final.inlineEditor!(e, final, 'title')
                  : undefined
              }
            >
              {title}
            </h2>

            <p
              className='text-[#79808a] mx-auto max-w-[620px] text-base'
              style={final.subTitle?.style}
              onClick={
                typeof final.inlineEditor === 'function'
                  ? (e) => final.inlineEditor!(e, final, 'subTitle')
                  : undefined
              }
            >
              {subTitle}
            </p>
          </div>

          {final.items &&
            final.items?.length > 0 &&
            final?.items.map((item, i) => {
              return i === 0 ? (
                <div className='w-full px-4'>
                  <div className='drop-shadow-light relative z-10 overflow-hidden rounded-sm bg-cover bg-center px-10 pt-[60px] pb-28 sm:px-14 md:p-[70px] md:pb-28 lg:pb-20 dark:drop-shadow-none'>
                    <div className='bg-noise-pattern absolute top-0 left-0 -z-10 h-full w-full bg-cover bg-center opacity-10 dark:opacity-40'></div>

                    <div className='absolute bottom-0 left-1/2 -z-10 -translate-x-1/2'>
                      <svg
                        width='1174'
                        height='560'
                        viewBox='0 0 1174 560'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <g opacity='0.4' filter='url(#filter0_f_41_257)'>
                          <rect
                            x='450.531'
                            y='279'
                            width='272.933'
                            height='328.051'
                            fill='url(#paint0_linear_41_257)'
                          ></rect>
                        </g>
                        <defs>
                          <filter
                            id='filter0_f_41_257'
                            x='0.531494'
                            y='-171'
                            width='1172.93'
                            height='1228.05'
                            filterUnits='userSpaceOnUse'
                            colorInterpolationFilters='sRGB'
                          >
                            <feFlood
                              floodOpacity='0'
                              result='BackgroundImageFix'
                            ></feFlood>
                            <feBlend
                              mode='normal'
                              in='SourceGraphic'
                              in2='BackgroundImageFix'
                              result='shape'
                            ></feBlend>
                            <feGaussianBlur
                              stdDeviation='225'
                              result='effect1_foregroundBlur_41_257'
                            ></feGaussianBlur>
                          </filter>
                          <linearGradient
                            id='paint0_linear_41_257'
                            x1='425.16'
                            y1='343.693'
                            x2='568.181'
                            y2='660.639'
                            gradientUnits='userSpaceOnUse'
                          >
                            <stop stopColor='#ABBCFF'></stop>
                            <stop offset='0.859375' stopColor='#4A6CF7'></stop>
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>

                    <div className='-mx-4 flex flex-wrap items-center'>
                      <div className='order-last w-full px-4 lg:order-first lg:w-1/2'>
                        <div className='text-center lg:text-left'>
                          <p
                            className='font-heading text-[#79808a] mb-9 text-base font-light lg:text-lg xl:text-2xl'
                            style={item.message?.style}
                            onClick={
                              typeof final.inlineEditor === 'function'
                                ? (e) =>
                                    final.inlineEditor!(
                                      e,
                                      final,
                                      `items[${i}].message`,
                                    )
                                : undefined
                            }
                          >
                            {item.message?.value}
                          </p>

                          <h3
                            className='font-heading text-dark mb-1 text-xl dark:text-white'
                            style={item.name?.style}
                            onClick={
                              typeof final.inlineEditor === 'function'
                                ? (e) =>
                                    final.inlineEditor!(
                                      e,
                                      final,
                                      `items[${i}].name`,
                                    )
                                : undefined
                            }
                          >
                            {item.name?.value}
                          </h3>

                          <p
                            className='text-[#79808a] text-base'
                            style={item.role?.style}
                            onClick={
                              typeof final.inlineEditor === 'function'
                                ? (e) =>
                                    final.inlineEditor!(
                                      e,
                                      final,
                                      `items[${i}].role`,
                                    )
                                : undefined
                            }
                          >
                            {item.role?.value}
                          </p>
                        </div>
                      </div>

                      <div className='w-full px-4 lg:w-1/2'>
                        <div className='relative mx-auto mb-16 md:h-[420px] h-[280px] w-full max-w-[420px] lg:mr-0 lg:mb-0'>
                          <div className='absolute top-5 right-5 z-10 h-full'>
                            <img
                              src={item.image?.value}
                              alt='Author'
                              className='h-full w-full object-cover'
                              onClick={
                                typeof final.inlineEditor === 'function'
                                  ? (e) =>
                                      final.inlineEditor!(
                                        e,
                                        final,
                                        `items[${i}].image`,
                                      )
                                  : undefined
                              }
                            />
                            <div className='border-[#ffffff1a] bg-[#ffffff1a] absolute -top-5 -right-5 -z-10 h-full w-full border backdrop-blur-[6px]'></div>
                          </div>

                          <div className='absolute right-0 bottom-20 z-40'>
                            <svg
                              width='72'
                              height='38'
                              viewBox='0 0 72 38'
                              fill='none'
                              xmlns='http://www.w3.org/2000/svg'
                            >
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M62.0035 2.04985C59.6808 1.76671 57.4524 2.70929 55.1508 4.68209C51.3631 7.92863 44.7908 9.54366 38.8668 4.69678C36.329 2.6204 34.117 2.29213 32.2894 2.59672C30.3972 2.91209 28.8057 3.92088 27.5547 4.75487C25.5734 6.07577 23.3915 7.46379 20.8786 7.78953C18.2847 8.12577 15.515 7.32034 12.3598 4.69105C9.71804 2.48955 7.45748 2.0661 5.72104 2.33325C3.94436 2.6066 2.56003 3.6273 1.76341 4.56877C1.40666 4.99037 0.775686 5.04295 0.354079 4.68621C-0.0675277 4.32946 -0.120109 3.69849 0.236635 3.27688C1.27334 2.05168 3.0643 0.71846 5.41692 0.356509C7.80979 -0.0116349 10.6326 0.648246 13.6402 3.1546C16.485 5.52529 18.7154 6.05321 20.6215 5.80612C22.6086 5.54854 24.4266 4.43657 26.4453 3.09078L27 3.92282L26.4453 3.09078C27.6943 2.25809 29.6028 1.0169 31.9606 0.623935C34.383 0.220203 37.1711 0.725274 40.1333 3.14886C45.1548 7.25733 50.6369 5.9169 53.8492 3.16356C56.3795 0.994798 59.1512 -0.312658 62.2455 0.0645503C65.3089 0.43799 68.4333 2.43425 71.7557 6.26783C72.1174 6.68518 72.0723 7.31674 71.655 7.67845C71.2376 8.04015 70.606 7.99504 70.2443 7.57769C67.0668 3.91125 64.3571 2.33677 62.0035 2.04985Z'
                                fill='#4A6CF7'
                              ></path>
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M62.0035 11.9727C59.6808 11.6896 57.4524 12.6321 55.1508 14.6049C51.3631 17.8515 44.7908 19.4665 38.8668 14.6196C36.329 12.5433 34.117 12.215 32.2894 12.5196C30.3972 12.8349 28.8057 13.8437 27.5547 14.6777C25.5734 15.9986 23.3915 17.3866 20.8786 17.7124C18.2847 18.0486 15.515 17.2432 12.3598 14.6139C9.71804 12.4124 7.45748 11.989 5.72104 12.2561C3.94436 12.5294 2.56003 13.5501 1.76341 14.4916C1.40666 14.9132 0.775686 14.9658 0.354079 14.6091C-0.0675277 14.2523 -0.120109 13.6213 0.236635 13.1997C1.27334 11.9745 3.0643 10.6413 5.41692 10.2794C7.80979 9.91122 10.6326 10.5711 13.6402 13.0775C16.485 15.4481 18.7154 15.9761 20.6215 15.729C22.6086 15.4714 24.4266 14.3594 26.4453 13.0136L27 13.8457L26.4453 13.0136C27.6943 12.1809 29.6028 10.9397 31.9606 10.5468C34.383 10.1431 37.1711 10.6481 40.1333 13.0717C45.1548 17.1802 50.6369 15.8397 53.8492 13.0864C56.3795 10.9176 59.1512 9.61019 62.2455 9.9874C65.3089 10.3608 68.4333 12.3571 71.7557 16.1907C72.1174 16.608 72.0723 17.2396 71.655 17.6013C71.2376 17.963 70.606 17.9179 70.2443 17.5005C67.0668 13.8341 64.3571 12.2596 62.0035 11.9727Z'
                                fill='#4A6CF7'
                              ></path>
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M62.0035 21.8953C59.6808 21.6122 57.4524 22.5548 55.1508 24.5275C51.3631 27.7741 44.7908 29.3891 38.8668 24.5422C36.329 22.4659 34.117 22.1376 32.2894 22.4422C30.3972 22.7575 28.8057 23.7663 27.5547 24.6003C25.5734 25.9212 23.3915 27.3093 20.8786 27.635C18.2847 27.9712 15.515 27.1658 12.3598 24.5365C9.71804 22.335 7.45748 21.9116 5.72104 22.1787C3.94436 22.4521 2.56003 23.4728 1.76341 24.4142C1.40666 24.8358 0.775686 24.8884 0.354079 24.5317C-0.0675277 24.1749 -0.120109 23.5439 0.236635 23.1223C1.27334 21.8971 3.0643 20.5639 5.41692 20.202C7.80979 19.8338 10.6326 20.4937 13.6402 23.0001C16.485 25.3707 18.7154 25.8987 20.6215 25.6516C22.6086 25.394 24.4266 24.282 26.4453 22.9362L27 23.7683L26.4453 22.9362C27.6943 22.1035 29.6028 20.8624 31.9606 20.4694C34.383 20.0657 37.1711 20.5707 40.1333 22.9943C45.1548 27.1028 50.6369 25.7624 53.8492 23.009C56.3795 20.8403 59.1512 19.5328 62.2455 19.91C65.3089 20.2834 68.4333 22.2797 71.7557 26.1133C72.1174 26.5306 72.0723 27.1622 71.655 27.5239C71.2376 27.8856 70.606 27.8405 70.2443 27.4231C67.0668 23.7567 64.3571 22.1822 62.0035 21.8953Z'
                                fill='#4A6CF7'
                              ></path>
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M62.0035 31.8182C59.6808 31.535 57.4524 32.4776 55.1508 34.4504C51.3631 37.6969 44.7908 39.312 38.8668 34.4651C36.329 32.3887 34.117 32.0604 32.2894 32.365C30.3972 32.6804 28.8057 33.6892 27.5547 34.5232C25.5734 35.8441 23.3915 37.2321 20.8786 37.5578C18.2847 37.8941 15.515 37.0887 12.3598 34.4594C9.71804 32.2579 7.45748 31.8344 5.72104 32.1016C3.94436 32.3749 2.56003 33.3956 1.76341 34.3371C1.40666 34.7587 0.775686 34.8113 0.354079 34.4545C-0.0675277 34.0978 -0.120109 33.4668 0.236635 33.0452C1.27334 31.82 3.0643 30.4868 5.41692 30.1248C7.80979 29.7567 10.6326 30.4166 13.6402 32.9229C16.485 35.2936 18.7154 35.8215 20.6215 35.5744C22.6086 35.3169 24.4266 34.2049 26.4453 32.8591L27 33.6911L26.4453 32.8591C27.6943 32.0264 29.6028 30.7852 31.9606 30.3922C34.383 29.9885 37.1711 30.4936 40.1333 32.9172C45.1548 37.0256 50.6369 35.6852 53.8492 32.9319C56.3795 30.7631 59.1512 29.4557 62.2455 29.8329C65.3089 30.2063 68.4333 32.2026 71.7557 36.0361C72.1174 36.4535 72.0723 37.085 71.655 37.4468C71.2376 37.8085 70.606 37.7634 70.2443 37.346C67.0668 33.6796 64.3571 32.1051 62.0035 31.8182Z'
                                fill='#4A6CF7'
                              ></path>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null
            })}
        </div>
      </section>

      {/* <section style={styles.section}>
        <div style={styles.container}>
          {title ? <h2 style={styles.title}>{title}</h2> : null}
          {subTitle ? <p style={styles.subTitle}>{subTitle}</p> : null}

          <div style={gridStyle}>
            {items.map((it, idx) => {
              const name = extractValue(it.name, '') as string
              const role = extractValue(it.role, '') as string
              const message = extractValue(it.message, '') as string
              const imgSrc = extractUrl(
                typeof it.image === 'string' ? it.image : it.image?.value,
              )
              const imgAlt =
                typeof it.image === 'object' && it.image && 'alt' in it.image
                  ? ((it.image as any).alt ?? name)
                  : name

              return (
                <div
                  key={`${name}-${idx}`}
                  style={styles.card}
                  className='testimonial-card'
                >
                  <div style={styles.imageWrapper}>
                    {imgSrc ? (
                      <Image
                        width={100}
                        height={100}
                        src={imgSrc}
                        alt={String(imgAlt || name || `testimonial-${idx + 1}`)}
                        style={{
                          objectFit: 'cover',
                          width: '400px',
                          height: '250px',
                        }}
                      />
                    ) : (
                      <div style={styles.avatarFallback}>
                        <div style={styles.avatarCircle}>
                          {name ? name.charAt(0).toUpperCase() : idx + 1}
                        </div>
                      </div>
                    )}

                    {Array.isArray(it.socials) && it.socials.length > 0 && (
                      <div style={styles.socialsWrapOuter}>
                        <div
                          style={styles.socialsInner}
                          className='testimonial-socials'
                        >
                          {it.socials!.map((s, sidx) => {
                            const svg = (s && s.icon) || ''
                            return (
                              <Link
                                key={sidx}
                                href={s.href || '#'}
                                aria-label='Social link'
                                style={{
                                  pointerEvents: 'auto',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  width: 40,
                                  height: 40,
                                  borderRadius: 9999,
                                  background: 'rgba(0,0,0,0.6)',
                                  border: '1px solid rgba(255,255,255,0.06)',
                                }}
                                dangerouslySetInnerHTML={
                                  svg ? { __html: svg } : undefined
                                }
                              />
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={styles.meta}>
                    {name ? <h3 style={styles.name}>{name}</h3> : null}
                    {role ? <p style={styles.role}>{role}</p> : null}
                    {message ? <p style={styles.message}>{message}</p> : null}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section> */}

      {/* <section className='py-14 bg-[#111722] text-white'>
        <div className='container mx-auto'>
          <div className='relative mx-auto mb-12 pt-6 text-center md:mb-14 lg:pt-16'>
            <h2
              className='font-heading text-dark mx-auto mb-5 max-w-[450px] text-3xl font-semibold sm:text-4xl md:text-[50px] md:leading-[60px]'
              style={final.title?.style}
            >
              {title}
            </h2>
            <p
              className='text-slate-400 mx-auto max-w-[620px] text-base'
              style={final.subTitle?.style}
            >
              {subTitle}
            </p>
          </div>

          {final.items &&
            final.items?.length > 0 &&
            final?.items.map((item, i) => {
              return i === 0 ? (
                <div key={i} className='max-w-4xl mx-auto'>
                  <div className='border border-slate-700 rounded-lg p-8 sm:p-10 bg-[#0f0f0f] shadow-lg'>
                    <div className='flex flex-col sm:flex-row items-center sm:items-start gap-6'>
                      <div className='text-center sm:text-left'>
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          version='1.1'
                          width='32'
                          height='32'
                          x='0'
                          y='0'
                          viewBox='0 0 95.333 95.332'
                        >
                          <g>
                            <path
                              d='M30.512 43.939c-2.348-.676-4.696-1.019-6.98-1.019-3.527 0-6.47.806-8.752 1.793 2.2-8.054 7.485-21.951 18.013-23.516a2.501 2.501 0 0 0 2.04-1.799l2.301-8.23a2.5 2.5 0 0 0-2.068-3.15 17.477 17.477 0 0 0-2.354-.16c-12.637 0-25.152 13.19-30.433 32.076-3.1 11.08-4.009 27.738 3.627 38.223 4.273 5.867 10.507 9 18.529 9.313l.098.002c9.898 0 18.675-6.666 21.345-16.209a22.032 22.032 0 0 0-2.032-16.851c-2.875-5.105-7.61-8.826-13.334-10.473zM92.471 54.413c-2.875-5.106-7.61-8.827-13.334-10.474-2.348-.676-4.696-1.019-6.979-1.019a21.94 21.94 0 0 0-8.753 1.793c2.2-8.054 7.485-21.951 18.014-23.516a2.503 2.503 0 0 0 2.04-1.799l2.301-8.23a2.5 2.5 0 0 0-2.068-3.15 17.455 17.455 0 0 0-2.354-.16c-12.637 0-25.152 13.19-30.434 32.076-3.099 11.08-4.008 27.738 3.629 38.225 4.272 5.866 10.507 9 18.528 9.312l.099.002c9.897 0 18.675-6.666 21.345-16.209a22.045 22.045 0 0 0-2.034-16.851z'
                              fill='#615fff'
                              opacity='1'
                              data-original='#000000'
                            ></path>
                          </g>
                        </svg>

                        <p
                          className='text-slate-300 leading-relaxed my-5'
                          style={item.message?.style}
                        >
                          {item.message?.value}
                        </p>

                        <div className='flex items-center gap-2'>
                          <div className='relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-indigo-500/20 shrink-0'>
                            <img
                              src={item.image?.value}
                              alt='Author'
                              className='w-full h-full object-cover'
                            />
                          </div>

                          <div>
                            <h3
                              className='text-indigo-500 font-semibold text-lg'
                              style={item.name?.style}
                            >
                              {item.name?.value}
                            </h3>
                            <p
                              className='text-slate-400 text-sm'
                              style={item.role?.style}
                            >
                              {item.role?.value}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null
            })}
        </div>
      </section> */}
    </>
  )
}

export default Testimonial
