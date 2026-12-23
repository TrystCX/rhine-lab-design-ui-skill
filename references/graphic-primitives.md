# 基础平面构件库（Graphic Primitives）

高完成度的莱茵生命页面不是靠特效堆出来的，而是靠**锋利克制的标志构造、极低噪点的空间矢量大气层与成体系的分界线构件**撑起骨架。

---

## 1. 莱茵风格主徽标：断裂 `∞ +/-` 原创几何构造

**严禁使用卡通化、圆鼓圆眼的简笔画冒充莱茵标志。** 统一采用经过生产验证的**断裂双环 `∞ +/-` 几何矢量构造**，线条挺拔利落、等线宽精密、单色优先（`currentColor`）。

### 几何参数规范
- **画布比例**：`viewBox="0 0 310 185"`（推荐宽 `32–44px` 用于顶栏锁字，宽 `24–28px` 用于页脚印记）；
- **结构断口**：外环右上交叉处保留 `2.75%` 精密结构断口（`pathLength="1"`, `strokeDasharray="0.9725 0.0275"`, `strokeDashoffset="-0.211"`）；
- **线宽比**：外环与内部 `+ / -` 双极符号严格保持 **`26 : 15`** 线宽比（外环 `strokeWidth="26"` `butt`，内符 `strokeWidth="15"` `square`）。

### 标准 React/SVG 参考实现
```tsx
export function RhineEmblem({ width = 36, className }: { width?: number; className?: string }) {
  const height = Math.round((width * 185) / 310)
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 310 185"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <path
        d="M84 42 C45 42 22 66 22 92.5 C22 119 45 143 84 143 C119 143 139 116 155 92.5 C171 69 191 42 226 42 C265 42 288 66 288 92.5 C288 119 265 143 226 143 C191 143 171 116 155 92.5 C139 69 119 42 84 42 Z"
        stroke="currentColor"
        strokeWidth="26"
        strokeLinecap="butt"
        pathLength="1"
        strokeDasharray="0.9725 0.0275"
        strokeDashoffset="-0.211"
      />
      <path d="M84 72 V113 M63.5 92.5 H104.5" stroke="currentColor" strokeWidth="15" strokeLinecap="square" />
      <path d="M205.5 92.5 H246.5" stroke="currentColor" strokeWidth="15" strokeLinecap="square" />
    </svg>
  )
}
```

### 三种标准形态
1. **标准主徽标**：完整断裂 `∞ +/-` 单色 `currentColor` 呈现；
2. **极简极性锚点**：仅使用细等线 `+` / `-` 十字记号，用于标尺端点与架构分界线节点；
3. **横向锁字组合**：左侧主徽标 + `10–12px` 间距 + 右侧双行文本（主行品牌/产品名 `700` 字重 + 辅助行大写等宽识别码），四向保持洁净留白，绝不套圆角胶囊外壳。

---

## 2. 精密矢量背景大气层（Atmosphere Layer）

用**零模糊、极低不透明度**的精密几何层取代 AI 模板常用的径向雾斑：

1. **实验室微点阵底纹（可选，挂于 `body`）**
   ```css
   background-color: var(--rl-bg);
   background-image: radial-gradient(var(--rl-dot-grid-color) 1px, transparent 1px);
   background-size: 16px 16px; /* 不透明度严格控制在 ~4.5% */
   ```
2. **固定全屏锋利矢量轨道圆弧（`RhineBackdrop`）**
   - `position: fixed; inset: 0; pointer-events: none; z-index: 0;`
   - 使用 `viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"`；
   - 包含 `1–2` 条大跨度 `1.25px` 贝塞尔弧线 + 一组右下偏心双同心轨道圆（`1px` 实线 + `strokeDasharray="4 6"` 外虚环 + 内实环）+ 若干 `16–20px` 细十字标尺锚点；
   - 颜色绑定 `var(--rl-curve-stroke)`（亮态 `rgba(22,24,26,0.085)`，暗态 `rgba(239,241,244,0.08)`），**严禁添加 `filter: blur(...)` 或发光阴影**。

---

## 3. 分界线与标尺体系（Dividers & Rules）

根据真实信息层级按需选用，避免全站单调堆砌 `border-bottom`：

1. **锚点架构分界线（Anchored Structural Rule）**：通栏 `1px` 细线，左端带一小段高权重莱茵橙实色短条与 `+` 极性节点，右端收束于 `-` 节点与真实章节编号/模式名。
2. **刻度坐标标尺线（Graduated Scale Rule）**：主/次微竖线刻度 + 低对比等宽坐标数字，叠加一枚 `2px` 实色莱茵橙游标映射实时滚动或滑块进度。
3. **不对称实虚截断线（Asymmetric Segment Rule）**：短实色粗段（`3px × 32–48px`）+ `1px` 淡实线 + 尾端细虚线，适用于导语起止或阅读页章节分隔。
4. **跨栏对齐基准线（Cross-Column Datum）**：贯通顶栏、双栏工作台与页脚的共享 `1px` 网格线，相邻容器单边折叠，**严禁拼接出 2px 双重粗边**。

---

## 4. 装饰克制铁律（反“伪技术感”）

- **禁止机械堆砌 kicker 眉标**：不要在每个标题正上方强行塞一行无意义的英文大写小字（如 `SECTION 01 // OVERVIEW`）；让标题自身依靠字号、字重与留白发声。
- **禁止无意义的假监控面板**：坐标系、状态灯与科室编号必须映射**真实的功能域、筛选结果或档案属性**，严禁伪造 `LATENCY: 0.4ms`、`SYNC: 99.98%` 等虚假装饰数据。
- **禁止圆点药丸徽章（Pill Badges）**：科室与状态标签统一使用 `--rl-radius-xs (4px)` 利落微圆角细线框、反白方块或 `3px` 实色左色条（注意左竖条优先用在直角或 `0–2px` 棱角容器；在 `8px` 圆角面板上优先用完整边框、顶部色带或前置色块图标，避免显得别扭）。
- **平涂实色锚块**：在 `Showcase` 首页或 `Operate` 科室谱系中，允许用边缘锐利、零渐变的纯实色矩形块与十科色带建立画面活力与识别度。
