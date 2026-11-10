import type { CapabilityDimension, ExperienceItem, Profile, SkillGroup } from "./types";

export const profile: Profile = {
  name: "郑宇韬",
  role: "前端工程师",
  tagline: "以 React 为主线的前端开发，技术、沟通与业务落地并重，能把需求稳定推进到上线。",
  gender: "男",
  birth: "2004-11",
  city: "浙江省金华市",
  education: "浙江理工大学 · 数字媒体技术（本科）",
  email: "3208152881@qq.com",
  phone: "15988559813",
  photo: "images/photo.jpg",
  resumeFile: "resume.pdf",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "前端",
    items: ["React", "TypeScript", "Vue3", "Vite", "Ant Design", "Tailwind"],
  },
  {
    title: "移动 & 全栈",
    items: ["Java", "Android（MVVM、Room）", "Node.js", "REST", "WebSocket"],
  },
  {
    title: "AI 工具",
    items: [
      "Dify",
      "Claude Code",
      "Codex",
      "Trae",
      "本地大模型部署",
      "OpenClaw、AutoGLM 等开源 AI 项目",
    ],
  },
  {
    title: "GIS（了解）",
    items: ["OpenLayers", "CesiumJS", "Leaflet"],
  },
];

export const capabilityDimensions: CapabilityDimension[] = [
  {
    title: "技术能力",
    summary: "以 React 为主线，能独立完成从数据库设计到前端交付的全流程；持续跟进 AI 与新工具。",
    evidence: [
      "3 个 React 子应用的可拆卸架构，独立构建、独立部署、同源接入。",
      "OKR 任务模块从数据库表设计到前后端开发全流程落地。",
      "OCR、语音与大模型三类外部服务的集成与降级处理。",
      "持续使用 Dify、Claude Code、Codex、Trae，并本地部署大模型与开源 AI 项目。",
    ],
    tags: ["React / TypeScript", "Java 全栈", "GIS", "AI 工程化"],
  },
  {
    title: "沟通协作",
    summary: "习惯先听懂业务语言，再翻译成系统需求；能在业务、技术与管理层之间推进共识。",
    evidence: [
      "独立对接业务、工勘、仓管与商务，交付 15 张业务报表与表单。",
      "协调多部门确认 10+ 关键节点及超时、出错规则。",
      "有课程与项目答辩经验，能把方案讲清、把取舍说明白。",
    ],
    tags: ["需求对接", "跨部门协作", "方案汇报"],
  },
  {
    title: "交付落地",
    summary: "关注从需求到上线的闭环，而不只是代码写完；习惯先对齐范围，再安排节奏与资源。",
    evidence: [
      "需求对接按 6 个阶段推进，每个阶段都有明确输出物。",
      "实施按 6 周基线规划：调研、配置、联调、数据、UAT、上线交接。",
      "部署架构按访问、安全、应用、集成、数据、运维 6 层梳理；成本按角色 × 人天估算并预留风险。",
    ],
    tags: ["实施规划", "部署架构", "成本估算", "验收交接"],
  },
  {
    title: "工作方式",
    summary: "能独立负责一块业务，也能长期在一线跑；对结果负责，遇到问题先定位再推进。",
    evidence: [
      "ERP 订单页重制后商务订单效率提升 70%，获公司奖金肯定。",
      "可长期出差 / 驻场，持驾照，全国范围服从调配。",
      "性格开朗，抗压能力强，能快速融入新团队与新业务。",
    ],
    tags: ["责任心", "抗压", "出差驻场", "适应力"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    period: "2026.08~至今",
    org: "中科星图",
    role: "前端开发实习",
    stack: "React 19 · TypeScript · Ant Design · Vite · npm workspaces",
    bullets: [
      "主导 3 个 React 子应用的可拆卸架构：基于 npm workspaces 独立构建与部署，开发态用 Vite /apps/<name> 反向代理打通主平台联调，生产态按路径交由 Nginx 托管，实现同源同标签页接入。",
      "实现跨应用路由级 Token 校验：路由变化即校验 token，失效 / 401 时清理会话并跳转登录；封装统一 HTTP 客户端，统一 Bearer 注入、业务码失败抛出、错误归一化与全局提示。",
      "推进组件化 / 模板化：沉淀 SearchTable、文件元数据列表、导入记录、回收站等模块，统一筛选、分页、列宽拖拽、操作列、pending 状态；页面 / 组件 / 请求 / 服务分层，降低子应用耦合。",
      "技术栈：React 19 + TypeScript + Ant Design + OpenLayers + Vite；参与数据集 / 文件组管理、矢量制图与 WMS / WMTS / TMS 服务发布模块开发。",
    ],
  },
  {
    period: "2025.10~2026.05",
    org: "浙江辉驿网络科技有限公司",
    role: "信息部实习生",
    bullets: [
      "独立设计并开发 OKR 系统「任务」模块，覆盖数据库表设计到前后端全流程，上线后形成「目标-关键结果-任务」管理闭环。",
      "作为开发成员参与无线项目信息化系统建设，累计贡献 3000+ 行代码；独立开发 15 张业务报表与表单，支撑业务、工勘、仓管及管理层的日常使用与数据决策。",
      "设计多功能状态总览页：宏观统计 10+ 关键节点项目数量，支持报表 / 企微卡片多入口跳转详情页，直观展示超时、出错节点及原因，提升问题定位效率。",
      "重制 ERP 订单录入页，商务订单效率提升 70%，获公司奖金肯定。",
      "基于七巧低代码平台与 Dify 搭建智能审计系统：低代码搭建审计任务管理与数据填报前端，Dify 编排「数据清洗→规则匹配→异常检测→报告生成」流水线，千条数据审计从 4 小时降至 15 分钟、异常发现率提升 35%，落地财务、采购等多个部门。",
    ],
  },
  {
    period: "2026.03~2026.07",
    org: "像素生活（Pixel Life）",
    role: "全栈项目",
    stack: "Java · MVVM · Room · LiveData · Navigation Component · ViewBinding · RecyclerView",
    bullets: [
      "Android 本地库存管理与保质期提醒应用，含库存管理、智能采购、设置三个模块。",
      "集成百度 OCR 拍照识别保质期、百度语音识别录入、DeepSeek AI 生成购物清单，Canvas 自绘柱状图 / 折线图展示消耗趋势；AlarmManager 实现应用未打开也能准时发送过期提醒。",
      "技术栈：Java + MVVM（Fragment→ViewModel→Repository→DAO）+ Room（5 张表、6 次版本迁移）+ LiveData / 线程池 + Navigation Component + ViewBinding + RecyclerView + HTTPURLConnection。",
    ],
  },
];
