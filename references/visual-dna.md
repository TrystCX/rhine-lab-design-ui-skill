# 视觉基因手册（Visual DNA）

本手册确立莱茵生命本体（Rhine Lab Corporate Modern）的**宽屏 100% 缩放视觉尺度校准**、同源明暗 6 阶色板、92/8 面积纪律、「外圆润 · 内精密」6 级语义圆角阶梯、受控光学玻璃边界与生产级状态机规范。

---

## 1. 宽屏视口与 100% 缩放视觉尺度校准（核心新增）

> **解决通病**：过往页面普遍把主容器锁死在 `1280px` 并充斥 `10–13px` 蚁字与迷你按钮，导致用户在 1080p / 2K 屏默认 **100% 浏览器缩放**下看着发小发挤，必须手动放大到 `125%–150%` 才舒适。**本规范要求：用户浏览器保持 100% 缩放，打开即饱满清晰。**

### A. 原生字号、控件与容器底线（以 `1rem = 16px` 基准态计）

| 元素角色 | 建议字号 / 尺寸 | 说明与硬底线 |
| :--- | :--- | :--- |
| **展示标题（Showcase）** | `clamp(2.25rem, 4.2vw, 4rem)` | 纯实色墨黑，负字距 `-0.025em` 至 `-0.04em`，禁止超过 `6rem` |
| **页面主标题 H1** | `1.5rem–1.75rem`（`24–28px`） | 行高 `1.25–1.33`，字距 `-0.02em` |
| **区块标题 H2** | `1.125rem–1.25rem`（`18–20px`） | 行高 `1.38–1.44`，字距 `-0.015em` |
| **面板/卡片标题 H3** | `0.9375rem–1rem`（`15–16px`） | 行高 `1.45` |
| **正文（Operate / Read）** | `0.9375rem–1rem`（`15–16px`） | 行高 `1.57`（Read 长文 `1.70–1.75`）；高密度表格下限 `14px` |
| **UI 控件（按钮/芯片/输入）** | `0.875rem`（`14px`） | 桌面端按钮高 `2.25rem–2.625rem`（`36–42px`），芯片高 `2rem–2.25rem`（`32–36px`） |
| **辅助元数据 / `.mono`** | `0.75rem–0.8125rem`（`12–13px`） | **严禁大面积出现 `10–11px` 蚁字** |
| **主顶栏高度** | `3.5rem`（`56px`） | 桌面清晰舒展，不压迫也不笨重 |
| **主容器最大宽度** | `102rem–108rem`（`1632–1998px`） | 宽屏充盈利用，不再锁死 `1280px` 制造荒漠两侧留白 |
| **触屏热区（`pointer: coarse`）** | `>= 40px`（主操作 `>= 44px`） | 仅在触控媒体查询下放大，避免桌面端过度膨胀 |

### B. 两套宽屏阶梯倍率方案（二选一，必配其一）

#### 方案 A（默认推荐 · 零副作用 `rem` 阶梯根字号）
全站字号、间距、容器宽、图标、按钮高度统一使用 `rem`（仅 `1px` 架构细线保留 `px`），随视口宽度平滑抬升根字号，在 1080p / 2K 屏 **100% 缩放**下天然获得等价传统稿 `125%–145%` 的饱满阅读体验，且无任何浏览器坐标系副作用：

```css
html {
  font-size: 16px;
}
@media (min-width: 1440px) {
  html {
    font-size: 17px;
  }
}
@media (min-width: 1680px) {
  html {
    font-size: 18.5px;
  }
}
@media (min-width: 2100px) {
  html {
    font-size: 20px;
  }
}
```
> **防坑铁律**：正文字号 `font-size: var(--rl-text-body)`（如 `0.9375rem`）**只能写在 `body` 上**，严禁写成 `html, body { font-size: var(--rl-text-body); }`，否则会直接覆盖上方 `@media` 的 `html` 根字号阶梯。

#### 方案 B（备选 · 固定 `px` 精密栅格工作台 `--rl-zoom` 阶梯）
仅当接手已有全 `px` 编写的高密度旧工程（如大型资料库改造）且不适合全量转 `rem` 时使用：

```css
:root {
  --rl-zoom: 1;
}
@media (min-width: 1440px) {
  :root {
    --rl-zoom: 1.15;
  }
}
@media (min-width: 1680px) {
  :root {
    --rl-zoom: 1.25;
  }
}
@media (min-width: 2100px) {
  :root {
    --rl-zoom: 1.38;
  }
}
html {
  zoom: var(--rl-zoom, 1);
}
```

**采用方案 B 必须同时遵守 3 条防坑铁律**：
1. 全屏外壳与吸顶侧栏高度必须写 `min-height: calc(100dvh / var(--rl-zoom, 1))`（附 `100vh` 回退），否则页面底部会产生空白溢差；
2. JS 测量滑块/指示条位置必须使用同坐标系 `element.offsetLeft / offsetWidth`，严禁直接混用 `getBoundingClientRect()`；
3. 暗色切换直接修改 `data-rhine-mode`，禁止在大 DOM + `zoom` 页面上触发全屏 `document.startViewTransition` 截屏造成数百毫秒卡顿。

---

## 2. 同源明暗双态与高对比色彩令牌

### A. 属性路由与首帧防闪烁
明暗双态共享同源母体 `[data-rhine-theme="corporate"]` × `[data-rhine-mode="light" | "dark"]`，**绝不在暗色模式私自跳转为《孤星》复古纸张/扫描线风格**。

在 `index.html` 的 `<head>` 放置内联同步脚本（防刷白闪跳）：
```html
<script>
  ;(function () {
    try {
      var m = localStorage.getItem('rl_mode') === 'dark' ? 'dark' : 'light'
      document.documentElement.dataset.rhineMode = m
      document.documentElement.dataset.rhineTheme = 'corporate'
    } catch (e) {
      document.documentElement.dataset.rhineMode = 'light'
      document.documentElement.dataset.rhineTheme = 'corporate'
    }
  })()
</script>
```

### B. 核心语义令牌表（WCAG 2.2 AA 校准）

| 语义角色 | CSS 变量 | 亮态 · Daylight Lab（默认） | 暗态 · Matte Graphite Dark（6 阶） |
| :--- | :--- | :--- | :--- |
| 凹槽底 | `--rl-surface-recessed` | `#ECEEF0` | `#111214` |
| 主画布底 | `--rl-bg` | `#F4F5F6` | `#141517` |
| 面板表面 | `--rl-surface` | `#FFFFFF` | `#1B1D20` |
| 抬升控件底 | `--rl-surface-elevated` | `#ECEEF0` | `#26292E` |
| 悬停表面 | `--rl-surface-hover` | `#E4E7EA` | `#30343A` |
| 按压表面 | `--rl-surface-pressed` | `#D8DDE2` | `#3A3F47` |
| 反白块底 | `--rl-surface-inverse` | `#16181A` | `#F0F2F4` |
| 暗色控件微折面 | `--rl-control-bevel` | `none` | `inset 0 1px 0 rgba(255,255,255,0.045)` |
| 主墨色 | `--rl-ink` | `#16181A` | `#F0F2F4` |
| 次级文本 | `--rl-ink-secondary` | `#4B525B` | `#A6ADB6` |
| 弱化元数据 | `--rl-ink-muted` | `#636B75` | `#7D8590` |
| 结构细网格线 | `--rl-grid` | `#E2E5E9` | `#2E3238` |
| 容器边界线 | `--rl-border` | `#C9CFD6` | `#3E434B` |
| 强调轮廓线 | `--rl-grid-strong` | `#7D8690` | `#6C737D` |
| 核心信号橙 | `--rl-accent-signal` | `#E85D1F` | `#F2743B` |
| **橙底强制墨字** | `--rl-accent-ink` | **`#16181A`** | **`#131517`** |
| **文本态信号橙** | `--rl-accent-text` | `#B53D0B` | `#F68E5E` |
| 辅助青绿 | `--rl-teal` / `--rl-teal-text` | `#0E8A7E` / `#0B6E65` | `#2CB5A6` / `#45CFC0` |
| **独立焦点环蓝** | `--rl-focus-ring` | `#1F5AA8` | `#5CA0F2` |
| 四态健康色 | `nominal / standby / caution / fault` | `#18754B / #636B75 / #965B00 / #B82B26` | `#38B37C / #838C97 / #E5A93C / #F06862` |
| 点阵 / 装饰弧 | `--rl-dot-grid-color` / `--rl-curve-stroke` | `rgba(22,24,26,0.045)` / `rgba(22,24,26,0.085)` | `rgba(239,241,244,0.045)` / `rgba(239,241,244,0.08)` |

### C. 色彩使用铁律
1. **92 / 8 面积约束**：`Operate / Read` 中中性画布与结构灰占 `>= 92%`，功能强调色总面积 `<= 8%`（`Showcase` 可适当放宽至 `85 / 15`，用实色几何锚块点亮版面）。
2. **亮橙底强制叠深墨字**：只要背景使用 `--rl-accent-signal`（`#E85D1F` / `#F2743B`），文字与图标**必须**使用 `--rl-accent-ink`（深墨 `#16181A` / `#131517`），严禁白字叠亮橙导致对比度失效。
3. **文本态降明度**：浅底直接写橙色文字/链接/编号时，必须用 `--rl-accent-text`（`#B53D0B`），确保 WCAG AA `>= 4.5:1`。
4. **暗色控件防融底**：暗色模式下按钮、芯片、输入框等交互件使用 `--rl-surface-elevated`（`#26292E`）并叠加 `--rl-control-bevel` 极细顶沿内高光，搭配 `1px` `--rl-border` 边界，彻底杜绝发光描边也绝不糊进背景。
5. **零渐变零发光**：主色块、色带、标签全部平涂实色；禁止文字渐变、渐变边框、背景径向发光雾斑。

### D. 莱茵十科平涂识别谱系（结构标记专用）

| 科室代码 | 科室名称 | 亮 / 暗平涂识别色 | 语义角色 |
| :--- | :--- | :--- | :--- |
| `ECO` | 生态科 | `#0E8A7E` / `#2CB5A6` | 生态平衡、有机演化 |
| `ENG` | 工程科 | `#1E5AA8` / `#5292E5` | 精密器械、工程设施 |
| `STR` | 结构科 | `#3F4399` / `#7C81DE` | 分子拓扑、架构模型 |
| `ORIG` | 源石技艺应用科 | `#6B3FA0` / `#A77DE0` | 核心算法、信号解析 |
| `NRG` | 能量科 | `#E85D1F` / `#F2743B` | 能源供给、热电矩阵 |
| `SCIEN` | 科学考察科 | `#0E7490` / `#38AECB` | 远距探测、边界测绘 |
| `DEF` | 防卫科 | `#C22E35` / `#E5676D` | 安全审计、异常阻断 |
| `BIZ` | 商务科 | `#A16207` / `#DDA347` | 合作网络、转化指标 |
| `HR` | 人力资源考察科 | `#4A5C6E` / `#859AB0` | 成员档案、评估名录 |
| `CMPT` | 总辖构件科 | `#E85D1F` / `#16181A`（暗 `#F2743B` / `#F0F2F4`） | 中枢统筹、全局基准 |

> 色彩必须伴随文字代码或短标签，绝不孤立依靠色点传达状态或科室。

---

## 3. 「外圆润 · 内精密」6 级语义圆角阶梯与受控光学玻璃

告别死板纯 `0px` 工程线框，也告别廉价 `20px+` 大圆角卡片墙：

| 级别 | 令牌 | 值 | 适用对象 |
| :--- | :--- | :--- | :--- |
| 0 | `--rl-radius-none` | `0px` | 内部共边数据表格单元格、分隔线、刻度标尺 |
| 1 | `--rl-radius-xs` | `4px` | 微徽章、状态标签、已选条件小印记、矩阵小格、缩略图 |
| 2 | `--rl-radius-sm` | `6px` | 按钮、筛选芯片、分体卡、输入框、下拉框、分段切换器 |
| 3 | `--rl-radius-md` | `8px` | 干员/项目卡片、分类面板、信息区块、光学观察视窗 |
| 4 | `--rl-radius-lg` | `12px` | 模态弹窗、详情抽屉、立绘/图像灯箱视口 |
| 5 | `--rl-radius-pill` | `9999px` | **仅限** `7px` 微型状态指示点与拨片圆点（禁用于标签徽章和导航栏） |

- **单一层级声明**：轮廓与阴影二选一。平面面板和卡片使用干净的 `1px` `--rl-border`（零弥散阴影）；仅在浮起的模态弹窗/抽屉使用 `--rl-shadow-modal`（带清晰位移与克制柔和暗影）。
- **受控光学玻璃边界**：`backdrop-filter: blur(10–14px)` **仅允许**用于具有真实物理“光学盖板 / 折射解密 / 观察窗浮层控制条”语义的局部组件，严禁包裹顶栏、普通卡片、按钮或筛选栏。

---

## 4. 排版三角色、浏览器原生表面与完整状态机

### A. 字体三角色
- **正文与标题 (`--rl-font-sans`)**：`'Inter', 'MiSans', 'HarmonyOS Sans SC', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', system-ui, -apple-system, sans-serif`
- **遥测编码与等宽数值 (`--rl-font-mono`)**：`'IBM Plex Mono', 'JetBrains Mono', 'Cascadia Mono', ui-monospace, SFMono-Regular, Consolas, monospace`
- **装饰水印 (`--rl-font-watermark`)**：`'Oswald', 'Inter', sans-serif`（**仅 700 字重，严限详情页/观察窗极淡底纹水印，禁用于按钮、导航或正文标签**）
- **数字对齐**：全部数值、计数、星级、日期与 `.mono` 强制开启 `font-variant-numeric: tabular-nums`。

### B. 浏览器默认表面全主题化
最容易显露出“拼凑感”的细节必须统一纳入色板：
- `html { scrollbar-gutter: stable; }`（防止切换视图/弹层时滚动条导致页面左右跳动）
- `::selection { background: var(--rl-accent-signal); color: var(--rl-accent-ink); }`
- `input, textarea { caret-color: var(--rl-accent-signal); }`
- `::placeholder { color: var(--rl-ink-muted); opacity: 1; }`
- `:focus-visible { outline: 2px solid var(--rl-focus-ring); outline-offset: 2px; }`
- 自定义细滚动条（`8–9px` 宽，轨道 `--rl-bg`，滑块 `--rl-border`，悬停 `--rl-grid-strong`）。

### C. 完整交互状态机与稳定字重铁律
1. **稳定字重防抖动**：按钮、芯片、分段切换器、Tab 的默认态与激活态必须保持**相同 `font-weight`**（如统一 `600`），严禁点击选中时加粗导致相邻元素横向挤跳。
2. **全状态覆盖**：
   - `default`：清晰边界 + 干净底面（暗色带顶部微折面）；
   - `hover`：边界加深至 `--rl-grid-strong` + 底面微变至 `--rl-surface-hover`；
   - `active`：瞬时微按压 `transform: scale(0.98)`（卡片 `0.99`）+ `--rl-surface-pressed`；
   - `focus-visible`：独立蓝色焦点环 `2px` + `2px offset`，绝不被输入框边框吞没；
   - `selected / include`：反白深墨底或经校准的高对比实色，排除态（`exclude`）使用清晰低饱和警示红虚/实框 + 删除线；
   - `zero-empty`（零命中可选芯片）：虚线边框 `border-style: dashed` + `--rl-ink-muted` + 透明底（不粗暴降整体 `opacity: 0.3` 导致文字不可读）；
   - `disabled`：`--rl-surface-recessed` + `--rl-grid` 边 + `--rl-ink-muted` + `cursor: not-allowed` + `pointer-events: none`；
   - `loading / error / empty`：骨架屏对齐真实卡片高度防 CLS，空状态与报错明确告知原因并提供一键复位按钮。
