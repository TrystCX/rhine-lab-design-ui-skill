---
name: rhine-lab-design
description: >-
  Use when designing or building Arknights Rhine Lab (莱茵生命本体) modern biotech-research web interfaces, archives, workspaces, search consoles, documentation readers, landing pages, or showcases requiring crisp daylight-first high-luminance graphic order, matte graphite dark mode, comfortable 100%-zoom wide-screen scale (no microscopic 10–13px UI), semantic rounded geometry, production-grade state machines, and pure-CSS GPU motion. Do NOT use for AI dark-neon SaaS dashboards, gradient text, radial glow blobs, pill-badge bento walls, Endfield angular tactical consoles, or unrequested Lone Trail vintage paper/cassette styles.
---

# Rhine Lab Design — 莱茵生命本体平面 × 生产级工艺 × 舒适宽屏尺度

本 Skill 沉淀《明日方舟干员资料库 v3.0》与生产级 UI 工艺地板融合验证出的**莱茵生命本体（Rhine Lab Corporate Modern）**前端规范：让每次自动调用都能稳定产出高完成度、可读、饱满且零 AI 模板味的生产级前端界面。

> **核心信条**：先立住**100% 缩放下饱满舒适、对比度严谨、状态机完整、无冗余装饰**的高明度现代科研平面骨架，再以极低开销的纯 CSS GPU 机械刻度动效与受控光学观察窗完成点睛。

---

## 1. 五大硬基准（每次生成必须同时满足）

1. **同源明暗双态 + 首帧防闪烁**：
   - 默认主态为高明度洁净实验室冷白（`data-rhine-theme="corporate" data-rhine-mode="light"`）；
   - 次选暗态为纯净哑光中性冷石墨（`dark`），6 阶中性表面 + 控件顶部微折面高光，**严禁发蓝发紫或发光描边**；
   - 在 `<head>` 内联同步脚本读取 `localStorage` 写入属性，杜绝刷新白屏闪跳；未经显式点名**严禁混入《孤星》复古纸质 / 磁带派**。
2. **100% 缩放直出饱满尺度（彻底根治微缩通病）**：
   - 严禁在 1080p / 2K 屏锁死 `1280px` 窄容器配 `10–13px` 蚁字迫使用户手动放大到 150%；
   - 正文基准 `15–16px` 起步（高密度表格下限 `14px`），UI 控件 `14px`，辅助/等宽信息 `>= 12px`，主容器上限释放至 `1600–1920px`；
   - 必须启用宽屏阶梯倍率（**默认推荐方案 A：宽屏 `rem` 阶梯根字号 `16→17→18.5→20px`**；高密度纯 `px` 栅格工作台可选方案 B：`--rl-zoom` 阶梯并严格遵守三项防坑铁律）。详情见 [references/visual-dna.md](./references/visual-dna.md)。
3. **92 / 8 面积约束 × 高对比度 ×「外圆润 · 内精密」6 级语义圆角**：
   - `Operate / Read` 下中性基底与结构灰 `>= 92%`，功能强调色 `<= 8%`（`Showcase` 可放宽至 `85 / 15`）；
   - **亮橙实色块上强制叠深墨字**（`#E85D1F` 叠 `#16181A`，暗态 `#F2743B` 叠 `#131517`），严禁亮橙叠白字；浅底文本态使用降明度橙 `#B53D0B`；
   - 全局 `:focus-visible` 使用**独立焦点环蓝**（`#1F5AA8` / `#5CA0F2`），绝不吞掉输入框焦点；
   - 采用 6 级语义圆角阶梯（内部表格/分隔线 `0px` → 微徽章 `4px` → 按钮/芯片/输入框 `6px` → 卡片/面板 `8px` → 弹窗/抽屉 `12px` → 仅限微型指示点 `9999px`），告别死板全直角也告别大圆角悬浮胶囊。
4. **完整状态机 × 稳定字重 × 浏览器原生表面全主题化**：
   - 每个交互控件覆盖 `default / hover / active(scale 0.98) / focus-visible / selected / disabled / zero-empty 虚线态 / loading / error / empty`；
   - 默认态与选中态保持**相同 `font-weight`**，杜绝点击切换时横向跳宽；
   - `::selection`、`caret-color`、滚动条、`scrollbar-gutter: stable`、`placeholder` 全部纳入色板令牌。
5. **纯 CSS GPU 莱茵动效优先 + 大列表性能红线**：
   - `Operate / Read` 默认零重型动效依赖，采用统一三档机械刻度曲线（`140ms / 280ms / 160ms`）与纯 CSS 合成层原语（滚轮数字、原生网格折叠、`offsetLeft` 滑动指示条、标尺描边）；
   - **严禁**对 >30 项卡片施加 stagger 入场或 layout flip；骨架屏用 `::after` `translateX` 扫光；完整响应 `prefers-reduced-motion: reduce`。

---

## 2. 三态自适应调度

| 模式 | 典型场景 | 平面与布局重点 | 动效策略 |
| :--- | :--- | :--- | :--- |
| **`Operate / Workspace`** | 资料库、多维检索台、控制台、SaaS 工具 | 高效扫描与任务闭环，双栏可折叠工作台（如左筛选右结果，支持一键收起全屏），宽屏 `1600–1920px` 充盈利用，标准控件一致、高信息密度 | 纯 CSS GPU 零阻塞，`140–240ms` 状态反馈，零入场编排等待 |
| **`Read`** | 文档、技术简报、报告、长文/剧情阅读器 | 正文行宽严格 `65–75ch`，舒适行高 `1.65–1.75`，清晰层级目录与附录折叠，低噪背景 | 仅保留锚点平滑滚动、指示条平推与温和展开 |
| **`Showcase / Experience`** | 品牌官网、发布专题、互动展陈页 | 强化莱茵断裂 `∞` 主徽标、精密轨道圆弧背景、雕塑级无渐变实色大标题（`clamp` 控制上限）与平涂实色几何锚块 | 按需引入 `Lenis`、`Motion` 或 `GSAP`，支持局部物理光学玻璃盖板解密与滚动联动标尺 |

> 按**当前具体页面/视图**的用途选模式，而非按整个产品笼统定性；同一个应用内可同时拥有检索工作台（Operate）、阅读页（Read）和首页展陈（Showcase）。

---

## 3. 四步交付闭环

1. **模式定调与内容盘点**：明确目标页面属于 `Operate`、`Read` 还是 `Showcase`，盘点真实数据字段与核心用户动线；拒绝编造无意义假监控数字或标题上方机械 English kicker 眉标。
2. **令牌先行（`rhine-tokens.css`）**：先落盘亮/暗同源令牌、6 级圆角、宽屏缩放阶梯（默认 `rem` 阶梯）、动效三档变量、浏览器默认表面主题化与 `<head>` 首帧防闪烁脚本。
3. **构件与完整状态机实现**：采用断裂 `∞ +/-` 几何主徽标、极低对比点阵 + 锋利几何轨道背景、受控光学观察窗（仅物理盖板/浮层使用 `backdrop-filter`），并实现全部交互态、骨架屏、空状态与移动端断点。
4. **100% 缩放双端实测验收**：在浏览器 **100% 默认缩放**下实测 `1920×1080`、`1440×900` 与 `390×844` 亮/暗双态，逐项核查体量饱满度、对比度、零溢出、触控热区、Console 零报错与无 AI 模板味残留。

---

## 4. 按需查阅参考手册

- **视觉基因（100% 缩放校准 / 亮暗 6 阶令牌 / 6 级圆角 / 状态机与原生表面）**：[references/visual-dna.md](./references/visual-dna.md)
- **基础平面构件（断裂 `∞ +/-` 徽标 / 精密背景大气层 / 4 类分界线与克制原则）**：[references/graphic-primitives.md](./references/graphic-primitives.md)
- **动效实验室（三档机械刻度 / 4 个纯 CSS GPU 原语 / Showcase 扩展 / 性能红线）**：[references/motion-lab.md](./references/motion-lab.md)
- **反模式红线（A1–A9 一级禁令 + B1–B6 风格边界 + 交付前硬检）**：[references/anti-patterns.md](./references/anti-patterns.md)
