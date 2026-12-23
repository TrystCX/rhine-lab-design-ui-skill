export type ThemeMode = 'light' | 'dark'
export type ActiveView = 'archive' | 'lineage' | 'brief'
export type ArchiveStatus = '运行中' | '已校准' | '待复核' | '已归档'
export type ClearanceLevel = '公开' | '受限' | '核心'

export interface Department {
  code: string
  name: string
  enName: string
  accentLight: string
  accentDark: string
  focus: string
}

export interface ArchiveRecord {
  id: string
  code: string
  title: string
  department: string
  status: ArchiveStatus
  statusTone: 'nominal' | 'standby' | 'caution' | 'fault'
  clearance: ClearanceLevel
  confidence: number
  updatedAt: string
  metricLabel: string
  metricValue: string
  unit: string
  summary: string
  protocol: string
  briefing: string
  relatedDepts: string[]
  telemetry: Array<{ label: string; value: string }>
  spectrum: number[]
}

export const DEPARTMENTS: Department[] = [
  {
    code: 'ECO',
    name: '生态科',
    enName: 'Ecological Section',
    accentLight: '#0E8A7E',
    accentDark: '#2CB5A6',
    focus: '研究生命演替、闭环微生态与生物光谱代谢平衡，为高风险环境提供长期稳态培养方案。'
  },
  {
    code: 'ENG',
    name: '工程科',
    enName: 'Engineering Section',
    accentLight: '#1E5AA8',
    accentDark: '#5292E5',
    focus: '设计精密光学仪台、磁悬浮隔振机构与零背隙执行阵列，保障微米级位移的绝对重复性。'
  },
  {
    code: 'STR',
    name: '结构科',
    enName: 'Structural Section',
    accentLight: '#3F4399',
    accentDark: '#7C81DE',
    focus: '解析细胞与合成材料的分子拓扑构象，构建可重组、可追溯的多层级相干晶格模型。'
  },
  {
    code: 'ORIG',
    name: '源石技艺应用科',
    enName: 'Originium Arts Section',
    accentLight: '#6B3FA0',
    accentDark: '#A77DE0',
    focus: '将源石技艺响应转化为可量化、可编排的高维信号通道，推进棱晶谐振与编码解调技术。'
  },
  {
    code: 'NRG',
    name: '能量科',
    enName: 'Energy Section',
    accentLight: '#E85D1F',
    accentDark: '#F2743B',
    focus: '统筹总部双环储能阵列、热电均衡与高密度光通调度，维系全域研究设施的连续供能。'
  },
  {
    code: 'SCIEN',
    name: '科学考察科',
    enName: 'Scientific Investigation',
    accentLight: '#0E7490',
    accentDark: '#38AECB',
    focus: '面向未知边界执行大气光学测绘、远距遥测采样与高空信标部署，输出一线实测坐标。'
  },
  {
    code: 'DEF',
    name: '防卫科',
    enName: 'Defense Section',
    accentLight: '#C22E35',
    accentDark: '#E5676D',
    focus: '负责实验舱物理隔离、安全审计、临界阈值熔断与异常入侵响应，守住科研安全底线。'
  },
  {
    code: 'BIZ',
    name: '商务科',
    enName: 'Business Section',
    accentLight: '#A16207',
    accentDark: '#DDA347',
    focus: '管理外部合作契约、科研成果转化周期与供应链配额评估，连接学术研究与城市产业。'
  },
  {
    code: 'HR',
    name: '人力资源考察科',
    enName: 'Human Resources',
    accentLight: '#4A5C6E',
    accentDark: '#859AB0',
    focus: '维护全员履历档案、跨科室调配与准入资质复核，建立客观透明的人才评估索引。'
  },
  {
    code: 'CMPT',
    name: '总辖构件科',
    enName: 'Control Components',
    accentLight: '#16181A',
    accentDark: '#F2743B',
    focus: '承接中枢统筹、全域标准校验与跨科协议仲裁，确保多学科研究在统一基准线上演进。'
  }
]

export const DEPT_MAP = new Map(DEPARTMENTS.map((d) => [d.code, d]))

export const ARCHIVES: ArchiveRecord[] = [
  {
    id: 'rl-eco-402',
    code: 'RL-ECO-402',
    title: '闭环光流体生态舱稳态校准',
    department: 'ECO',
    status: '运行中',
    statusTone: 'nominal',
    clearance: '公开',
    confidence: 98,
    updatedAt: '2026-12-18',
    metricLabel: '生境耦合度',
    metricValue: '98.4',
    unit: '%',
    summary: '第 07 号微生态样本序列完成连续 90 日光照周期循环，群落代谢漂移收敛至预设基线内。',
    protocol: '光流体闭环培养规程 v4.2',
    briefing: '舱内藻类与水生共育体在高透光学隔板下形成自稳碳氧循环，微腔折射率全时段波动不超过 0.002 nD。',
    relatedDepts: ['STR', 'SCIEN', 'CMPT'],
    telemetry: [
      { label: '代谢同步率', value: '98.42%' },
      { label: '微腔折射率', value: '1.341 nD' },
      { label: '观测节点', value: '1,420' }
    ],
    spectrum: [38, 52, 66, 74, 62, 86, 92, 79, 64, 58, 71, 83]
  },
  {
    id: 'rl-eco-518',
    code: 'RL-ECO-518',
    title: '极寒地衣孢子耐受光谱测定',
    department: 'ECO',
    status: '已校准',
    statusTone: 'nominal',
    clearance: '受限',
    confidence: 93,
    updatedAt: '2026-11-29',
    metricLabel: '存活率均值',
    metricValue: '91.2',
    unit: '%',
    summary: '针对北方高纬度采集的休眠孢子开展梯度冻融测试，建立紫外波段保护机制量化曲线。',
    protocol: '低温生物光谱测定标准 v2.1',
    briefing: '样本在 -42°C 至 +18°C 的 12 轮冲击后仍保留 91% 以上萌发活性，壁膜蛋白构象变化已完整归档。',
    relatedDepts: ['SCIEN', 'STR'],
    telemetry: [
      { label: '冻融轮次', value: '12 轮' },
      { label: '活性均值', value: '91.2%' },
      { label: '采样温度', value: '-42.0 °C' }
    ],
    spectrum: [24, 35, 48, 70, 88, 76, 54, 42, 61, 69, 44, 38]
  },
  {
    id: 'rl-eng-118',
    code: 'RL-ENG-118',
    title: '磁悬浮隔振导轨零背隙调校',
    department: 'ENG',
    status: '已校准',
    statusTone: 'nominal',
    clearance: '公开',
    confidence: 99,
    updatedAt: '2026-12-14',
    metricLabel: '定位公差',
    metricValue: '0.18',
    unit: 'μm',
    summary: '新一代精密光学平台完成三轴伺服阻尼匹配，全行程重复定位误差收敛至 ±0.18 微米。',
    protocol: '零背隙执行阵列规范 v3.0',
    briefing: '低频建筑微振被衰减至 -64.2 dB，高速启停工况下末端镜片在 18 ms 内进入静止采样窗。',
    relatedDepts: ['NRG', 'DEF', 'STR'],
    telemetry: [
      { label: '隔振衰减', value: '-64.2 dB' },
      { label: '伺服频响', value: '480 Hz' },
      { label: '运行负荷', value: '61.8%' }
    ],
    spectrum: [72, 74, 70, 76, 78, 75, 81, 79, 82, 80, 77, 83]
  },
  {
    id: 'rl-eng-264',
    code: 'RL-ENG-264',
    title: '高透石英观察窗抗压密封评估',
    department: 'ENG',
    status: '待复核',
    statusTone: 'caution',
    clearance: '受限',
    confidence: 86,
    updatedAt: '2026-12-09',
    metricLabel: '密封压差',
    metricValue: '14.2',
    unit: 'MPa',
    summary: '评估双层光学折射窗口在极端压差循环下的边缘应力分布，第三组垫圈出现轻微蠕变。',
    protocol: '承压光学窗验算规程 v1.9',
    briefing: '在 14.2 MPa 静态保压测试下主镜片无畸变，建议对法兰倒角处的复合密封环开展二次寿命复测。',
    relatedDepts: ['DEF', 'CMPT'],
    telemetry: [
      { label: '保压时长', value: '72 h' },
      { label: '边缘应力', value: '38.6 MPa' },
      { label: '畸变偏移', value: '0.04 λ' }
    ],
    spectrum: [44, 58, 63, 72, 85, 91, 88, 60, 49, 53, 62, 57]
  },
  {
    id: 'rl-str-209',
    code: 'RL-STR-209',
    title: '三维晶格相干衍射重构模型',
    department: 'STR',
    status: '运行中',
    statusTone: 'nominal',
    clearance: '核心',
    confidence: 97,
    updatedAt: '2026-12-19',
    metricLabel: '晶格完整度',
    metricValue: '99.9',
    unit: '%',
    summary: '完成 12 组高阶合成材料光学层析切片重建，所有拓扑键合边界校验无缺口。',
    protocol: '相干衍射重构协议 v5.1',
    briefing: '单次重构耗时从 410 ms 压缩至 142 ms，可在不损毁样本前提下实时追踪微观裂纹愈合过程。',
    relatedDepts: ['ECO', 'ORIG', 'ENG'],
    telemetry: [
      { label: '键能稳定度', value: '99.91%' },
      { label: '层析切片', value: '2,048' },
      { label: '重构耗时', value: '142 ms' }
    ],
    spectrum: [42, 50, 61, 58, 76, 84, 79, 91, 95, 87, 74, 88]
  },
  {
    id: 'rl-str-311',
    code: 'RL-STR-311',
    title: '轻质蜂窝钛铝复合梁疲劳谱',
    department: 'STR',
    status: '已归档',
    statusTone: 'standby',
    clearance: '公开',
    confidence: 94,
    updatedAt: '2026-10-16',
    metricLabel: '循环寿命',
    metricValue: '2.4M',
    unit: '次',
    summary: '为移动观测塔提供减重 28% 的桁架选材依据，百万次交变载荷后无可见层间剥离。',
    protocol: '结构材料疲劳档案 v1.4',
    briefing: '试件完整度高于原定验收线 19%，技术数据包已移交工程科与商务科进行量产评审。',
    relatedDepts: ['ENG', 'BIZ'],
    telemetry: [
      { label: '减重比例', value: '28.0%' },
      { label: '峰值载荷', value: '420 kN' },
      { label: '检测样本', value: '48 件' }
    ],
    spectrum: [60, 62, 59, 64, 63, 61, 65, 63, 60, 58, 59, 61]
  },
  {
    id: 'rl-orig-774',
    code: 'RL-ORIG-774',
    title: '棱晶谐振腔高频相干通道测试',
    department: 'ORIG',
    status: '运行中',
    statusTone: 'nominal',
    clearance: '核心',
    confidence: 95,
    updatedAt: '2026-12-20',
    metricLabel: '相位带宽',
    metricValue: '4.62',
    unit: 'THz',
    summary: '将复杂源石技艺输出调制为可量化脉冲序列，16 组耦合腔体保持高信噪比稳定运转。',
    protocol: '棱晶矢量调制规范 v3.8',
    briefing: '通过引入分段相位补偿，高频载波折射损耗下降至 0.03%，支持长距离无中继光学校验。',
    relatedDepts: ['NRG', 'STR', 'SCIEN'],
    telemetry: [
      { label: '信噪比', value: '84.6 dB' },
      { label: '折射损耗', value: '0.03%' },
      { label: '耦合腔体', value: '16 CH' }
    ],
    spectrum: [32, 65, 48, 86, 70, 92, 78, 95, 84, 71, 88, 63]
  },
  {
    id: 'rl-orig-603',
    code: 'RL-ORIG-603',
    title: '低功率施术终端电磁兼容复检',
    department: 'ORIG',
    status: '待复核',
    statusTone: 'caution',
    clearance: '受限',
    confidence: 82,
    updatedAt: '2026-12-03',
    metricLabel: '杂散抑制',
    metricValue: '58.4',
    unit: 'dB',
    summary: '便携式测试仪在密集阵列环境下存在轻微邻频耦合，需优化屏蔽罩接地路径。',
    protocol: '施术终端兼容准则 v2.0',
    briefing: '2.4–2.9 GHz 频段底噪较基线抬升 3.2 dB，工程科正协助重排电源滤波电容布局。',
    relatedDepts: ['ENG', 'DEF'],
    telemetry: [
      { label: '底噪抬升', value: '+3.2 dB' },
      { label: '复检频点', value: '36 个' },
      { label: '屏蔽等级', value: 'Class B' }
    ],
    spectrum: [50, 74, 82, 46, 39, 55, 68, 79, 44, 52, 61, 47]
  },
  {
    id: 'rl-nrg-001',
    code: 'RL-NRG-001',
    title: '特里蒙双环储能矩阵均衡调度',
    department: 'NRG',
    status: '运行中',
    statusTone: 'nominal',
    clearance: '核心',
    confidence: 99,
    updatedAt: '2026-12-21',
    metricLabel: '光通输出',
    metricValue: '842',
    unit: 'MW',
    summary: '总部主干能源环完成波前均衡重配，高峰负载下热漂移稳控于 +0.02 K 以内。',
    protocol: '双极脉宽稳流规程 v6.0',
    briefing: '四座子储能节点实现毫秒级负载切换，全网综合能量转化效率维持在 96.8%。',
    relatedDepts: ['ENG', 'ORIG', 'CMPT'],
    telemetry: [
      { label: '输出功率', value: '842.4 MW' },
      { label: '转化效率', value: '96.8%' },
      { label: '热漂控制', value: '+0.02 K' }
    ],
    spectrum: [68, 74, 72, 81, 86, 84, 90, 93, 88, 92, 87, 94]
  },
  {
    id: 'rl-nrg-147',
    code: 'RL-NRG-147',
    title: '备用固态电池组低温放电曲线',
    department: 'NRG',
    status: '已校准',
    statusTone: 'nominal',
    clearance: '公开',
    confidence: 91,
    updatedAt: '2026-11-22',
    metricLabel: '容量保持',
    metricValue: '88.6',
    unit: '%',
    summary: '校验外勤科考车队备用电池在零下 30 度环境下的启动倍率与压降表现。',
    protocol: '外勤电源验收标准 v1.7',
    briefing: '连续 400 次快充循环后内阻仅上升 6.4%，满足极地与荒漠移动观测站供电要求。',
    relatedDepts: ['SCIEN', 'ENG'],
    telemetry: [
      { label: '循环次数', value: '400 次' },
      { label: '内阻增幅', value: '+6.4%' },
      { label: '最低温标', value: '-30.0 °C' }
    ],
    spectrum: [80, 78, 75, 72, 69, 68, 66, 65, 64, 62, 61, 60]
  },
  {
    id: 'rl-scien-512',
    code: 'RL-SCIEN-512',
    title: '高空大气边界层自适应光学测绘',
    department: 'SCIEN',
    status: '运行中',
    statusTone: 'nominal',
    clearance: '公开',
    confidence: 96,
    updatedAt: '2026-12-17',
    metricLabel: '遥测半径',
    metricValue: '14.8',
    unit: 'km',
    summary: '24 组高空光学信标全部锁定，完成湍流波前畸变实时补偿并持续回传剖面数据。',
    protocol: '大气边界层测绘规范 v3.3',
    briefing: '自适应镜面采样频率提升至 120 fps，云层散射干扰下的远距成像锐度提升 34%。',
    relatedDepts: ['ECO', 'ORIG', 'CMPT'],
    telemetry: [
      { label: '采样帧率', value: '120 fps' },
      { label: '锁定信标', value: '24 / 24' },
      { label: '波前畸变', value: '0.09 λ' }
    ],
    spectrum: [36, 44, 58, 52, 67, 73, 70, 81, 88, 79, 84, 90]
  },
  {
    id: 'rl-scien-688',
    code: 'RL-SCIEN-688',
    title: '荒原移动沙暴颗粒粒径反演',
    department: 'SCIEN',
    status: '已归档',
    statusTone: 'standby',
    clearance: '公开',
    confidence: 89,
    updatedAt: '2026-09-30',
    metricLabel: '反演精度',
    metricValue: '92.1',
    unit: '%',
    summary: '汇总夏季三场强沙尘过程的前向散射记录，形成滤芯选型与光学防护参数表。',
    protocol: '气溶胶散射档案 v1.2',
    briefing: '粒径 2.5–10 μm 区间的折射率分布已同步给工程科用于进气过滤模块升级。',
    relatedDepts: ['ENG', 'ECO'],
    telemetry: [
      { label: '采样时段', value: '18 天' },
      { label: '有效帧数', value: '86,400' },
      { label: '精度均值', value: '92.1%' }
    ],
    spectrum: [30, 46, 78, 92, 68, 54, 42, 36, 33, 29, 25, 22]
  },
  {
    id: 'rl-def-082',
    code: 'RL-DEF-082',
    title: '三级生物安全舱压差熔断演练',
    department: 'DEF',
    status: '已校准',
    statusTone: 'nominal',
    clearance: '受限',
    confidence: 97,
    updatedAt: '2026-12-11',
    metricLabel: '响应时间',
    metricValue: '120',
    unit: 'ms',
    summary: '模拟外部气压骤降工况，验证全部 8 扇快速密封闸阀的联动锁死与负压维持能力。',
    protocol: '隔离舱应急熔断手册 v4.0',
    briefing: '异常阈值触发后 120 ms 内完成全部通道闭锁，内部负压偏移未超过安全红线 15%。',
    relatedDepts: ['ECO', 'CMPT', 'ENG'],
    telemetry: [
      { label: '闭锁耗时', value: '120 ms' },
      { label: '联动闸阀', value: '8 / 8' },
      { label: '负压余量', value: '-42 Pa' }
    ],
    spectrum: [90, 88, 92, 85, 89, 91, 87, 90, 88, 93, 91, 89]
  },
  {
    id: 'rl-def-195',
    code: 'RL-DEF-195',
    title: '外围访问门禁密钥轮换审计',
    department: 'DEF',
    status: '待复核',
    statusTone: 'fault',
    clearance: '核心',
    confidence: 79,
    updatedAt: '2026-12-22',
    metricLabel: '待审节点',
    metricValue: '03',
    unit: '项',
    summary: '季度安全巡检发现 3 处旧版离线终端未同步最新证书链，已临时降级为只读权限。',
    protocol: '零信任访问审计规程 v2.6',
    briefing: '请相关科室在 48 小时内完成硬件令牌换发与固件签名校验，期间禁止跨区写操作。',
    relatedDepts: ['HR', 'CMPT'],
    telemetry: [
      { label: '受检终端', value: '184 台' },
      { label: '待审异常', value: '3 项' },
      { label: '覆核限期', value: '48 h' }
    ],
    spectrum: [48, 52, 46, 89, 76, 42, 45, 92, 50, 44, 48, 41]
  },
  {
    id: 'rl-biz-210',
    code: 'RL-BIZ-210',
    title: '联合医学影像平台交付里程碑',
    department: 'BIZ',
    status: '运行中',
    statusTone: 'nominal',
    clearance: '公开',
    confidence: 92,
    updatedAt: '2026-12-15',
    metricLabel: '履约进度',
    metricValue: '84.0',
    unit: '%',
    summary: '完成三家合作医院首批光学层析仪调试与培训考核，进入二期软件校准阶段。',
    protocol: '外部转化交付清单 v3.1',
    briefing: '核心组件供货周期缩短 14 天，客户验收测试一次性通过率达 96.2%。',
    relatedDepts: ['STR', 'HR', 'ENG'],
    telemetry: [
      { label: '试点医院', value: '3 所' },
      { label: '验收通过', value: '96.2%' },
      { label: '周期优化', value: '-14 天' }
    ],
    spectrum: [28, 36, 45, 52, 58, 63, 68, 72, 76, 80, 82, 84]
  },
  {
    id: 'rl-biz-305',
    code: 'RL-BIZ-305',
    title: '特种光学玻璃供应链双备份评估',
    department: 'BIZ',
    status: '已归档',
    statusTone: 'standby',
    clearance: '受限',
    confidence: 90,
    updatedAt: '2026-11-04',
    metricLabel: '合格供应商',
    metricValue: '04',
    unit: '家',
    summary: '建立低膨胀石英胚料多源采购池，降低单一熔炉检修对实验排期的潜在影响。',
    protocol: '物料供应链基准 v1.5',
    briefing: '四家候补厂均通过折射率一致性抽检，备货周转天数稳定在 21 天以内。',
    relatedDepts: ['ENG', 'CMPT'],
    telemetry: [
      { label: '抽检批次', value: '16 批' },
      { label: '周转天数', value: '21 天' },
      { label: '良品率', value: '99.1%' }
    ],
    spectrum: [66, 70, 68, 72, 71, 74, 70, 73, 72, 75, 74, 76]
  },
  {
    id: 'rl-hr-044',
    code: 'RL-HR-044',
    title: '跨科室联合研究员准入档案汇编',
    department: 'HR',
    status: '运行中',
    statusTone: 'nominal',
    clearance: '受限',
    confidence: 95,
    updatedAt: '2026-12-16',
    metricLabel: '在册人数',
    metricValue: '312',
    unit: '人',
    summary: '完成第四季度特邀学者及轮岗工程师权限复核，同步更新实验室安全培训有效期。',
    protocol: '研究员准入管理制度 v5.0',
    briefing: '所有新入职人员均已完成光学防护与隔离舱规范考核，档案完整性达 100%。',
    relatedDepts: ['DEF', 'CMPT'],
    telemetry: [
      { label: '完成考核', value: '312 / 312' },
      { label: '跨科轮岗', value: '28 人' },
      { label: '档案完整', value: '100%' }
    ],
    spectrum: [52, 56, 60, 64, 66, 68, 70, 73, 75, 78, 80, 82]
  },
  {
    id: 'rl-cmpt-000',
    code: 'RL-CMPT-000',
    title: '全域设计令牌与视觉尺度基线 v4',
    department: 'CMPT',
    status: '已校准',
    statusTone: 'nominal',
    clearance: '核心',
    confidence: 100,
    updatedAt: '2026-12-23',
    metricLabel: '对比度达标',
    metricValue: '100',
    unit: '%',
    summary: '统一明暗双态 6 阶表面、宽屏 rem 阶梯倍率与 6 级语义圆角，确立默认 100% 缩放饱满基线。',
    protocol: 'RHINE LAB UI BASELINE v4.0',
    briefing: '全站默认 100% 缩放即可提供舒适清晰的字号与容器密度；亮橙色块强制叠深墨字，焦点环与原生表面全量主题化。',
    relatedDepts: ['ECO', 'ENG', 'STR', 'NRG', 'SCIEN'],
    telemetry: [
      { label: '圆角阶梯', value: '6 级' },
      { label: '宽屏根字号', value: '16→20px' },
      { label: '渐变雾斑数', value: '0' }
    ],
    spectrum: [76, 82, 88, 90, 94, 92, 96, 98, 95, 99, 97, 100]
  }
]
