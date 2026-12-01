'use client'

import { useCallback, useEffect, useRef, type RefObject } from 'react'

export interface UseVisibleLoopOptions {
  enabled?: boolean
}

/**
 * Runs a requestAnimationFrame loop while the target element is intersecting
 * the viewport and the frame callback returns true. Call `wake()` to restart.
 */
export function useVisibleLoop(
  ref: RefObject<HTMLElement | null>,
  onFrame: (dt: number) => boolean,
  options: UseVisibleLoopOptions = {}
) {
  const { enabled = true } = options
  const frameRef = useRef(onFrame)
  frameRef.current = onFrame

  const stateRef = useRef({
    raf: 0,
    last: 0,
    visible: true,
    enabled,
  })
  stateRef.current.enabled = enabled

  const stop = useCallback(() => {
    const st = stateRef.current
    if (st.raf) {
      window.cancelAnimationFrame(st.raf)
      st.raf = 0
    }
    st.last = 0
  }, [])

  const wake = useCallback(() => {
    const st = stateRef.current
    if (!st.enabled || !st.visible || st.raf || typeof window === 'undefined') return
    const tick = (now: number) => {
      st.raf = 0
      if (!st.enabled || !st.visible) {
        st.last = 0
        return
      }
      const dt = st.last ? Math.min(0.05, Math.max(0, (now - st.last) / 1000)) : 1 / 60
      st.last = now
      const busy = frameRef.current(dt)
      if (busy && st.enabled && st.visible) {
        st.raf = window.requestAnimationFrame(tick)
      } else {
        st.last = 0
      }
    }
    st.raf = window.requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const st = stateRef.current
    const io = new IntersectionObserver(
      ([entry]) => {
        st.visible = !!entry?.isIntersecting
        if (st.visible && st.enabled) {
          wake()
        } else if (!st.visible) {
          stop()
        }
      },
      { threshold: 0.01 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      stop()
    }
  }, [ref, wake, stop])

  useEffect(() => {
    if (enabled) {
      wake()
    } else {
      stop()
    }
  }, [enabled, wake, stop])

  return { wake, stop }
}
