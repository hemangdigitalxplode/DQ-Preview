import React from 'react'
import { ValueProp } from '@/utils/type'

export interface TimelineItem {
  id?: string | number
  date?: ValueProp
  title?: ValueProp
  description?: ValueProp
  icon?: ValueProp
  position?: 'left' | 'right' | boolean
}

export interface AboutProps {
  renderAction?: 'preview' | 'live' | string
  title?: ValueProp
  subTitle?: ValueProp
  content?: ValueProp
  image?: ValueProp
  timelineItems?: TimelineItem[]
  inlineEditor?: (
    event: React.MouseEvent<HTMLElement>,
    props: AboutProps,
    key: string,
  ) => void
}

type DefaultPropsType = Required<
  Omit<AboutProps, 'renderAction' | 'inlineEditor'>
> & {
  inlineEditor?: AboutProps['inlineEditor']
}

const defaultProps: DefaultPropsType = {
  title: { value: 'Our Journey', style: {} },
  subTitle: { value: 'Company Timeline', style: {} },
  content: {
    value:
      'Milestones that shaped our growth — from first steps to major achievements.',
    style: {},
  },
  image: {
    value:
      'https://fastly.picsum.photos/id/866/1200/800.jpg?hmac=rcadCENKh4rD6MAp6V_ma-AyWv641M4iiOpe1RyFHeI',
    alt: 'Team working together',
    style: {},
  },
  timelineItems: [
    {
      id: 't1',
      date: { value: 'Jan 2010', style: {} },
      title: { value: 'Founded', style: {} },
      description: {
        value:
          'We started as a small team with a big idea — building digital products that matter.',
        style: {},
      },
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
      position: 'left',
    },
    {
      id: 't2',
      date: { value: 'Aug 2013', style: {} },
      title: { value: 'First Product Launch', style: {} },
      description: {
        value:
          'Launched our first platform — gained early adopters and learned fast.',
        style: {},
      },
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
      position: 'right',
    },
    {
      id: 't3',
      date: { value: 'May 2018', style: {} },
      title: { value: 'Global Expansion', style: {} },
      description: {
        value:
          'Opened new offices and expanded our team, focusing on scalable solutions.',
        style: {},
      },
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
      position: 'left',
    },
    {
      id: 't4',
      date: { value: '2024', style: {} },
      title: { value: 'Today & Beyond', style: {} },
      description: {
        value:
          'Continuing to innovate — focused on product excellence, people, and impact.',
        style: {},
      },
      icon: {
        type: 'fontawesome',
        value: 'user-tie',
        library: 'fas',
        style: {},
      },
      position: 'right',
    },
  ],
  inlineEditor: undefined,
}

/** --------------------------------
 * Timeline Component
 * -------------------------------- */
const Timeline: React.FC<AboutProps> = (props) => {
  const isPreview = props?.renderAction === 'preview'
  // merge defaults with incoming props (preview uses defaultProps as-is)
  const final = isPreview ? defaultProps : { ...defaultProps, ...(props ?? {}) }

  return (
    <section className='bg-[#111722] text-white py-16 px-4'>
      <div className='max-w-[1320px] mx-auto'>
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
              History
            </span>

            <h2
              className='mb-5 text-3xl font-semibold sm:text-4xl md:text-[50px] md:leading-[60px]'
              style={final.title.style}
              onClick={
                typeof final.inlineEditor === 'function'
                  ? (e) => final.inlineEditor!(e, final, 'title')
                  : undefined
              }
            >
              {final.title.value}
            </h2>
            <p
              className='mt-3 text-[#79808a] max-w-2xl mx-auto'
              style={final.content.style}
              onClick={
                typeof final.inlineEditor === 'function'
                  ? (e) => final.inlineEditor!(e, final, 'content')
                  : undefined
              }
            >
              {final.content.value}
            </p>
          </div>

          <div className='relative md:py-10 py-6'>
            <div className='hidden md:block absolute left-1/2 top-0 -translate-x-1/2 w-px bg-slate-200 h-full'></div>

            <div className='md:space-y-12 space-y-8'>
              {final.timelineItems.map((item: TimelineItem, idx: number) => {
                return (
                  <div key={idx}>
                    {idx % 2 === 0 ? (
                      <div className='md:grid md:grid-cols-2 md:items-start'>
                        <div className='md:pr-8 md:text-right relative'>
                          <h3
                            className='text-2xl font-semibold'
                            onClick={
                              typeof final.inlineEditor === 'function'
                                ? (e) =>
                                    final.inlineEditor!(
                                      e,
                                      final,
                                      `timelineItems[${idx}].title`,
                                    )
                                : undefined
                            }
                            style={item.title?.style}
                          >
                            {item.title?.value}
                          </h3>
                          {/* <p className='text-sm text-[#79808a] mt-1'>
                            {item.description?.value}
                          </p> */}
                          <div className='inline-block mt-3'>
                            <span
                              className='inline-block text-xs py-1 px-3 rounded-full bg-[#4a6cf7] text-white font-medium'
                              onClick={
                                typeof final.inlineEditor === 'function'
                                  ? (e) =>
                                      final.inlineEditor!(
                                        e,
                                        final,
                                        `timelineItems[${idx}].date`,
                                      )
                                  : undefined
                              }
                              style={item.date?.style}
                            >
                              {item.date?.value}
                            </span>
                          </div>
                          <p
                            className='mt-4 text-sm text-[#79808a] leading-relaxed'
                            onClick={
                              typeof final.inlineEditor === 'function'
                                ? (e) =>
                                    final.inlineEditor!(
                                      e,
                                      final,
                                      `timelineItems[${idx}].description`,
                                    )
                                : undefined
                            }
                            style={item.description?.style}
                          >
                            {item.description?.value}
                          </p>

                          <div className='md:col-span-1 flex md:justify-center absolute top-0 -right-2'>
                            <div className='md:hidden flex items-center'>
                              <div className='w-1 bg-slate-200 h-full'></div>
                            </div>
                            <div className='hidden md:flex flex-col items-center'>
                              <div className='w-4 h-4 rounded-full bg-[#4a6cf7] border border-white'></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className='md:grid md:grid-cols-2 md:items-start'>
                        <div className='hidden md:block'></div>
                        <div className='relative md:pl-8'>
                          <h3
                            className='text-2xl font-semibold'
                            onClick={
                              typeof final.inlineEditor === 'function'
                                ? (e) =>
                                    final.inlineEditor!(
                                      e,
                                      final,
                                      `timelineItems[${idx}].title`,
                                    )
                                : undefined
                            }
                            style={item.title?.style}
                          >
                            {item.title?.value}
                          </h3>
                          {/* <p className='text-sm text-[#79808a] mt-1'>
                            Stanford University | New York
                          </p> */}
                          <div className='inline-block mt-3'>
                            <span
                              className='inline-block text-xs py-1 px-3 rounded-full bg-[#4a6cf7] text-white font-medium'
                              onClick={
                                typeof final.inlineEditor === 'function'
                                  ? (e) =>
                                      final.inlineEditor!(
                                        e,
                                        final,
                                        `timelineItems[${idx}].date`,
                                      )
                                  : undefined
                              }
                              style={item.date?.style}
                            >
                              {item.date?.value}
                            </span>
                          </div>
                          <p
                            className='mt-4 text-sm text-[#79808a] leading-relaxed'
                            onClick={
                              typeof final.inlineEditor === 'function'
                                ? (e) =>
                                    final.inlineEditor!(
                                      e,
                                      final,
                                      `timelineItems[${idx}].description`,
                                    )
                                : undefined
                            }
                            style={item.description?.style}
                          >
                            {item.description?.value}
                          </p>

                          <div className='md:col-span-1 flex md:justify-center absolute top-0 -left-2'>
                            <div className='hidden md:flex flex-col items-center'>
                              <div className='w-4 h-4 rounded-full bg-[#4a6cf7] border border-white'></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}

              {/* <div className="md:grid md:grid-cols-2 md:items-start">
                <div className="md:pr-8 md:text-right relative">
                  <h3 className="text-2xl font-semibold">UI/UX Designer</h3>
                  <p className="text-sm text-[#79808a] mt-1">
                    Google INC | New York
                  </p>
                  <div className="inline-block mt-3">
                    <span className="inline-block text-xs py-1 px-3 rounded-full bg-[#4a6cf7] text-white font-medium">
                      2011 - 2013
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-[#79808a] leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                    sed do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua.
                  </p>

                  <div className="md:col-span-1 flex md:justify-center absolute top-0 -right-2">
                    <div className="md:hidden flex items-center">
                      <div className="w-1 bg-slate-200 h-full"></div>
                    </div>
                    <div className="hidden md:flex flex-col items-center">
                      <div className="w-4 h-4 rounded-full bg-[#4a6cf7] border border-white"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:grid md:grid-cols-2 md:items-start">
                <div className="hidden md:block"></div>
                <div className="relative md:pl-8">
                  <h3 className="text-2xl font-semibold">
                    Specialization Course
                  </h3>
                  <p className="text-sm text-[#79808a] mt-1">
                    Stanford University | New York
                  </p>
                  <div className="inline-block mt-3">
                    <span className="inline-block text-xs py-1 px-3 rounded-full bg-[#4a6cf7] text-white font-medium">
                      2017 - 2018
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-[#79808a] leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                    sed do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua.
                  </p>

                  <div className="md:col-span-1 flex md:justify-center absolute top-0 -left-2">
                    <div className="hidden md:flex flex-col items-center">
                      <div className="w-4 h-4 rounded-full bg-[#4a6cf7] border border-white"></div>
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Timeline
