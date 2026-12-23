import { useRef } from 'react'
import { RhineEmblem } from './RhineEmblem'
import { RollingNumber } from './RhineMotion'
import { useSlidingIndicator } from '../hooks/useSlidingIndicator'
import type { ActiveView, ThemeMode } from '../data/archives'

interface TopBarProps {
  activeView: ActiveView
  mode: ThemeMode
  filteredCount: number
  totalCount: number
  onChangeView: (view: ActiveView) => void
  onToggleMode: () => void
}

const NAV_ITEMS: Array<{ key: ActiveView; label: string }> = [
  { key: 'archive', label: '档案检索' },
  { key: 'lineage', label: '科室谱系' },
  { key: 'brief', label: '技术简报' },
]

export function TopBar({ activeView, mode, filteredCount, totalCount, onChangeView, onToggleMode }: TopBarProps) {
  const navRef = useRef<HTMLElement>(null)
  const indicatorStyle = useSlidingIndicator(navRef, activeView, { selector: '.nav-tab.active', insetX: 10 })
  const isDark = mode === 'dark'

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <button
            type="button"
            className="brand"
            onClick={() => onChangeView('archive')}
            aria-label="返回档案检索台"
          >
            <RhineEmblem width={36} />
            <span className="brand-lockup">
              <span className="brand-title">莱茵生命科研档案</span>
              <span className="brand-sub mono">RHINE LAB // ARCHIVE</span>
            </span>
          </button>

          <nav ref={navRef} className="topbar-nav" aria-label="主导航">
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.key
              return (
                <button
                  key={item.key}
                  type="button"
                  className={`nav-tab${active ? ' active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onChangeView(item.key)}
                >
                  {item.label}
                </button>
              )
            })}
            <span className="nav-active-bar" style={indicatorStyle} aria-hidden="true" />
          </nav>
        </div>

        <div className="topbar-right">
          <span className="topbar-stat">
            <span>检索</span>
            <strong>
              <RollingNumber value={filteredCount} />
            </strong>
            <span className="num">/ {totalCount}</span>
          </span>

          <span className="rl-status-badge mono" title="前端基准：100% 缩放直出 · 零渐变雾斑">
            <span className="rl-status-dot" aria-hidden="true" />
            <span>SCALE 100%</span>
          </span>

          <div className="rl-switch-group" role="group" aria-label="明暗模式切换">
            <button
              type="button"
              className={`rl-mode-btn mono${isDark ? ' is-dark' : ''}`}
              aria-pressed={isDark}
              aria-label={isDark ? '切换为亮色模式（实验室冷白）' : '切换为暗色模式（哑光冷石墨）'}
              onClick={onToggleMode}
            >
              <span className="rl-mode-dot" aria-hidden="true" />
              <span>{isDark ? 'DARK' : 'LIGHT'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
