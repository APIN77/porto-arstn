'use client'

import { useEffect, useState } from 'react'
import type { BjorkTone } from './palette'

/**
 * Resolves the active tone from the explicit prop or the document's dark mode class.
 */
export function useBjorkTone(explicit?: BjorkTone): BjorkTone {
  const [detected, setDetected] = useState<BjorkTone>('light')

  useEffect(() => {
    if (explicit) return
    const root = document.documentElement
    const sync = () => {
      setDetected(root.classList.contains('dark') ? 'dark' : 'light')
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [explicit])

  return explicit ?? detected
}
