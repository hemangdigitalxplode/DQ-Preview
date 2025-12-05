'use client'

import React, { useEffect, useState } from 'react'

type Props = {
  initialElements: React.ReactNode[]
  slug: string
  id: string
  fontClassName?: string
}

export default function ClientView({
  initialElements,
  slug,
  id,
  fontClassName,
}: Props) {
  const [elements] = useState<React.ReactNode[]>(initialElements)
  const [loading, setLoading] = useState<boolean>(false)
  const [err, setErr] = useState<string | null>(null)
  console.log('id :>> ', id)

  useEffect(() => {
    let mounted = true

    async function enhance() {
      try {
        setLoading(true)
      } catch (error) {
        if (mounted) {
          const message =
            error instanceof Error ? error.message : 'Unknown error'
          setErr(message)
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    enhance()
    return () => {
      mounted = false
    }
  }, [slug])

  if (err) return <div style={{ color: 'red' }}>Error: {err}</div>
  if (loading && elements.length === 0) return <div>Loading…</div>

  return <div className={fontClassName ?? undefined}>{elements}</div>
}
