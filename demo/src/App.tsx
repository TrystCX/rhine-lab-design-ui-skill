import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ARCHIVES,
  DEPARTMENTS,
  DEPT_MAP,
  type ActiveView,
  type ArchiveRecord,
  type ArchiveStatus,
  type ClearanceLevel,
} from './data/archives'
import { RhineBackdrop } from './components/RhineBackdrop'
import { RhineEmblem } from './components/RhineEmblem'
import { RhineCollapse, RollingNumber } from './components/RhineMotion'
import { TopBar } from './components/TopBar'
import { ArchiveDetailModal } from './components/ArchiveDetailModal'
import { useRhineTheme } from './hooks/useRhineTheme'
import { useSlidingIndicator } from './hooks/useSlidingIndicator'

const ALL_STATUSES: ArchiveStatus[] = ['运行中', '已校准', '待复核', '已归档']
const ALL_CLEARANCES: ClearanceLevel[] = ['公开', '受限', '核心']

type TriState = 'include' | 'exclude' | null
type SortKey = 'updated' | 'confidence' | 'code'
type LayoutMode = 'grid' | 'table'

function cycleState(current: TriState): TriState {
  if (current === null) return 'include'
  if (current === 'include') return 'exclude'
  return null
}

function toggleInMap<K extends string>(prev: Record<K, 'include' | 'exclude'>, key: K): Record<K, 'include' | 'exclude'> {
  const cur = prev[key] ?? null
  const nextState = cycleState(cur)
  const copy = { ...prev }
  if (nextState === null) {
    delete copy[key]
  } else {
    copy[key] = nextState
  }
  return copy
}

export function App() {
  const { mode, toggleMode } = useRhineTheme()
  const [activeView, setActiveView] = useState<ActiveView>('archive')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)
  const [loadingPreview, setLoadingPreview] = useState(false)
  const [appendixOpen, setAppendixOpen] = useState(true)

  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortKey>('updated')
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('grid')
  const [minConfidence, setMinConfidence] = useState(75)

  const [deptFilter, setDeptFilter] = useState<Record<string, 'include' | 'exclude'>>({})
  const [statusFilter, setStatusFilter] = useState<Record<string, 'include' | 'exclude'>>({})
  const [clearanceFilter, setClearanceFilter] = useState<Record<string, 'include' | 'exclude'>>({})

  const [openGroups, setOpenGroups] = useState({ dept: true, status: true, range: true })
  const [selectedRecord, setSelectedRecord] = useState<ArchiveRecord | null>(null)

  const viewSwitchRef = useRef<HTMLDivElement>(null)
  const viewIndicatorStyle = useSlidingIndicator(viewSwitchRef, `${activeView}-${layoutMode}-${sidebarCollapsed}`, {
    selector: '.view-btn.active',
    insetX: 0,
  })

  useEffect(() => {
    if (!loadingPreview) return
    const timer = window.setTimeout(() => setLoadingPreview(false), 680)
    return () => window.clearTimeout(timer)
  }, [loadingPreview])

  useEffect(() => {
    if (!mobileSheetOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobileSheetOpen])

  const filterPredicate = useMemo(() => {
    const q = query.trim().toLowerCase()
    const deptIncludes = Object.entries(deptFilter).filter(([, v]) => v === 'include').map(([k]) => k)
    const deptExcludes = Object.entries(deptFilter).filter(([, v]) => v === 'exclude').map(([k]) => k)
    const statusIncludes = Object.entries(statusFilter).filter(([, v]) => v === 'include').map(([k]) => k)
    const statusExcludes = Object.entries(statusFilter).filter(([, v]) => v === 'exclude').map(([k]) => k)
    const clearIncludes = Object.entries(clearanceFilter).filter(([, v]) => v === 'include').map(([k]) => k)
    const clearExcludes = Object.entries(clearanceFilter).filter(([, v]) => v === 'exclude').map(([k]) => k)

    return (item: ArchiveRecord, skip?: 'dept' | 'status' | 'clearance') => {
      if (q) {
        const hay = `${item.code} ${item.title} ${item.summary} ${item.department} ${DEPT_MAP.get(item.department)?.name ?? ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (item.confidence < minConfidence) return false
      if (skip !== 'dept') {
        if (deptExcludes.includes(item.department)) return false
        if (deptIncludes.length > 0 && !deptIncludes.includes(item.department)) return false
      }
      if (skip !== 'status') {
        if (statusExcludes.includes(item.status)) return false
        if (statusIncludes.length > 0 && !statusIncludes.includes(item.status)) return false
      }
      if (skip !== 'clearance') {
        if (clearExcludes.includes(item.clearance)) return false
        if (clearIncludes.length > 0 && !clearIncludes.includes(item.clearance)) return false
      }
      return true
    }
  }, [query, minConfidence, deptFilter, statusFilter, clearanceFilter])

  const filteredRecords = useMemo(() => {
    const list = ARCHIVES.filter((item) => filterPredicate(item))
    return [...list].sort((a, b) => {
      if (sortBy === 'confidence') return b.confidence - a.confidence
      if (sortBy === 'code') return a.code.localeCompare(b.code)
      return b.updatedAt.localeCompare(a.updatedAt)
    })
  }, [filterPredicate, sortBy])

  const counts = useMemo(() => {
    const dept: Record<string, number> = {}
    const status: Record<string, number> = {}
    const clearance: Record<string, number> = {}
    for (const d of DEPARTMENTS) dept[d.code] = ARCHIVES.filter((r) => r.department === d.code && filterPredicate(r, 'dept')).length
    for (const s of ALL_STATUSES) status[s] = ARCHIVES.filter((r) => r.status === s && filterPredicate(r, 'status')).length
    for (const c of ALL_CLEARANCES) clearance[c] = ARCHIVES.filter((r) => r.clearance === c && filterPredicate(r, 'clearance')).length
    return { dept, status, clearance }
  }, [filterPredicate])

  const activeDeptCount = Object.keys(deptFilter).length
  const activeStatusCount = Object.keys(statusFilter).length + Object.keys(clearanceFilter).length
  const hasAnyFilter = activeDeptCount > 0 || activeStatusCount > 0 || query.trim() !== '' || minConfidence > 75

  const resetAllFilters = () => {
    setQuery('')
    setDeptFilter({})
    setStatusFilter({})
    setClearanceFilter({})
    setMinConfidence(75)
  }

  const jumpToDept = (deptCode: string) => {
    setDeptFilter({ [deptCode]: 'include' })
    setStatusFilter({})
    setClearanceFilter({})
    setQuery('')
    setMinConfidence(75)
    setActiveView('archive')
  }

  const renderFilterPanels = () => (
    <div className="filter-categories">
      <div className={`filter-category${activeDeptCount > 0 ? ' has-active' : ''}`}>
        <button
          type="button"
          className="filter-category-head"
          aria-expanded={openGroups.dept}
          onClick={() => setOpenGroups((p) => ({ ...p, dept: !p.dept }))}
        >
          <span className="filter-category-head-left">
            <span className={`filter-caret${openGroups.dept ? ' is-open' : ''}`} aria-hidden="true">▸</span>
            <span className="filter-category-title">研究科室</span>
          </span>
          {activeDeptCount > 0 && <span className="filter-category-badge mono">{activeDeptCount}</span>}
        </button>

        <RhineCollapse open={openGroups.dept}>
          <div className="filter-category-body">
            <div className="dept-grid">
              {DEPARTMENTS.map((dept) => {
                const state = deptFilter[dept.code] ?? null
                const cnt = counts.dept[dept.code] ?? 0
                const swatchColor = mode === 'dark' ? dept.accentDark : dept.accentLight
                const cls = [
                  'dept-chip',
                  state === 'include' ? 'is-include' : '',
                  state === 'exclude' ? 'is-exclude' : '',
                  !state && cnt === 0 ? 'is-zero' : '',
                ]
                  .filter(Boolean)
                  .join(' ')
                return (
                  <button
                    key={dept.code}
                    type="button"
                    className={cls}
                    aria-pressed={state !== null}
                    onClick={() => setDeptFilter((prev) => toggleInMap(prev, dept.code))}
                  >
                    <span className="dept-chip-left">
                      <span className="dept-swatch" style={{ backgroundColor: swatchColor }} aria-hidden="true" />
                      <span className="dept-name">{dept.name}</span>
                    </span>
                    <span className="chip-count mono">{cnt}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </RhineCollapse>
      </div>

      <div className={`filter-category${activeStatusCount > 0 ? ' has-active' : ''}`}>
        <button
          type="button"
          className="filter-category-head"
          aria-expanded={openGroups.status}
          onClick={() => setOpenGroups((p) => ({ ...p, status: !p.status }))}
        >
          <span className="filter-category-head-left">
            <span className={`filter-caret${openGroups.status ? ' is-open' : ''}`} aria-hidden="true">▸</span>
            <span className="filter-category-title">运行状态与密级</span>
          </span>
          {activeStatusCount > 0 && <span className="filter-category-badge mono">{activeStatusCount}</span>}
        </button>

        <RhineCollapse open={openGroups.status}>
          <div className="filter-category-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <div style={{ fontSize: 'var(--rl-text-meta)', color: 'var(--rl-ink-muted)', marginBottom: '0.45rem' }}>
                课题状态
              </div>
              <div className="chip-row">
                {ALL_STATUSES.map((s) => {
                  const state = statusFilter[s] ?? null
                  const cnt = counts.status[s] ?? 0
                  const cls = [
                    'filter-chip',
                    state === 'include' ? 'is-include' : '',
                    state === 'exclude' ? 'is-exclude' : '',
                    !state && cnt === 0 ? 'is-zero' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')
                  return (
                    <button
                      key={s}
                      type="button"
                      className={cls}
                      aria-pressed={state !== null}
                      onClick={() => setStatusFilter((prev) => toggleInMap(prev, s))}
                    >
                      <span>{s}</span>
                      <span className="chip-count mono">{cnt}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 'var(--rl-text-meta)', color: 'var(--rl-ink-muted)', marginBottom: '0.45rem' }}>
                档案密级
              </div>
              <div className="chip-row">
                {ALL_CLEARANCES.map((c) => {
                  const state = clearanceFilter[c] ?? null
                  const cnt = counts.clearance[c] ?? 0
                  const cls = [
                    'filter-chip',
                    state === 'include' ? 'is-include' : '',
                    state === 'exclude' ? 'is-exclude' : '',
                    !state && cnt === 0 ? 'is-zero' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')
                  return (
                    <button
                      key={c}
                      type="button"
                      className={cls}
                      aria-pressed={state !== null}
                      onClick={() => setClearanceFilter((prev) => toggleInMap(prev, c))}
                    >
                      <span>{c}</span>
                      <span className="chip-count mono">{cnt}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </RhineCollapse>
      </div>

      <div className={`filter-category${minConfidence > 75 ? ' has-active' : ''}`}>
        <button
          type="button"
          className="filter-category-head"
          aria-expanded={openGroups.range}
          onClick={() => setOpenGroups((p) => ({ ...p, range: !p.range }))}
        >
          <span className="filter-category-head-left">
            <span className={`filter-caret${openGroups.range ? ' is-open' : ''}`} aria-hidden="true">▸</span>
            <span className="filter-category-title">样本置信度门槛</span>
          </span>
          {minConfidence > 75 && <span className="filter-category-badge mono">≥{minConfidence}%</span>}
        </button>

        <RhineCollapse open={openGroups.range}>
          <div className="filter-category-body">
            <div className="range-block">
              <div className="range-meta mono">
                <span>最低阈值</span>
                <strong>≥ {minConfidence}%</strong>
              </div>
              <input
                type="range"
                min={75}
                max={100}
                value={minConfidence}
                onChange={(e) => setMinConfidence(Number(e.target.value))}
                aria-label="调整最低样本置信度阈值"
                className="rl-range"
              />
            </div>
          </div>
        </RhineCollapse>
      </div>
    </div>
  )

  return (
    <div className="app-shell">
      <RhineBackdrop />

      <TopBar
        activeView={activeView}
        mode={mode}
        filteredCount={filteredRecords.length}
        totalCount={ARCHIVES.length}
        onChangeView={setActiveView}
        onToggleMode={toggleMode}
      />

      {activeView === 'archive' && (
        <main className={`workspace${sidebarCollapsed ? ' is-collapsed' : ''}`}>
          <aside className="filter-sidebar" aria-label="多维筛选面板">
            <div className="sidebar-head">
              <h2 className="sidebar-title">筛选条件</h2>
              <button type="button" className="btn-ghost btn-sm" onClick={resetAllFilters} disabled={!hasAnyFilter}>
                重置
              </button>
            </div>
            <p className="sidebar-note">点击芯片循环切换：包含 → 排除（红线）→ 取消。零命中项保持虚线可读。</p>
            {renderFilterPanels()}
          </aside>

          <section className="results-pane" aria-label="科研档案列表">
            <div className="mobile-filter-bar">
              <button type="button" className="btn-ghost" onClick={() => setMobileSheetOpen(true)}>
                筛选条件{activeDeptCount + activeStatusCount > 0 ? ` (${activeDeptCount + activeStatusCount})` : ''}
              </button>
              <button type="button" className="btn-ghost btn-sm" onClick={resetAllFilters} disabled={!hasAnyFilter}>
                重置
              </button>
            </div>

            <div className="workspace-heading-row">
              <h1 className="workspace-title">科研项目档案库</h1>
              <div className="workspace-count">
                <span>匹配</span>
                <strong>
                  <RollingNumber value={filteredRecords.length} />
                </strong>
                <span>条 · 默认 100% 缩放直出</span>
              </div>
            </div>

            <div className="toolbar">
              <div className="search-box">
                <input
                  type="text"
                  className="search-input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜索编号、课题名称、科室或摘要…"
                  aria-label="搜索科研档案"
                />
                {query && (
                  <button type="button" className="search-clear" onClick={() => setQuery('')} aria-label="清空搜索词">
                    ×
                  </button>
                )}
              </div>

              <div className="toolbar-controls">
                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  aria-label="排序方式"
                >
                  <option value="updated">按更新日期</option>
                  <option value="confidence">按置信度降序</option>
                  <option value="code">按档案编号</option>
                </select>

                <div ref={viewSwitchRef} className="view-switch" role="group" aria-label="视图模式">
                  <span className="view-indicator" style={viewIndicatorStyle} aria-hidden="true" />
                  <button
                    type="button"
                    className={`view-btn${layoutMode === 'grid' ? ' active' : ''}`}
                    aria-pressed={layoutMode === 'grid'}
                    onClick={() => setLayoutMode('grid')}
                  >
                    卡片
                  </button>
                  <button
                    type="button"
                    className={`view-btn${layoutMode === 'table' ? ' active' : ''}`}
                    aria-pressed={layoutMode === 'table'}
                    onClick={() => setLayoutMode('table')}
                  >
                    表格
                  </button>
                </div>

                <button
                  type="button"
                  className={`btn-ghost desktop-collapse-btn${sidebarCollapsed ? ' is-active' : ''}`}
                  aria-pressed={sidebarCollapsed}
                  onClick={() => setSidebarCollapsed((v) => !v)}
                >
                  {sidebarCollapsed ? '展开筛选' : '全屏结果'}
                </button>

                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setLoadingPreview(true)}
                  disabled={loadingPreview}
                  title="预览纯合成层骨架屏加载动效"
                >
                  刷新预览
                </button>
              </div>
            </div>

            {hasAnyFilter && (
              <div className="active-bar" aria-label="已选筛选条件">
                {Object.entries(deptFilter).map(([code, state]) => (
                  <button
                    key={`d-${code}`}
                    type="button"
                    className={`active-pill${state === 'exclude' ? ' is-exclude' : ''}`}
                    onClick={() => setDeptFilter((prev) => {
                      const next = { ...prev }
                      delete next[code]
                      return next
                    })}
                  >
                    <span>{state === 'exclude' ? '排除' : '科室'}: {DEPT_MAP.get(code)?.name ?? code}</span>
                    <span className="active-pill-x">×</span>
                  </button>
                ))}
                {Object.entries(statusFilter).map(([s, state]) => (
                  <button
                    key={`s-${s}`}
                    type="button"
                    className={`active-pill${state === 'exclude' ? ' is-exclude' : ''}`}
                    onClick={() => setStatusFilter((prev) => {
                      const next = { ...prev }
                      delete next[s]
                      return next
                    })}
                  >
                    <span>{state === 'exclude' ? '排除' : '状态'}: {s}</span>
                    <span className="active-pill-x">×</span>
                  </button>
                ))}
                {Object.entries(clearanceFilter).map(([c, state]) => (
                  <button
                    key={`c-${c}`}
                    type="button"
                    className={`active-pill${state === 'exclude' ? ' is-exclude' : ''}`}
                    onClick={() => setClearanceFilter((prev) => {
                      const next = { ...prev }
                      delete next[c]
                      return next
                    })}
                  >
                    <span>{state === 'exclude' ? '排除' : '密级'}: {c}</span>
                    <span className="active-pill-x">×</span>
                  </button>
                ))}
                {minConfidence > 75 && (
                  <button type="button" className="active-pill mono" onClick={() => setMinConfidence(75)}>
                    <span>置信度 ≥ {minConfidence}%</span>
                    <span className="active-pill-x">×</span>
                  </button>
                )}
              </div>
            )}

            {loadingPreview ? (
              <div className="archive-grid" aria-busy="true" aria-label="正在加载档案">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="skeleton-card">
                    <div className="skeleton-bar" style={{ width: '42%', height: '1.1rem' }} />
                    <div className="skeleton-bar" style={{ width: '82%', height: '1.3rem' }} />
                    <div className="skeleton-bar" style={{ width: '100%', height: '2.6rem' }} />
                    <div className="skeleton-bar" style={{ width: '55%', height: '1.4rem', marginTop: 'auto' }} />
                  </div>
                ))}
              </div>
            ) : filteredRecords.length === 0 ? (
              <div className="empty-box">
                <h3 className="empty-title">当前筛选条件下无匹配档案</h3>
                <p className="empty-desc">尝试放宽置信度门槛、移除排除项，或直接重置所有条件。</p>
                <button type="button" className="btn-accent" onClick={resetAllFilters}>
                  一键重置筛选条件
                </button>
              </div>
            ) : layoutMode === 'grid' ? (
              <div className="archive-grid">
                {filteredRecords.map((item) => {
                  const dept = DEPT_MAP.get(item.department)
                  const stripe = mode === 'dark' ? dept?.accentDark ?? '#F2743B' : dept?.accentLight ?? '#E85D1F'
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="archive-card"
                      onClick={() => setSelectedRecord(item)}
                    >
                      <span className="archive-card-stripe" style={{ backgroundColor: stripe }} aria-hidden="true" />
                      <div className="archive-card-body">
                        <div className="archive-card-top">
                          <span className="dept-stamp mono">
                            <span className="dept-swatch" style={{ backgroundColor: stripe }} aria-hidden="true" />
                            {item.department}
                          </span>
                          <span className="archive-code mono">{item.code}</span>
                        </div>

                        <h3 className="archive-card-title">{item.title}</h3>
                        <p className="archive-card-summary">{item.summary}</p>

                        <div className="archive-card-foot">
                          <div>
                            <div className="archive-metric">
                              <span className="archive-metric-val mono">{item.metricValue}</span>
                              <span className="archive-metric-unit mono">{item.unit}</span>
                            </div>
                            <span className="archive-metric-label">{item.metricLabel}</span>
                          </div>

                          <span className="status-tag" data-tone={item.statusTone}>
                            <span className="status-tag-dot" aria-hidden="true" />
                            {item.status}
                          </span>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="table-wrap">
                <table className="rl-table">
                  <thead>
                    <tr>
                      <th>编号</th>
                      <th>科室</th>
                      <th>课题名称</th>
                      <th>核心指标</th>
                      <th>密级</th>
                      <th>置信度</th>
                      <th>状态</th>
                      <th>更新日期</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRecords.map((item) => {
                      const dept = DEPT_MAP.get(item.department)
                      const color = mode === 'dark' ? dept?.accentDark : dept?.accentLight
                      return (
                        <tr key={item.id} onClick={() => setSelectedRecord(item)}>
                          <td className="mono">{item.code}</td>
                          <td>
                            <span className="dept-stamp mono">
                              <span className="dept-swatch" style={{ backgroundColor: color }} aria-hidden="true" />
                              {dept?.name ?? item.department}
                            </span>
                          </td>
                          <td className="table-title-cell">{item.title}</td>
                          <td className="mono">
                            {item.metricValue} {item.unit}
                          </td>
                          <td>{item.clearance}</td>
                          <td className="mono">{item.confidence}%</td>
                          <td>
                            <span className="status-tag" data-tone={item.statusTone}>
                              <span className="status-tag-dot" aria-hidden="true" />
                              {item.status}
                            </span>
                          </td>
                          <td className="mono" style={{ color: 'var(--rl-ink-secondary)' }}>
                            {item.updatedAt}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </main>
      )}

      {activeView === 'lineage' && (
        <main className="page-container">
          <div className="page-intro">
            <div>
              <h1 className="page-title">十科平涂谱系总览</h1>
              <p className="page-lead">
                在 92 / 8 中性面积纪律下，以边缘锐利、零渐变的平涂实色识别各研究科室；点击任意科室单元可直接带着筛选条件进入档案检索台。
              </p>
            </div>
            <button type="button" className="btn-accent" onClick={() => setActiveView('archive')}>
              返回全部档案 ({ARCHIVES.length})
            </button>
          </div>

          <div className="lineage-grid">
            {DEPARTMENTS.map((dept) => {
              const color = mode === 'dark' ? dept.accentDark : dept.accentLight
              const cnt = ARCHIVES.filter((r) => r.department === dept.code).length
              return (
                <button key={dept.code} type="button" className="lineage-cell" onClick={() => jumpToDept(dept.code)}>
                  <div className="lineage-cell-head">
                    <span className="lineage-color-bar" style={{ backgroundColor: color }} aria-hidden="true" />
                    <span className="dept-stamp mono">{dept.code}</span>
                  </div>
                  <div>
                    <h2 className="lineage-name">{dept.name}</h2>
                    <span className="lineage-en mono">{dept.enName}</span>
                  </div>
                  <p className="lineage-desc">{dept.focus}</p>
                  <div className="lineage-foot">
                    <span className="mono">在册 {cnt} 份档案</span>
                    <span>筛选查看 →</span>
                  </div>
                </button>
              )
            })}
          </div>
        </main>
      )}

      {activeView === 'brief' && (
        <main className="reader-shell">
          <h1 className="reader-title">莱茵生命前端尺度与平面工艺基线（v4.0）</h1>
          <p className="reader-lead">
            本阅读页展示 Read 模式下的标准行宽（68ch）、高明度可读层级与不对称分界线体系。所有字号、间距与容器上限均由宽屏 rem 阶梯驱动，在默认 100% 浏览器缩放下即可获得舒适舒展的阅读体量。
          </p>

          <div className="asym-rule" aria-hidden="true">
            <span className="asym-rule-solid" />
            <span className="asym-rule-line" />
            <span className="asym-rule-dash" />
          </div>

          <section className="reader-section">
            <h2>为什么默认 100% 缩放不再发小？</h2>
            <p>
              过往模板习惯把页面锁死在 1280px 窄容器内，并充斥 10–13px 的微缩等宽字与迷你按钮；在现代 1080p 与 2K 显示器上，用户往往不得不把浏览器手动放大到 150% 才能看清。新版 Skill 将正文与 UI 控件基准抬升至 14–16px，释放主容器至 108rem，并通过根字号阶梯随视口宽度自然放大。
            </p>
            <table className="reader-spec-table">
              <thead>
                <tr>
                  <th>视口宽度区间</th>
                  <th>根字号（方案 A）</th>
                  <th>备选 zoom 阶梯（方案 B）</th>
                  <th>视觉体感</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="mono">&lt; 1440px</td>
                  <td className="mono">16px</td>
                  <td className="mono">1.00</td>
                  <td>笔记本 / 移动端紧凑利落</td>
                </tr>
                <tr>
                  <td className="mono">1440px – 1679px</td>
                  <td className="mono">17px</td>
                  <td className="mono">1.15</td>
                  <td>标准桌面舒展清晰</td>
                </tr>
                <tr>
                  <td className="mono">1680px – 2099px</td>
                  <td className="mono">18.5px</td>
                  <td className="mono">1.25</td>
                  <td>1080p / 2K 屏饱满直出</td>
                </tr>
                <tr>
                  <td className="mono">≥ 2100px</td>
                  <td className="mono">20px</td>
                  <td className="mono">1.38</td>
                  <td>超宽屏等价传统 145%+ 舒适观感</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="reader-section">
            <h2>色彩、圆角与光学玻璃的物理边界</h2>
            <p>
              亮色主态采用洁净实验室冷白（#F4F5F6 / #FFFFFF），暗色次态为 6 阶哑光中性冷石墨（#111214 → #3A3F47），彻底杜绝发蓝发紫的暗夜霓虹底色。亮橙实色按钮强制叠加深墨文字以满足对比度，全局焦点环统一使用独立焦点环蓝（#1F5AA8 / #5CA0F2）。
            </p>
            <p>
              磨砂玻璃仅在档案详情弹窗中的“局部光学观察窗盖板”内出现，用于承载拖拽与滑移解密的真实物理隐喻；导航栏、卡片与筛选按钮全部回归干净实色表面。
            </p>
          </section>

          <div className="reader-appendix">
            <button
              type="button"
              className="reader-appendix-toggle"
              aria-expanded={appendixOpen}
              onClick={() => setAppendixOpen((v) => !v)}
            >
              <span>附录：六级语义圆角与动效三档令牌表</span>
              <span className="mono">{appendixOpen ? '−' : '+'}</span>
            </button>
            <RhineCollapse open={appendixOpen}>
              <div className="reader-appendix-body mono">
                <div>--rl-radius-none: 0px    // 表格单元格、分隔线、标尺刻度</div>
                <div>--rl-radius-xs:   4px    // 微徽章、状态标签、已选条件印记</div>
                <div>--rl-radius-sm:   6px    // 按钮、芯片、输入框、分段切换器</div>
                <div>--rl-radius-md:   8px    // 卡片、分类面板、观察视窗</div>
                <div>--rl-radius-lg:  12px    // 弹窗、抽屉、灯箱视口</div>
                <div>--rl-radius-pill: 9999px // 仅限 7px 微型状态指示点</div>
                <div style={{ marginTop: '0.6rem' }}>
                  --rl-dur-micro: 140ms | --rl-dur-expand: 280ms | --rl-dur-exit: 160ms
                </div>
              </div>
            </RhineCollapse>
          </div>
        </main>
      )}

      <footer className="rl-footer">
        <div className="rl-footer-inner">
          <div className="rl-footer-brand">
            <RhineEmblem width={28} />
            <span>RHINE LAB // 莱茵生命科研档案终端</span>
          </div>
          <div className="mono">DAYLIGHT LAB · MATTE GRAPHITE · 100% ZOOM CALIBRATED</div>
        </div>
      </footer>

      {mobileSheetOpen && (
        <div
          className="mobile-sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="移动端筛选抽屉"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileSheetOpen(false)
          }}
        >
          <div className="mobile-sheet">
            <div className="sidebar-head">
              <h2 className="sidebar-title">筛选条件</h2>
              <button type="button" className="btn-accent btn-sm" onClick={() => setMobileSheetOpen(false)}>
                查看 {filteredRecords.length} 条
              </button>
            </div>
            {renderFilterPanels()}
          </div>
        </div>
      )}

      {selectedRecord && (
        <ArchiveDetailModal
          record={selectedRecord}
          mode={mode}
          onClose={() => setSelectedRecord(null)}
          onFilterDepartment={jumpToDept}
        />
      )}
    </div>
  )
}

export default App
