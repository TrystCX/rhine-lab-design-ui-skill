import { useEffect, useRef, useState, type ReactNode } from 'react'

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

/**
 * 位权锚定独立滚轮数字（纯 CSS GPU translate3d，零外部动效库）
 */
export function RollingNumber({ value, className }: { value: number; className?: string }) {
  const str = String(Math.max(0, Math.round(value)))

  if (prefersReducedMotion()) {
    return <span className={`num ${className ?? ''}`.trim()}>{str}</span>
  }

  return (
    <span className={`rl-rolling-num num ${className ?? ''}`.trim()} aria-label={str}>
      {str.split('').map((ch, idx) => {
        const digit = Number(ch)
        const placeKey = str.length - 1 - idx
        if (Number.isNaN(digit)) {
          return (
            <span key={`sep-${placeKey}`} aria-hidden="true">
              {ch}
            </span>
          )
        }
        return (
          <span key={`d-${placeKey}`} className="rl-rolling-col" aria-hidden="true">
            <span className="rl-rolling-track" style={{ transform: `translate3d(0, ${-digit * 10}%, 0)` }}>
              {DIGITS.map((d) => (
                <span key={d} className="rl-rolling-digit">
                  {d}
                </span>
              ))}
            </span>
          </span>
        )
      })}
    </span>
  )
}

/**
 * 原生 grid-template-rows: 0fr -> 1fr 平滑折叠容器（收起后卸载子树，可随时打断）
 */
export function RhineCollapse({
  open,
  className,
  children,
}: {
  open: boolean
  className?: string
  children: ReactNode
}) {
  const [rendered, setRendered] = useState(open)
  const [prevOpen, setPrevOpen] = useState(open)
  const [animateEnter, setAnimateEnter] = useState(false)
  const closeTimerRef = useRef<number | null>(null)

  if (open !== prevOpen) {
    setPrevOpen(open)
    if (open) {
      setRendered(true)
      setAnimateEnter(true)
    } else if (prefersReducedMotion()) {
      setRendered(false)
    }
  }

  useEffect(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    if (!open && rendered) {
      closeTimerRef.current = window.setTimeout(() => {
        closeTimerRef.current = null
        setRendered(false)
      }, 220)
    }
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
        closeTimerRef.current = null
      }
    }
  }, [open, rendered])

  if (!rendered) return null

  return (
    <div
      className={`rl-collapse-grid${open ? ' is-open' : ''}${className ? ` ${className}` : ''}`}
      data-open={open ? 'true' : 'false'}
      data-animate-in={animateEnter ? 'true' : 'false'}
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && !open) {
          if (closeTimerRef.current !== null) {
            window.clearTimeout(closeTimerRef.current)
            closeTimerRef.current = null
          }
          setRendered(false)
        }
      }}
    >
      <div className="rl-collapse-inner">{children}</div>
    </div>
  )
}

/**
 * 观察窗顶部精密基准标尺（纯 CSS stroke-dashoffset，落定静止零发光）
 */
export function HeroCalibratorSvg() {
  return (
    <svg className="hero-calibrator-svg" viewBox="0 0 640 90" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path className="hero-cal-line hero-cal-main" d="M 12 14 H 196 L 208 26 H 628" stroke="currentColor" strokeWidth="1" pathLength={1} />
      <path className="hero-cal-line hero-cal-tick-l" d="M 12 8 V 20 M 6 14 H 18" stroke="currentColor" strokeWidth="1" pathLength={1} />
      <path className="hero-cal-line hero-cal-tick-r" d="M 628 20 V 32 M 616 26 H 628" stroke="currentColor" strokeWidth="1" pathLength={1} />
      <rect className="hero-cal-dot" x="194" y="12" width="4" height="4" fill="var(--rl-accent-signal)" />
    </svg>
  )
}
