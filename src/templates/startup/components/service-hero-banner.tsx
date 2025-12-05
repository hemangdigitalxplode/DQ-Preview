/* eslint-disable @typescript-eslint/no-explicit-any */
import { ColorPalette, ValueProp } from '@/utils/type'
import React from 'react'

export type StyleObject = React.CSSProperties

export interface ButtonProp {
  label?: string
  href?: string
  variant?: 'primary' | 'outline' | string
  style?: StyleObject
}

export interface TestimonialProp {
  quote?: ValueProp
  author?: ValueProp
  role?: ValueProp
}

export interface ServiceHeroProps {
  renderAction?: 'preview' | 'live' | string
  tag?: ValueProp
  title?: ValueProp
  content?: ValueProp
  image?: ValueProp
  buttons?: ButtonProp[]
  testimonial?: TestimonialProp
  className?: string
  theme?: ColorPalette
  inlineEditor?: (
    event: React.MouseEvent<HTMLElement>,
    props: ServiceHeroProps,
    key: string,
  ) => void
}

type DefaultPropsType = Required<
  Omit<ServiceHeroProps, 'renderAction' | 'inlineEditor'>
> & {
  // keep inlineEditor optional
  inlineEditor?: ServiceHeroProps['inlineEditor']
}

const defaultProps: DefaultPropsType = {
  tag: { value: 'Services', style: {} },
  title: {
    value: 'Our all-in-one digital solutions empower your business growth',
    style: {},
  },
  content: {
    value:
      'Simplify your workflow with our comprehensive suite of services — from web development to digital marketing. We help you manage your projects and deliver impactful results.',
    style: {},
  },
  image: {
    value:
      'https://img.freepik.com/free-photo/serious-businessman-working-laptop-office_1262-15501.jpg',
    alt: 'Business Strategy',
    style: {},
  },
  buttons: [
    {
      label: 'Book a Consultation →',
      href: '#contact',
      variant: 'primary',
      style: {},
    },
    {
      label: 'View Our Services →',
      href: '#services',
      variant: 'outline',
      style: {},
    },
  ],
  testimonial: {
    quote: {
      value: '"Working with our team transformed my business strategy."',
      style: {},
    },
    author: { value: 'John Smith', style: {} },
    role: { value: 'CEO, VisionTech', style: {} },
  },
  className: '',
  inlineEditor: undefined,
  theme: {
    name: 'Royal Indigo',
    colors: ['#4a6cf7', '#E0E7FF', '#F5F3FF', '#111827'], // main, light, background, dark
    text: '#111827', // dark neutral text for light background
    textColors: ['#FFFFFF', '#111827', '#111827', '#FFFFFF'], // matching contrast
    cardColors: ['#FFFFFF', '#1E1B4B'], // white for light, deep indigo for dark
    isDark: false,
  },
}

/** --------------------------------
 * Helpers
 * -------------------------------- */

const extractValue = <T,>(
  input: T | ValueProp | undefined,
  fallback: T | '' = '' as T,
): T | string => {
  if (input == null) return fallback
  if (typeof input === 'string' || typeof input === 'number') return input
  if (typeof input === 'object' && 'value' in input)
    return (input as ValueProp).value ?? fallback
  return fallback
}

const resolveImageSrc = (img?: ValueProp | string | undefined) => {
  if (!img) return ''
  if (typeof img === 'string') return img
  return img.value as string
}

/** --------------------------------
 * Component
 * -------------------------------- */

const ServiceHeroBanner: React.FC<ServiceHeroProps> = (props) => {
  const isPreview = props?.renderAction === 'preview'
  const final: ServiceHeroProps = isPreview ? defaultProps : (props ?? {})

  const tag = extractValue(final.tag, defaultProps.tag.value) as string
  const title = extractValue(final.title, defaultProps.title.value) as string
  const content = extractValue(
    final.content,
    defaultProps.content.value,
  ) as string
  const imageSrc = resolveImageSrc(final.image ?? defaultProps.image)
  const imageAlt = extractValue(
    typeof final.image === 'object'
      ? (final.image as ValueProp).alt
      : undefined,
    defaultProps.image.alt,
  ) as string
  const buttons =
    Array.isArray(final.buttons) && final.buttons.length
      ? final.buttons
      : defaultProps.buttons
  const testimonial = final.testimonial ?? defaultProps.testimonial

  return (
    <section className='pt-28 pb-24 sm:pt-36 lg:pt-[170px] lg:pb-[120px] bg-[#111722] text-white'>
      <div className='mx-auto px-4 max-w-[1320px] grid grid-cols-1 md:grid-cols-2 gap-10 items-center'>
        <div className='flex flex-col gap-4'>
          {tag ? (
            <span className='bg-[#4a6cf7]/5 font-heading md:mb-4 mb-0 w-fit rounded-full px-5 py-2.5 text-base'>
              <span className='bg-[#4a6cf7] mr-2 inline-block h-2 w-2 rounded-full'></span>
              {tag}
            </span>
          ) : null}

          <h1
            className='text-white text-4xl md:text-5xl leading-tight font-extrabold m-0'
            style={{
              ...(final.title?.style as React.CSSProperties),
            }}
            onClick={
              typeof final.inlineEditor === 'function'
                ? (e) => final.inlineEditor!(e, final, 'title')
                : undefined
            }
          >
            {title.split(' ').map((word, i) =>
              /solutions/i.test(word) ? (
                <span key={i} className='text-[#4a6cf7]'>
                  {' '}
                  {word}{' '}
                </span>
              ) : (
                <span key={i}> {word} </span>
              ),
            )}
          </h1>

          <p
            className='text-[#79808a] text-lg max-w-[640px]'
            style={{
              ...(final.content?.style as React.CSSProperties),
            }}
            onClick={
              typeof final.inlineEditor === 'function'
                ? (e) => final.inlineEditor!(e, final, 'content')
                : undefined
            }
          >
            {content}
          </p>

          <div className='flex gap-3 flex-wrap pt-3'>
            {buttons.map((b, i) => {
              const label = b?.label ?? `button-${i + 1}`
              const href = b?.href ?? '#'
              const variant = b?.variant ?? 'primary'

              // keep dynamic theme colors (fall back to Tailwind classes)
              const themeInline =
                i === 0
                  ? {
                      background: final?.theme?.colors?.[0],
                      color: final?.theme?.textColors?.[0],
                    }
                  : {
                      background: final?.theme?.colors?.[1],
                      color: final?.theme?.textColors?.[1],
                    }

              const baseClass =
                variant === 'outline'
                  ? 'bg-transparent px-5 py-3 rounded-md font-semibold border border-[rgba(99,102,241,0.5)] text-[#4a6cf7]'
                  : 'px-5 py-3 rounded-md font-semibold text-white'

              const defaultPrimaryClass =
                variant === 'outline' ? '' : 'bg-[#4a6cf7]'

              const className = `${baseClass} ${defaultPrimaryClass}`

              const inlineStyle = {
                ...themeInline,
                ...(b?.style as React.CSSProperties),
              }

              return href ? (
                <a
                  key={i}
                  href={href}
                  className={className}
                  style={inlineStyle as any}
                  onClick={
                    typeof final.inlineEditor === 'function'
                      ? (e) =>
                          final.inlineEditor!(e, final, `buttons[${i}].value`)
                      : undefined
                  }
                >
                  {label}
                </a>
              ) : (
                <button
                  key={i}
                  type='button'
                  className={className}
                  style={inlineStyle as any}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        <div className='relative rounded-xl overflow-hidden shadow-2xl'>
          {imageSrc ? (
            <div className='relative w-full md:h-[460px] h-[360px]'>
              <img
                src={imageSrc}
                alt={imageAlt || 'Service image'}
                className='w-full h-full object-cover block opacity-95'
                onClick={
                  typeof final.inlineEditor === 'function'
                    ? (e) => final.inlineEditor!(e, final, 'image')
                    : undefined
                }
              />
            </div>
          ) : (
            <div className='w-full h-[360px] bg-[#0b1220]' />
          )}

          {testimonial && (testimonial.quote || testimonial.author) ? (
            <div className='absolute inset-0 flex flex-col justify-end md::p-6 p-4 bg-linear-to-b from-transparent to-black/80'>
              {testimonial.quote ? (
                <p
                  className='text-white text-xl font-extrabold m-0 leading-tight'
                  onClick={
                    typeof final.inlineEditor === 'function'
                      ? (e) =>
                          final.inlineEditor!(e, final, 'testimonial.quote')
                      : undefined
                  }
                  style={final.testimonial?.quote?.style}
                >
                  {extractValue(testimonial.quote as any, '')}
                </p>
              ) : null}
              <span
                className='mt-2 text-[#79808a] text-sm'
                onClick={
                  typeof final.inlineEditor === 'function'
                    ? (e) =>
                        final.inlineEditor!(
                          e,
                          final,
                          testimonial.author
                            ? 'testimonial.author'
                            : 'testimonial.role',
                        )
                    : undefined
                }
                style={
                  testimonial.author
                    ? final.testimonial?.author?.style
                    : final.testimonial?.role?.style
                }
              >
                {[
                  testimonial.author
                    ? extractValue(testimonial.author as any, '')
                    : '',
                  testimonial.role
                    ? ` — ${extractValue(testimonial.role as any, '')}`
                    : '',
                ].join('')}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export default ServiceHeroBanner
