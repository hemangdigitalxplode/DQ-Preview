'use client'

import React from 'react'
import { ValueProp } from '@/utils/type'

/* --------------------------------
 * Types
 * -------------------------------- */
type ClientlogoItem = {
  image: ValueProp
}

export interface ClientlogoProps {
  items: ClientlogoItem[]
  renderAction?: 'preview' | 'live'
}

/* --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<Omit<ClientlogoProps, 'renderAction'>> = {
  items: [
    {
      image: {
        value:
          'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/Logo-Client-2.png',
        alt: 'Client 1',
        style: {},
      },
    },
    {
      image: {
        value:
          'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/Logo-Client-5.png',
        alt: 'Client 2',
        style: {},
      },
    },
    {
      image: {
        value:
          'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/Logo-Client-4.png',
        alt: 'Client 3',
        style: {},
      },
    },
    {
      image: {
        value:
          'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/Logo-Client-1.png',
        alt: 'Client 4',
        style: {},
      },
    },
    {
      image: {
        value:
          'https://adornix.tokotema.xyz/wp-content/uploads/2025/07/Logo-Client-3.png',
        alt: 'Client 5',
        style: {},
      },
    },
  ],
}

/* --------------------------------
 * COMPONENT
 * -------------------------------- */
const Clientlogo: React.FC<ClientlogoProps> = (props) => {
  const p =
    props?.renderAction === 'preview' ? defaultProps : (props ?? defaultProps)

  const finalItems = [...p.items, ...p.items] // duplicate for infinite loop

  return (
    <section className='bg-[#f7f3ef] py-14 px-4'>
      <div className='max-w-6xl mx-auto'>
        {/* Infinite Auto Scroll Wrapper */}
        <div className='overflow-hidden'>
          <div className='flex gap-12 animate-slide'>
            {finalItems.map((item, i) => (
              <img
                key={i}
                src={item.image.value}
                alt={item.image.alt}
                style={item.image.style}
                className='h-16 object-contain opacity-60 hover:opacity-100 transition duration-300'
              />
            ))}
          </div>
        </div>
      </div>

      {/* Slider Animation */}
      <style>{`
        @keyframes slide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-slide {
          width: max-content;
          animation: slide 20s linear infinite;
        }
      `}</style>
    </section>
  )
}

export default Clientlogo
