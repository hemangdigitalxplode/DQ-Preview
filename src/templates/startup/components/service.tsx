import React from 'react'

/* --------------------------------
 * Types
 * -------------------------------- */

type StyleObject = Record<string, string | number | undefined>

interface ValueProp<T = string> {
  value: T
  style?: StyleObject
  type?: string
  library?: string
}

interface ServiceItem {
  title?: ValueProp
  description?: ValueProp
  icon?: ValueProp
}

export interface ServicesProps {
  renderAction?: 'preview' | 'live' | string
  eyebrow?: ValueProp
  title?: ValueProp
  subTitle?: ValueProp
  items?: ServiceItem[]
  inlineEditor?: (
    event: React.MouseEvent<HTMLElement>,
    props: ServicesProps,
    key: string,
  ) => void
}

type DefaultPropsType = Required<
  Omit<ServicesProps, 'renderAction' | 'inlineEditor'>
> & {
  // keep inlineEditor optional
  inlineEditor?: ServicesProps['inlineEditor']
}
/* --------------------------------
 * Default Preview Data (4 services)
 * -------------------------------- */
const defaultProps: DefaultPropsType = {
  eyebrow: { value: 'What I Offer?', style: {} },
  title: { value: 'Our Unique & Awesome Core Features', style: {} },
  subTitle: {
    value:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor eros. Donec vitae tortor lacus. Phasellus aliquam ante in maximus.',
    style: {},
  },
  inlineEditor: undefined,
  items: [
    {
      title: { value: 'Crafted for Startups', style: {} },
      description: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.',
        style: {},
      },
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
    },
    {
      title: { value: 'High-quality Design', style: {} },
      description: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.',
        style: {},
      },
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
    },
    {
      title: { value: 'All Essential Sections', style: {} },
      description: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.',
        style: {},
      },
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
    },
    {
      title: { value: 'Speed Optimized', style: {} },
      description: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.',
        style: {},
      },
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
    },
    {
      title: { value: 'Fully Customizable', style: {} },
      description: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.',
        style: {},
      },
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
    },
    {
      title: { value: 'Regular Updates', style: {} },
      description: {
        value:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.',
        style: {},
      },
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
    },
  ],
}

/* --------------------------------
 * Helper Function
 * -------------------------------- */
const extractValue = <T,>(
  input: T | ValueProp<T> | undefined,
  fallback: T | string = '' as unknown as T,
): T | string => {
  if (input == null) return fallback
  if (typeof input === 'string' || typeof input === 'number') return input
  if (typeof input === 'object' && 'value' in input)
    return (input as ValueProp<T>).value ?? fallback
  return fallback
}

/* --------------------------------
 * Component
 * -------------------------------- */
const Services: React.FC<ServicesProps> = (props) => {
  const isPreview = props?.renderAction === 'preview'
  const final = isPreview ? defaultProps : (props ?? {})

  const title = extractValue(final.title, defaultProps.title.value) as string
  const subTitle = extractValue(
    final.subTitle,
    defaultProps.subTitle.value,
  ) as string
  const items =
    Array.isArray(final.items) && final.items.length
      ? final.items.slice(0, final.items.length >= 6 ? 6 : 3)
      : defaultProps.items

  return (
    <>
      <section className='pt-14 sm:pt-20 lg:pt-[130px] bg-[#111722] text-white'>
        <div className='max-w-[1320px] mx-auto px-4'>
          <div className='relative mx-auto mb-12 max-w-[620px] pt-6 text-center md:mb-20 lg:pt-16'>
            <span
              className='
                absolute top-0 left-1/2 -translate-x-1/2
                leading-none font-extrabold
               bg-linear-to-b from-[#4a6cf766]/40 to-[#4a6cf766]/0
                bg-clip-text text-transparent
                opacity-50 md:text-[95px] text-3xl
              '
              style={final.eyebrow?.style}
              // onClick={
              //   typeof final.inlineEditor === 'function'
              //     ? (e) => final.inlineEditor!(e, final, 'eyebrow')
              //     : undefined
              // }
            >
              Services
            </span>

            <h2
              className='mb-5 text-3xl font-semibold sm:text-4xl md:text-[50px] md:leading-[60px]'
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
              className='text-[#79808a] text-base'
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
              const itTitle = extractValue(it.title, '') as string
              const itDesc = extractValue(it.description, '') as string
              const key = `${itTitle}-${idx}`
              return (
                <div key={key} className='w-full px-4 md:w-1/2 lg:w-1/3'>
                  <div className='group mx-auto mb-10 max-w-[380px] text-center md:mb-16'>
                    <div className='bg-[#ffffff0d] text-primary group-hover:bg-[#4a6cf7] mx-auto mb-6 flex h-[70px] w-[70px] items-center justify-center rounded-full transition group-hover:text-white group-hover:opacity-100 md:mb-9 md:h-[90px] md:w-[90px]'>
                      {it?.icon && (
                        <i
                          className={`${it?.icon.library} fa-${it.icon.value} text-4xl`}
                        ></i>
                      )}
                    </div>

                    <div>
                      <h3
                        className='text-white mb-3 text-xl font-medium sm:text-2xl md:mb-5'
                        style={it.title?.style || {}}
                        onClick={
                          typeof final.inlineEditor === 'function'
                            ? (e) =>
                                final.inlineEditor!(
                                  e,
                                  final,
                                  `items[${idx}].title`,
                                )
                            : undefined
                        }
                      >
                        {itTitle}
                      </h3>

                      <p
                        className='text-[#79808a] text-base'
                        style={it.description?.style}
                        onClick={
                          typeof final.inlineEditor === 'function'
                            ? (e) =>
                                final.inlineEditor!(
                                  e,
                                  final,
                                  `items[${idx}].description`,
                                )
                            : undefined
                        }
                      >
                        {itDesc}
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
          {eyebrow && <p style={styles.eyebrow}>{eyebrow}</p>}
          {title && <h2 style={styles.heading}>{title}</h2>}
          {subTitle && <p style={styles.subTitle}>{subTitle}</p>}

          <div style={gridStyle}>
            {items.map((it, idx) => {
              const itTitle = extractValue(it.title, '') as string
              const itDesc = extractValue(it.description, '') as string
              const key = `${itTitle}-${idx}`
              const iconSvg = it.icon ?? ''

              return (
                <div key={key} style={styles.card}>
                  <div style={styles.cardInner}>
                    <div style={styles.iconCircle}>
                      {iconSvg ? (
                        <span
                          style={{ display: 'inline-block' }}
                          dangerouslySetInnerHTML={{ __html: iconSvg }}
                        />
                      ) : (
                        <svg
                          width={20}
                          height={20}
                          viewBox='0 0 24 24'
                          fill='currentColor'
                        >
                          <circle cx='12' cy='12' r='4' />
                        </svg>
                      )}
                    </div>

                    <h3 style={styles.itemTitle}>{itTitle}</h3>

                    <p style={styles.itemDesc}>{itDesc}</p>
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

export default Services
