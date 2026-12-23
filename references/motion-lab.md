# 动效实验室（Motion Lab）

本手册确立双轨动效策略：**`Operate / Read` 默认纯 CSS GPU 零外部动效库开销**，追求瞬响应、确定性与大列表流畅；**`Showcase / Experience` 按需叠加物理滚动与编排库**，提供可打断的丝滑叙事。

---

## 1. 统一三档机械刻度参数（高初速 · 强阻尼 · 零多余回弹）

全站所有 CSS 过渡与关键帧统一复用以下令牌，**严禁散落 `ease` 或 `transition: all`**：

```css
:root {
  --rl-ease-snap: cubic-bezier(0.2, 0.85, 0.3, 1); /* 极快落位 */
  --rl-ease-mech: cubic-bezier(0.22, 1, 0.36, 1);  /* 机械阻尼 */
  --rl-ease-exit: cubic-bezier(0.4, 0, 1, 1);      /* 利落收束 */

  --rl-dur-micro: 140ms;  /* 按钮按压、悬停、指示线、遮罩淡入 */
  --rl-dur-expand: 280ms; /* 抽屉展开、手风琴、二级面板、详情切换 */
  --rl-dur-exit: 160ms;   /* 弹层与下拉退场 */
}
```

---

## 2. 四大零依赖纯 CSS GPU 莱茵原语（Operate / Read 首选）

1. **位权锚定滚轮数字（`RollingNumber`）**
   - 每个数位渲染 `0–9` 纵向轨道，仅驱动 `transform: translate3d(0, -digit * 10%, 0)`（`320ms var(--rl-ease-mech)`）；
   - **关键细节**：`key` 必须从右往左按位权（`str.length - 1 - idx`）锚定，确保 `443 → 18` 时个位与十位连续滚转而不跳位；
   - 配合 `.num` `tabular-nums`，`prefers-reduced-motion` 下退化为静态纯文本。

2. **原生网格平滑折叠（`RhineCollapse`）**
   - 采用纯 CSS `grid-template-rows: 0fr → 1fr` + `opacity`（`210ms var(--rl-ease-mech)`），配合 `@starting-style` 实现首帧丝滑展开，**零 JS 逐帧改 `height`**；
   - 收起完成后延迟卸载子树以保持 DOM 轻盈，中途反向点击随时可打断。

3. **免疫 `zoom` 的 GPU 滑动指示条（`useSlidingIndicator`）**
   - 用于顶栏导航下划线、视图切换器、详情 Tab 底线；
   - 基于容器内同坐标系 `target.offsetLeft` 与 `target.offsetWidth`（**严禁混用 `getBoundingClientRect()`**，确保兼容 `html { zoom }` 与浏览器缩放）；
   - 配合 `ResizeObserver` 同步宽度，仅驱动 `transform: translate3d(left, 0, 0) scaleX(width)`；首次挂载关闭过渡避免飞入闪烁。

4. **精密基准标尺描边（`HeroCalibratorSvg`）**
   - 在详情弹窗或光学观察窗顶部用极细 `1px` SVG 折线 + 端点刻度 + 小莱茵橙锚点方格，通过 `pathLength={1}` 与纯 CSS `stroke-dashoffset: 1 → 0` 在 `560ms` 内完成绘制，落定即静止、零循环发光。

---

## 3. 空间关系解释动效与骨架屏

- **遮罩淡入**：`rl-backdrop-in`（`opacity: 0 → 1`, `140ms var(--rl-ease-snap)`）
- **模态弹窗抬升**：`rl-modal-in`（`translate3d(0, 10px, 0) scale(0.985) → none`, `240ms var(--rl-ease-mech)`）
- **移动端抽屉滑入**：`rl-sheet-in`（`translate3d(0, 16px, 0) → none`, `240ms var(--rl-ease-mech)`）
- **子抽屉轻降**：`rl-drawer-in`（`translate3d(0, -4px, 0) → none`, `280ms var(--rl-ease-mech)`）
- **骨架屏纯合成层扫光**：使用 `::after` 伪元素配合 `transform: translateX(-100% → 100%)` 扫光，**严禁动画化 `background-position`** 引发重绘；骨架高度严格对齐真实卡片防 CLS。

---

## 4. `Showcase / Experience` 物理叙事扩展（按需引入）

仅当页面属于品牌官网 / 专题展陈且需要连续滚动叙事时，按需叠加：
- **`Lenis` 惯性滚动**：打开弹层时 `lenis.stop()` 柔和锁定，关闭时恢复，避免粗暴篡改 `body.overflow` 引起滚动条抖动；
- **`Motion`（`motion/react`）**：高初速强阻尼弹簧（微交互 `stiffness: 420–500, damping: 34–38`；结构展开 `stiffness: 320–380, damping: 32–36`），支持手势拖拽与 `Esc` 中途反向打断，全局包裹 `<MotionConfig reducedMotion="user">`；
- **局部光学玻璃盖板解密**：一块锐利边框、带刻度标尺的光学玻璃盖板覆于核心简报/光谱之上，用户拖拽滑块或滚动时平移揭示下方清晰正文（确定性字符映射解码，非抖动随机数）。

---

## 5. 性能与无障碍铁律

1. **大列表禁令**：**严禁对 >30 张卡片的网格施加逐个 stagger 入场或全局 layout flip**，避免筛选切换掉帧；大列表项配置 `content-visibility: auto`。
2. **属性白名单**：高频动画仅限 `transform` 与 `opacity`（配合按钮/芯片的离散 `background-color`、`border-color`、`color`）；禁止高频动画 `width / height / top / left / box-shadow`。
3. **减弱动效降级**：在 `@media (prefers-reduced-motion: reduce)` 中关闭扫光、入场关键帧、位移与 `transition`，将标尺描边直接置为完成态（`stroke-dashoffset: 0`），保证信息 100% 可达。
