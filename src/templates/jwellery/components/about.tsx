import { ValueProp } from '@/utils/type'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export interface AboutProps {
  renderAction?: 'preview' | 'live' | string
  title: ValueProp
  subTitle: ValueProp
  content?: ValueProp
  image?: ValueProp
  year: { title: ValueProp; subTitle: ValueProp }
  award: { title: ValueProp; subTitle: ValueProp }
  project: { title: ValueProp; subTitle: ValueProp }
  client: { title: ValueProp; subTitle: ValueProp }
  anchor: ValueProp
}

/** --------------------------------
 * Default Preview Data
 * -------------------------------- */
const defaultProps: Required<Omit<AboutProps, 'renderAction'>> = {
  title: {
    value: 'About Us',
    style: {},
  },
  subTitle: {
    value: 'The Tale of Our Achievement Story',
    style: {},
  },
  content: {
    value:
      'Our achievement story is a testament to teamwork and perseverance. Together, we have overcome challenges, celebrated victories, and created a narrative of progress and success.',
    style: {},
  },
  year: {
    title: {
      value: '33+ Years',
      style: {},
    },
    subTitle: {
      value: 'Influencing Digital Landscapes Together',
      style: {},
    },
  },
  award: {
    title: {
      value: '26+ Awards',
      style: {},
    },
    subTitle: {
      value: 'Our Dedication to Innovation Wins Understanding',
      style: {},
    },
  },
  project: {
    title: {
      value: '125+ Projects',
      style: {},
    },
    subTitle: {
      value: 'Excellence Achieved Through Success',
      style: {},
    },
  },
  client: {
    title: {
      value: '99% Happy Clients',
      style: {},
    },
    subTitle: {
      value: 'Mirrors our Focus on Client Satisfaction',
      style: {},
    },
  },
  anchor: {
    value: 'Read More →',
    style: {},
    path: '/',
  },
  image: {
    value:
      'https://img.freepik.com/free-photo/group-people-working-together-project_23-2149304238.jpg',
    alt: 'Achievement Story',
    style: {},
  },
}

const styles: { [k: string]: React.CSSProperties } = {
  section: {
    padding: '80px 0',
    background: '#0a0f14',
    color: '#ffffff',
  },
  container: {
    width: '100%',
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
    boxSizing: 'border-box',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: 48,
    alignItems: 'center',
  },
  gridTwoCol: {
    gridTemplateColumns: '1fr 1fr',
  },
  eyebrow: {
    fontSize: 14,
    fontWeight: 600,
    color: '#7c3aed',
    marginBottom: 8,
  },
  title: {
    fontSize: 40,
    lineHeight: 1.05,
    fontWeight: 800,
    margin: 0,
  },
  content: {
    marginTop: 16,
    color: '#94a3b8',
    maxWidth: 720,
    fontSize: 16,
    lineHeight: 1.6,
  },
  statsGrid: {
    marginTop: 40,
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: 20,
  },
  statsGridTwo: {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
  card: {
    padding: 24,
    borderRadius: 12,
    border: '1px solid rgba(148,163,184,0.06)',
    background: 'transparent',
    boxShadow: '0 6px 20px rgba(2,6,23,0.6)',
    transition: 'border-color 0.3s ease, transform 0.15s ease',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 600,
    margin: 0,
    color: '#ffffff',
  },
  cardSubtitle: {
    marginTop: 6,
    color: '#94a3b8',
    fontSize: 14,
  },
  cta: {
    display: 'inline-block',
    marginTop: 24,
    background: '#4f46e5',
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 600,
    padding: '10px 20px',
    borderRadius: 8,
    textDecoration: 'none',
  },
  imageWrapper: {
    borderRadius: 24,
    overflow: 'hidden',
    boxShadow: '0 20px 40px rgba(2,6,23,0.6)',
    border: '1px solid rgba(255,255,255,0.04)',
  },
  image: {
    display: 'block',
    width: '100%',
    height: '100%',
    objectFit: 'cover' as const,
  },
}

const About: React.FC<AboutProps> = (props) => {
  const finalProps =
    props?.renderAction === 'preview' ? defaultProps : (props ?? {})

  // Merge any dynamic style provided in props with our static styles
  const merged = {
    eyebrow: { ...styles.eyebrow, ...(finalProps.title?.style || {}) },
    title: { ...styles.title, ...(finalProps.subTitle?.style || {}) },
    content: { ...styles.content, ...(finalProps.content?.style || {}) },
    cardTitle: { ...styles.cardTitle },
    cardSubtitle: { ...styles.cardSubtitle },
    cta: { ...styles.cta, ...(finalProps.anchor?.style || {}) },
    image: { ...styles.image, ...(finalProps.image?.style || {}) },
  }

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={{ ...styles.grid, ...styles.gridTwoCol }}>
          <div>
            <p style={merged.eyebrow}>{finalProps?.title?.value}</p>
            <h2 style={merged.title}>{finalProps?.subTitle?.value}</h2>
            <p style={merged.content}>{finalProps?.content?.value}</p>

            <div style={{ ...styles.statsGrid, ...styles.statsGridTwo }}>
              <div style={styles.card}>
                <h3 style={styles.cardTitle}>
                  {finalProps?.year?.title?.value}
                </h3>
                <p style={styles.cardSubtitle}>
                  {finalProps?.year?.subTitle?.value}
                </p>
              </div>

              <div style={styles.card}>
                <h3 style={styles.cardTitle}>
                  {finalProps?.project?.title?.value}
                </h3>
                <p style={styles.cardSubtitle}>
                  {finalProps?.project?.subTitle?.value}
                </p>
              </div>

              <div style={styles.card}>
                <h3 style={styles.cardTitle}>
                  {finalProps?.award?.title?.value}
                </h3>
                <p style={styles.cardSubtitle}>
                  {finalProps?.award?.subTitle?.value}
                </p>
              </div>

              <div style={styles.card}>
                <h3 style={styles.cardTitle}>
                  {finalProps?.client?.title?.value}
                </h3>
                <p style={styles.cardSubtitle}>
                  {finalProps?.client?.subTitle?.value}
                </p>
              </div>
            </div>

            <Link href={finalProps?.anchor?.path || '#'} style={merged.cta}>
              {finalProps?.anchor?.value}
            </Link>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={styles.imageWrapper}>
              {/* Next/Image requires width/height for layout — using a responsive wrapper keeps it simple. */}
              <Image
                width={800}
                height={600}
                src={finalProps?.image?.value || ''}
                alt={finalProps?.image?.alt || ''}
                style={merged.image}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
