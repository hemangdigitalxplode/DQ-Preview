/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { JSX } from 'react'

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
  label?: string
  style?: StyleObject
}

interface TeamItem {
  name?: ValueProp
  message?: ValueProp
  image?: ValueProp
  role?: ValueProp
  socialLinks?: SocialLink[]
}

export interface TeamProps {
  renderAction?: 'preview' | 'live' | string
  title?: ValueProp
  subTitle?: ValueProp
  items?: TeamItem[]
  inlineEditor?: (
    event: React.MouseEvent<HTMLElement>,
    props: TeamProps,
    key: string,
  ) => void
}

type DefaultPropsType = Required<
  Omit<TeamProps, 'renderAction' | 'inlineEditor'>
> & {
  // keep inlineEditor optional
  inlineEditor?: TeamProps['inlineEditor']
}
/* --------------------------------
 * Default Preview Data (3 items)
 * -------------------------------- */
const defaultProps: DefaultPropsType = {
  title: { value: 'Meet With Our Creative Dedicated Team', style: {} },
  subTitle: {
    value:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor eros. Donec vitae tortor lacus. Phasellus aliquam ante in maximus.',
    style: {},
  },
  inlineEditor: undefined,
  items: [
    {
      name: { value: 'Olivia Andrium', style: {} },
      role: { value: 'Project Manager', style: {} },
      message: {
        value: 'Delicious food and warm service — a must-visit!',
        style: {},
      },
      image: {
        value:
          'https://img.freepik.com/free-photo/front-view-smiley-woman-radio-studio-with-microphone_23-2148808787.jpg',
        alt: 'Radhika',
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
    },
    {
      name: { value: 'Jemse Kemorun', style: {} },
      role: { value: 'Project Designer', style: {} },
      message: {
        value: 'The biryani reminds me of home. Perfect flavours.',
        style: {},
      },
      image: {
        value:
          'https://img.freepik.com/free-photo/young-person-intership_23-2149315588.jpg',
        alt: 'Sameer',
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
    },
    {
      name: { value: 'Avi Pestarica', style: {} },
      role: { value: 'Web Designer', style: {} },
      message: { value: 'Lovely ambiance and attentive staff.', style: {} },
      image: {
        value:
          'https://img.freepik.com/free-photo/front-view-smiley-woman-radio-studio-with-microphone_23-2148808787.jpg',
        alt: 'Neha',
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
    },
  ],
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

function extractUrl(raw: unknown): string {
  if (!raw) return ''
  try {
    const maybe =
      typeof raw === 'object' && raw !== null && 'value' in (raw as any)
        ? (raw as any).value
        : raw
    const str = String(maybe ?? '')
    const mdMatch = str.match(/\((https?:\/\/[^)]+)\)/)
    if (mdMatch?.[1]) return mdMatch[1]
    const urlMatch = str.match(/https?:\/\/[^\s)]+/)
    if (urlMatch) return urlMatch[0]
    return str
  } catch {
    return String(raw)
  }
}

/* --------------------------------
 * Component
 * -------------------------------- */

const Team: React.FC<TeamProps> = (props) => {
  const isPreview = props?.renderAction === 'preview'
  const final = isPreview ? defaultProps : (props ?? {})

  const title = extractValue(final.title, defaultProps.title.value) as string
  const subTitle = extractValue(
    final.subTitle,
    defaultProps.subTitle.value,
  ) as string
  const items: TeamItem[] =
    Array.isArray(final.items) && final.items.length
      ? final.items
      : defaultProps.items

  const icons: Record<string, JSX.Element> = {
    facebook: (
      <svg
        width='20'
        height='20'
        viewBox='0 0 20 20'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M11.6667 11.2501H13.75L14.5834 7.91675H11.6667V6.25008C11.6667 5.39175 11.6667 4.58341 13.3334 4.58341H14.5834V1.78341C14.3117 1.74758 13.2859 1.66675 12.2025 1.66675C9.94004 1.66675 8.33337 3.04758 8.33337 5.58341V7.91675H5.83337V11.2501H8.33337V18.3334H11.6667V11.2501Z'
          fill='white'
        />
      </svg>
    ),
    instagram: (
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
        />
      </svg>
    ),
    twitter: (
      <svg
        width='20'
        height='20'
        viewBox='0 0 20 20'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M5.78328 4.16677C5.78306 4.6088 5.60726 5.03263 5.29454 5.34504C4.98182 5.65744 4.55781 5.83282 4.11578 5.8326C3.67376 5.83238 3.24992 5.65657 2.93752 5.34386C2.62511 5.03114 2.44973 4.60713 2.44995 4.1651C2.45017 3.72307 2.62598 3.29924 2.9387 2.98683C3.25141 2.67443 3.67542 2.49905 4.11745 2.49927C4.55948 2.49949 4.98331 2.6753 5.29572 2.98801C5.60812 3.30073 5.78351 3.72474 5.78328 4.16677ZM5.83328 7.06677H2.49995V17.5001H5.83328V7.06677ZM11.1 7.06677H7.78328V17.5001H11.0666V12.0251C11.0666 8.9751 15.0416 8.69177 15.0416 12.0251V17.5001H18.3333V10.8918C18.3333 5.7501 12.45 5.94177 11.0666 8.46677L11.1 7.06677Z'
          fill='white'
        />
      </svg>
    ),
  }

  const renderSocialIcons = (
    links: SocialLink[],
    index: number,
  ): JSX.Element => {
    return (
      <div className='flex items-center justify-center space-x-3'>
        {links.map((item, idx) => {
          const key = Object.keys(item)[0]
          return (
            <a
              key={idx}
              href={item.href}
              target='_blank'
              rel='noreferrer'
              aria-label={`${key}-icon`}
              className='hover:bg-[#4a6cf7] flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white backdrop-blur-sm transition hover:border-transparent'
              onClick={
                typeof final.inlineEditor === 'function'
                  ? (e) =>
                      final.inlineEditor!(
                        e,
                        final,
                        `items[${index}].socialLinks[${idx}].value`,
                      )
                  : undefined
              }
            >
              {icons[item.label || '']}
            </a>
          )
        })}
      </div>
    )
  }

  return (
    <>
      <section className='pt-14 sm:pt-20 lg:pt-[130px] bg-[#111722] text-white'>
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
              {' '}
              OUR TEAM
            </span>
            <h2
              className='mx-auto text-white mb-5 max-w-[620px] text-3xl font-semibold sm:text-4xl md:text-[50px] md:leading-[60px]'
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

          <div className='-mx-4 flex flex-wrap justify-center'>
            {items.map((it, idx) => {
              const name = extractValue(it.name, '') as string
              const role = extractValue(it.role, '') as string
              const imgSrc = extractUrl(
                typeof it.image === 'string' ? it.image : it.image?.value,
              )
              const imgAlt =
                typeof it.image === 'object' && it.image && 'alt' in it.image
                  ? ((it.image as any).alt ?? name)
                  : name
              return (
                <div key={idx} className='w-full px-4 md:w-1/2 lg:w-1/4'>
                  <div className='xs:max-w-[370px] group mx-auto mb-10 max-w-[300px] text-center'>
                    <div className='relative mb-8 overflow-hidden rounded-sm'>
                      <img
                        src={imgSrc}
                        alt={imgAlt}
                        className='w-full h-[306px] object-cover'
                        onClick={
                          typeof final.inlineEditor === 'function'
                            ? (e) =>
                                final.inlineEditor!(
                                  e,
                                  final,
                                  `items[${idx}].image`,
                                )
                            : undefined
                        }
                      />
                      <div className='absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-10 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100'>
                        {renderSocialIcons(it.socialLinks || [], idx)}
                      </div>
                    </div>

                    <div>
                      <h3
                        className=' mb-1 text-xl font-medium sm:text-2xl text-white'
                        style={it.name?.style}
                        onClick={
                          typeof final.inlineEditor === 'function'
                            ? (e) =>
                                final.inlineEditor!(
                                  e,
                                  final,
                                  `items[${idx}].name`,
                                )
                            : undefined
                        }
                      >
                        {name}
                      </h3>
                      <p
                        className='font-heading text-[#79808a] text-base'
                        style={it.role?.style}
                        onClick={
                          typeof final.inlineEditor === 'function'
                            ? (e) =>
                                final.inlineEditor!(
                                  e,
                                  final,
                                  `items[${idx}].role`,
                                )
                            : undefined
                        }
                      >
                        {role}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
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
                  className='Team-card'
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

      {/* <section
        id='team'
        className='pt-14 sm:pt-20 lg:pt-[130px] bg-[#111722] text-white'
      >
        <div className='container mx-auto'>
          <div className='relative mx-auto mb-12 pt-6 text-center md:mb-20 lg:pt-16'>
            <h2
              className=' mx-auto mb-5 max-w-[620px] text-3xl font-semibold sm:text-4xl md:text-[50px] md:leading-[60px]'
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
              className='text-slate-400 mx-auto max-w-[620px] text-base'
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

          <div className='-mx-4 flex flex-wrap justify-center'>
            {items.map((it, idx) => {
              const name = extractValue(it.name, '') as string
              const role = extractValue(it.role, '') as string
              const imgSrc = extractUrl(
                typeof it.image === 'string' ? it.image : it.image?.value,
              )
              const imgAlt =
                typeof it.image === 'object' && it.image && 'alt' in it.image
                  ? ((it.image as any).alt ?? name)
                  : name

              return (
                <div key={idx} className='w-full px-4 md:w-1/2 lg:w-1/4'>
                  <div className='xs:max-w-[370px] group mx-auto mb-10 max-w-[300px] text-center'>
                    <div className='relative mb-8 overflow-hidden rounded-sm  '>
                      <img
                        src={imgSrc}
                        alt={imgAlt}
                        className='w-full h-64 object-cover'
                      />
                      <div className='absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-10 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100'>
                        <div className='flex items-center justify-center space-x-3'>
                          <a
                            href='#'
                            aria-label='facebook'
                            className='hover:bg-[#4a6cf7] flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white backdrop-blur-sm transition hover:border-transparent'
                          >
                            <svg
                              width='20'
                              height='20'
                              viewBox='0 0 20 20'
                              fill='none'
                              xmlns='http://www.w3.org/2000/svg'
                              aria-hidden
                            >
                              <path
                                d='M11.6667 11.2501H13.75L14.5834 7.91675H11.6667V6.25008C11.6667 5.39175 11.6667 4.58341 13.3334 4.58341H14.5834V1.78341C14.3117 1.74758 13.2859 1.66675 12.2025 1.66675C9.94004 1.66675 8.33337 3.04758 8.33337 5.58341V7.91675H5.83337V11.2501H8.33337V18.3334H11.6667V11.2501Z'
                                fill='white'
                              />
                            </svg>
                          </a>

                          <a
                            href='#'
                            aria-label='dribbble'
                            className='hover:bg-[#4a6cf7] flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white backdrop-blur-sm transition hover:border-transparent'
                          >
                            <svg
                              width='22'
                              height='22'
                              viewBox='0 0 22 22'
                              fill='none'
                              xmlns='http://www.w3.org/2000/svg'
                              aria-hidden
                            >
                              <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M13.9831 19.25L9.82094 13.3176L4.61058 19.25H2.40625L8.843 11.9233L2.40625 2.75H8.06572L11.9884 8.34127L16.9034 2.75H19.1077L12.9697 9.73737L19.6425 19.25H13.9831ZM16.4378 17.5775H14.9538L5.56249 4.42252H7.04674L10.808 9.6899L11.4584 10.6039L16.4378 17.5775Z'
                                fill='currentColor'
                              />
                            </svg>
                          </a>

                          <a
                            href='#'
                            aria-label='linkedin'
                            className='hover:bg-[#4a6cf7] flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white backdrop-blur-sm transition hover:border-transparent'
                          >
                            <svg
                              width='20'
                              height='20'
                              viewBox='0 0 20 20'
                              fill='none'
                              xmlns='http://www.w3.org/2000/svg'
                              aria-hidden
                            >
                              <path
                                d='M5.78328 4.16677C5.78306 4.6088 5.60726 5.03263 5.29454 5.34504C4.98182 5.65744 4.55781 5.83282 4.11578 5.8326C3.67376 5.83238 3.24992 5.65657 2.93752 5.34386C2.62511 5.03114 2.44973 4.60713 2.44995 4.1651C2.45017 3.72307 2.62598 3.29924 2.9387 2.98683C3.25141 2.67443 3.67542 2.49905 4.11745 2.49927C4.55948 2.49949 4.98331 2.6753 5.29572 2.98801C5.60812 3.30073 5.78351 3.72474 5.78328 4.16677ZM5.83328 7.06677H2.49995V17.5001H5.83328V7.06677ZM11.1 7.06677H7.78328V17.5001H11.0666V12.0251C11.0666 8.9751 15.0416 8.69177 15.0416 12.0251V17.5001H18.3333V10.8918C18.3333 5.7501 12.45 5.94177 11.0666 8.46677L11.1 7.06677Z'
                                fill='white'
                              />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3
                        className=' mb-1 text-xl font-medium sm:text-2xl'
                        style={it.name?.style}
                        onClick={
                          typeof final.inlineEditor === 'function'
                            ? (e) =>
                              final.inlineEditor!(
                                e,
                                final,
                                `items[${idx}].name`,
                              )
                            : undefined
                        }
                      >
                        {name}
                      </h3>
                      <p
                        className='font-heading text-slate-400 text-base'
                        style={it.role?.style}
                        onClick={
                          typeof final.inlineEditor === 'function'
                            ? (e) =>
                              final.inlineEditor!(
                                e,
                                final,
                                `items[${idx}].role`,
                              )
                            : undefined
                        }
                      >
                        {role}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section> */}
    </>
  )
}

export default Team
