import { useEffect, useState } from 'react'
import { DEPT_MAP, type ArchiveRecord, type ThemeMode } from '../data/archives'
import { HeroCalibratorSvg } from './RhineMotion'

interface ArchiveDetailModalProps {
  record: ArchiveRecord
  mode: ThemeMode
  onClose: () => void
  onFilterDepartment: (deptCode: string) => void
}

export function ArchiveDetailModal({ record, mode, onClose, onFilterDepartment }: ArchiveDetailModalProps) {
  const [reveal, setReveal] = useState(0.28)
  const [dragging, setDragging] = useState(false)

  const dept = DEPT_MAP.get(record.department)
  const accent = mode === 'dark' ? dept?.accentDark ?? '#F2743B' : dept?.accentLight ?? '#E85D1F'

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  const handleSlide = (clientX: number, el: HTMLDivElement) => {
    const rect = el.getBoundingClientRect()
    const ratio = (clientX - rect.left) / rect.width
    setReveal(Math.min(1, Math.max(0.05, ratio)))
  }

  const blurPx = Math.max(0, (1 - reveal) * 5)
  const translatePct = Math.round(reveal * 92)

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="detail-modal-sheet">
        <div className="detail-modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span className="dept-stamp mono">
              <span className="dept-swatch" style={{ backgroundColor: accent }} aria-hidden="true" />
              {record.department}
            </span>
            <span className="archive-code mono">{record.code}</span>
            <span className="status-tag" data-tone={record.statusTone}>
              <span className="status-tag-dot" aria-hidden="true" />
              {record.status}
            </span>
          </div>
          <button type="button" className="detail-modal-close" onClick={onClose} aria-label="关闭档案详情">
            ×
          </button>
        </div>

        <div className="detail-body">
          <div>
            <div className="mono" style={{ fontSize: 'var(--rl-text-mono)', color: 'var(--rl-ink-muted)' }}>
              {record.protocol} · 密级：{record.clearance} · 更新于 {record.updatedAt}
            </div>
            <h2 id="detail-modal-heading" className="detail-title">
              {record.title}
            </h2>
          </div>

          <p className="detail-summary">{record.summary}</p>

          {/* 本页唯一使用 backdrop-filter 的局部物理光学玻璃观察窗 */}
          <div
            className="optical-stage"
            onPointerDown={(e) => {
              setDragging(true)
              e.currentTarget.setPointerCapture(e.pointerId)
              handleSlide(e.clientX, e.currentTarget)
            }}
            onPointerMove={(e) => {
              if (!dragging) return
              handleSlide(e.clientX, e.currentTarget)
            }}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
          >
            <HeroCalibratorSvg />
            <span className="optical-watermark" aria-hidden="true">
              {record.department}
            </span>

            <div className="optical-content" style={{ filter: `blur(${blurPx.toFixed(1)}px)` }}>
              <div className="mono" style={{ fontSize: 'var(--rl-text-mono)', color: 'var(--rl-accent-text)', fontWeight: 600 }}>
                OBSERVATION BRIEFING // 光学解封简报
              </div>
              <p className="optical-brief-text">{record.briefing}</p>

              <div className="flat-spectrum" aria-hidden="true">
                {record.spectrum.map((val, i) => {
                  const color = i === 5 || i === 8 ? accent : i === 2 ? 'var(--rl-teal)' : 'var(--rl-ink)'
                  return (
                    <span
                      key={i}
                      className="flat-spectrum-bar"
                      style={{
                        height: `${Math.max(18, val)}%`,
                        backgroundColor: color,
                        transform: `scaleY(${(0.55 + reveal * 0.45).toFixed(3)})`,
                      }}
                    />
                  )
                })}
              </div>
            </div>

            <div className="optical-glass-cover" style={{ transform: `translate3d(${translatePct}%, 0, 0)` }}>
              <div className="optical-glass-top mono">
                <span>OPTICAL COVER · nD 1.518</span>
                <span>{Math.round(reveal * 100)}%</span>
              </div>
              <div className="optical-glass-pill">
                <span className="dept-swatch" style={{ backgroundColor: 'var(--rl-accent-signal)' }} aria-hidden="true" />
                <span>{reveal > 0.82 ? '观察窗已展开 · 全文清晰' : '按住向右滑移光学盖板'}</span>
              </div>
            </div>
          </div>

          <div className="optical-slider-row mono">
            <span>MASK</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(reveal * 100)}
              onChange={(e) => setReveal(Number(e.target.value) / 100)}
              aria-label="调节光学玻璃盖板位置"
              className="rl-range"
            />
            <span>CLEAR {Math.round(reveal * 100)}%</span>
          </div>

          <div className="detail-telemetry">
            {record.telemetry.map((t) => (
              <div key={t.label} className="telemetry-cell">
                <div className="telemetry-label">{t.label}</div>
                <div className="telemetry-val mono">{t.value}</div>
              </div>
            ))}
          </div>

          <div className="related-row">
            <span style={{ fontSize: 'var(--rl-text-meta)', color: 'var(--rl-ink-muted)' }}>协作科室：</span>
            {record.relatedDepts.map((code) => {
              const rd = DEPT_MAP.get(code)
              const rColor = mode === 'dark' ? rd?.accentDark : rd?.accentLight
              return (
                <button
                  key={code}
                  type="button"
                  className="btn-ghost btn-sm"
                  onClick={() => {
                    onFilterDepartment(code)
                    onClose()
                  }}
                >
                  <span className="dept-swatch" style={{ backgroundColor: rColor }} aria-hidden="true" />
                  <span>{rd ? `${rd.name} (${code})` : code}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
