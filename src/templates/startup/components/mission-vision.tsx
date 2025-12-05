import React from 'react'
import { ValueProp } from '@/utils/type'

export interface FeatureProp {
  icon?: ValueProp
  title: ValueProp
  description: ValueProp
}

export interface AboutProps {
  renderAction?: 'preview' | 'live' | string
  title?: ValueProp
  content?: ValueProp
  image?: ValueProp
  features?: FeatureProp[]
  inlineEditor?: (
    event: React.MouseEvent<HTMLElement>,
    props: AboutProps,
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
  title: {
    value: 'Our Mission & Vision',
    style: {},
  },
  content: {
    value:
      'Our mission is to empower businesses through innovative digital solutions that drive growth, enhance user experience, and foster meaningful connections. Our vision is to be a global leader in digital transformation, setting benchmarks for excellence and creativity.',
    style: {},
  },
  image: {
    value:
      'https://img.freepik.com/free-photo/aerial-view-man-using-computer-laptop-wooden-table_53876-24824.jpg',
    alt: 'Mission and Vision - Team collaborating',
    style: {},
  },
  features: [
    {
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
      title: { value: 'Driven by Passion', style: {} },
      description: {
        value:
          'Our team’s enthusiasm fuels innovation and excellence in every project.',
        style: {},
      },
    },
    {
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
      title: { value: 'Global Perspective', style: {} },
      description: {
        value:
          'We bring worldwide experience and insights to create impactful results for our clients.',
        style: {},
      },
    },
    {
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
      title: { value: 'Building Lasting Partnerships', style: {} },
      description: {
        value:
          'We value trust and collaboration, ensuring long-term success for our partners and clients.',
        style: {},
      },
    },
  ],
  inlineEditor: undefined,
}

const MissionVision: React.FC<AboutProps> = (props) => {
  const isPreview = props?.renderAction === 'preview'
  const finalProps = isPreview ? defaultProps : (props ?? {})

  const imgSrc = finalProps.image?.value || defaultProps.image.value
  const imgAlt = finalProps.image?.alt || defaultProps.image.alt || ''

  const features =
    finalProps.features && finalProps.features.length
      ? finalProps.features
      : defaultProps.features

  return (
    <section className='pt-28 pb-24 sm:pt-36 lg:pt-[170px] lg:pb-[120px] bg-[#111722] text-white'>
      <div className='mx-auto px-4 max-w-[1320px] grid grid-cols-1 lg:grid-cols-2 md:gap-12 gap-8 items-center'>
        <div className='rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(2,6,23,0.6)] border border-white/5 md:h-[440px] h-[340px] relative'>
          <img
            src={imgSrc}
            alt={imgAlt}
            className='w-full h-full object-cover block'
            onClick={
              typeof finalProps.inlineEditor === 'function'
                ? (e) => finalProps.inlineEditor!(e, finalProps, 'image')
                : undefined
            }
          />
        </div>

        <div className='relative pt-0 lg:pt-16'>
          {/* <span
            className='
                absolute top-0 left-0
                leading-none font-extrabold
                bg-linear-to-b from-[#4a6cf766]/40 to-[#4a6cf766]/0
                bg-clip-text text-transparent
                opacity-50 md:text-[95px] text-3xl
              '
          >
            Mission
          </span> */}
          {/* <p
            className='text-[#4a6cf7] font-semibold mb-2 text-sm'
            onClick={
              typeof finalProps.inlineEditor === 'function'
                ? (e) => finalProps.inlineEditor!(e, finalProps, 'title')
                : undefined
            }
          >
            {finalProps.title?.value || defaultProps.title.value}
          </p> */}

          <h2
            className='text-[36px] leading-[1.05] font-extrabold m-0'
            onClick={
              typeof finalProps.inlineEditor === 'function'
                ? (e) => finalProps.inlineEditor!(e, finalProps, 'title')
                : undefined
            }
            style={finalProps.title?.style}
          >
            {finalProps.title?.value || defaultProps.title.value}
          </h2>

          <p
            className='mt-4 text-[#79808a] max-w-[720px] text-base leading-[1.7]'
            onClick={
              typeof finalProps.inlineEditor === 'function'
                ? (e) => finalProps.inlineEditor!(e, finalProps, 'content')
                : undefined
            }
            style={finalProps.content?.style}
          >
            {finalProps.content?.value || defaultProps.content.value}
          </p>

          <div className='mt-7 flex flex-col gap-4'>
            {features.map((item, index) => {
              const featureTitle =
                typeof item.title === 'string'
                  ? item.title
                  : item.title?.value || 'Feature'
              const featureDesc =
                typeof item.description === 'string'
                  ? item.description
                  : item.description?.value || ''

              return (
                <div key={index} className='flex gap-4 items-start'>
                  <div className='w-12 h-12 flex items-center justify-center rounded-full bg-[rgba(79,70,229,0.08)] border border-[rgba(79,70,229,0.18)] text-[#ffff] shrink-0'>
                    {item?.icon && (
                      <i
                        className={`${item?.icon.library} fa-${item.icon.value} text-2xl`}
                      ></i>
                    )}
                  </div>

                  <div>
                    <h4
                      className='m-0 text-[18px] font-bold'
                      onClick={
                        typeof finalProps.inlineEditor === 'function'
                          ? (e) =>
                              finalProps.inlineEditor!(
                                e,
                                finalProps,
                                `features[${index}].title`,
                              )
                          : undefined
                      }
                      style={item.title.style}
                    >
                      {featureTitle}
                    </h4>
                    <p
                      className='mt-1 text-[#79808a] text-sm'
                      onClick={
                        typeof finalProps.inlineEditor === 'function'
                          ? (e) =>
                              finalProps.inlineEditor!(
                                e,
                                finalProps,
                                `features[${index}].description`,
                              )
                          : undefined
                      }
                      style={item.description.style}
                    >
                      {featureDesc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MissionVision
