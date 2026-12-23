# Rhine Lab Design UI Skill

> **在线交互预览**：[https://trystcx.github.io/rhine-lab-design-ui-skill/](https://trystcx.github.io/rhine-lab-design-ui-skill/)（推荐在浏览器默认 **100% 缩放**下直接体验）

`rhine-lab-design-ui-skill` 是面向 AI 编码代理（Antigravity、Claude Code、Codex）的**莱茵生命本体（Rhine Lab Corporate Modern）**前端 UI 设计规范 Skill，内含一套可直接运行且已部署至 GitHub Pages 的 React + Vite 实战验证 Demo（[`demo/`](./demo)）。

> 核心目标：让每一次调用 Skill 都能稳定产出**默认 100% 缩放直出饱满比例、高明度洁净实验室冷白 / 6 阶哑光冷石墨双态、状态机完整且零 AI 模板味**的生产级现代科研界面。

## 界面预览（100% 缩放亮色实拍）

**主界面 — 档案检索工作台（1920×1080）**

![莱茵生命科研档案终端亮色主界面](./docs/preview-main.png)

**详情观察弹窗 — 局部物理光学玻璃盖板 50% 折射解密态（1920×1080）**

![莱茵生命详情弹窗光学玻璃盖板 50% 状态](./docs/preview-optical-modal.png)

**真实项目落地样片 — 明日方舟干员资料库（[TrystCX/arknights-operator-database](https://github.com/TrystCX/arknights-operator-database)）**

![明日方舟干员资料库实拍样片](./docs/showcase-arknights-db.jpg)

## 核心设计特性

- **100% 缩放直出饱满尺度（根治微缩通病）**：默认采用宽屏 `rem` 阶梯根字号（`16px → 17px → 18.5px → 20px`，仅作用于 `body` 的字号防坑规则），同时附带 `--rl-zoom` 备选方案及三条工程防坑铁律；1080p / 2K 屏保持默认 100% 缩放即可舒适阅读，无需手动放大到 150%。
- **同源明暗双态 + 首帧防闪烁**：默认主态为高明度洁净实验室冷白（`#F4F5F6` / `#FFFFFF`），暗色次态为 6 阶纯净哑光中性冷石墨（`#111214 → #3A3F47` + 控件顶沿微折面高光），`<head>` 同步脚本杜绝刷新闪跳；未点名绝不混入《孤星》复古纸质 / 磁带派。
- **92 / 8 面积约束 × 高对比度 × 6 级语义圆角**：亮橙实色块强制叠深墨字（禁亮橙叠白字），文本态橙降明度保 WCAG AA，全局 `:focus-visible` 独立焦点环蓝；「外圆润 · 内精密」6 级圆角阶梯（`0 / 4 / 6 / 8 / 12 / 9999px`）。
- **原创几何构件与受控光学玻璃**：断裂 `∞ +/-` 原创几何主徽标（`2.75%` 断口、`26:15` 线宽比）、`16px` 微点阵 + `1px` 锋利矢量轨道圆弧背景；`backdrop-filter` 严格限定于物理光学玻璃盖板观察窗。
- **纯 CSS GPU 莱茵动效 + 去 AI 味红线**：统一三档机械刻度曲线（`140ms / 280ms / 160ms`），提供滚轮数字、`grid-template-rows` 原生折叠、免疫缩放的滑动指示器与基准标尺描边；明确 A1–A9 一级禁令与大列表零 stagger 性能底线。

## 快速安装

将本仓库中的 `SKILL.md` 与 `references/` 复制到对应 AI 工具的 Skills 目录（目录名保持 `rhine-lab-design`）：

### PowerShell（Windows）

```powershell
# Antigravity
$target = Join-Path $HOME '.gemini\config\skills\rhine-lab-design'
# Claude Code: Join-Path $HOME '.claude\skills\rhine-lab-design'
# Codex:       Join-Path $HOME '.codex\skills\rhine-lab-design'

New-Item -ItemType Directory -Force -Path $target | Out-Null
Copy-Item -Path .\SKILL.md, .\references -Destination $target -Recurse -Force
```

### Bash（macOS / Linux）

```bash
# Antigravity: ~/.gemini/config/skills/rhine-lab-design
# Claude Code: ~/.claude/skills/rhine-lab-design
# Codex:       ~/.codex/skills/rhine-lab-design

TARGET="$HOME/.gemini/config/skills/rhine-lab-design"
mkdir -p "$TARGET"
cp -R SKILL.md references "$TARGET/"
```

## 运行验证 Demo

在线版：[https://trystcx.github.io/rhine-lab-design-ui-skill/](https://trystcx.github.io/rhine-lab-design-ui-skill/)（通过 GitHub Actions 自动构建发布）。

本地运行 `demo/`（React 19 + TypeScript + Vite）：

```bash
cd demo
npm install
npm run dev
```

打开本地终端输出的地址（保持浏览器 **100% 默认缩放**）即可体验：

- **档案检索工作台（Operate）**：十科平涂三态筛选（包含 / 排除红线 / 复位 / 零命中虚线态）、位权锚定滚轮计数、卡片 / 表格滑块切换、一键全屏结果与纯合成层骨架屏扫光。
- **十科平涂谱系（Lineage）**：92/8 约束下的共边实色矩阵，点击任意科室一键带筛选进入档案库。
- **技术简报阅读态（Read）**：严格 `68ch` 行宽、不对称分界线与宽屏根字号阶梯令牌表。
- **局部光学玻璃观察窗**：点击任意档案卡片打开详情弹窗，可拖拽或使用滑块平移磨砂光学盖板解密简报与光谱。
- **明暗双态切换**：顶栏一键切换 `LIGHT`（实验室冷白）↔ `DARK`（哑光冷石墨）。

## 目录结构

```text
.
├── .github/workflows/
│   └── deploy-pages.yml     # GitHub Pages 自动构建与部署工作流
├── docs/
│   ├── preview-main.png     # 1920×1080 亮色主界面实拍
│   ├── preview-optical-modal.png # 1920×1080 光学玻璃盖板 50% 状态实拍
│   └── showcase-arknights-db.jpg # 真实项目落地样片（明日方舟干员资料库）
├── SKILL.md                 # Skill 主入口：五大硬基准、三态调度与交付闭环
├── references/
│   ├── visual-dna.md        # 100% 缩放宽屏阶梯、亮暗 6 阶令牌、6 级圆角与状态机
│   ├── graphic-primitives.md# 断裂 ∞ +/- 几何主徽标、矢量大气层与分界线规范
│   ├── motion-lab.md        # 三档机械刻度、4 个纯 CSS GPU 原语与性能红线
│   └── anti-patterns.md     # A1–A9 一级禁令、B1–B6 风格边界与交付前硬检
├── demo/                    # 可直接运行的 React + Vite 实战验证网站源码
├── LICENSE                  # MIT License
├── NOTICE.md                # 非官方项目与资产边界声明
└── README.md
```

## 验收概况

- `demo/` 通过 `tsc --noEmit && vite build` 生产构建（零报错）。
- 样式静态扫描：`background-clip: text`、`transition: all`、大半径模糊雾斑、`background-position` 扫光均为 `0`。
- 浏览器 **100% 默认缩放**实测通过：`1920×1080`（根字号 `18.5px`、顶栏 `64.75px`）、`1440×900`（根字号 `17px`、顶栏 `59.5px`）、`390×844`（双行整洁顶栏、零横向溢出），全程 Console 零报错。

## 版权与范围声明

本项目为非官方开源设计规范与原创示例，不代表鹰角网络（Hypergryph）或任何相关版权方。仓库源码与 `demo/` 内不含官方游戏截图、角色立绘、Logo 原文件或专有字体；`docs/showcase-arknights-db.jpg` 为衍生社区工具的界面展示截屏，其中涉及的游戏角色头像版权归原版权方所有。详见 [NOTICE.md](./NOTICE.md) 与 [LICENSE](./LICENSE)。
