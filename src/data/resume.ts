import type { CapabilityDimension, ExperienceItem, Profile, SkillGroup } from "./types";

export const profile: Profile = {
  name: "郑宇韬",
  headline: "技术与业务实践",
  tagline: "梳理业务需求、设计流程，做过 AI 应用集成、系统联调和功能交付。",
  gender: "男",
  birth: "2004-11",
  city: "浙江省金华市",
  education: "浙江理工大学 · 数字媒体技术（本科）",
  email: "3208152881@qq.com",
  phone: "15988559813",
  photo: "images/photo.jpg",
};

export const siteTitle = profile.name + " · 个人简历与作品集";

export const resumeDownloads = [
  { label: "通用", file: "resume.pdf" },
  { label: "前端开发", file: "resume-frontend.pdf" },
  { label: "AI Agent 应用", file: "resume-ai-agent.pdf" },
  { label: "实施工程师", file: "resume-implementation.pdf" },
  { label: "售前工程师", file: "resume-presales.pdf" },
  { label: "售后技术支持", file: "resume-support.pdf" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "业务系统",
    items: ["OKR 任务管理", "ERP 订单录入", "七巧低代码", "业务表单与报表"],
  },
  {
    title: "AI 应用",
    items: ["Dify 工作流与知识库", "DeepSeek API", "百度 OCR 与语音识别"],
  },
  {
    title: "开发与联调",
    items: ["React", "TypeScript", "Vue 3", "Java", "Axios", "REST", "SSE", "Vite"],
  },
  {
    title: "GIS 与 Android",
    items: ["OpenLayers", "MVT", "Java", "Android（MVVM、Room）", "JUnit"],
  },
  {
    title: "设计与数据",
    items: ["原型设计（AI 初稿 + Figma 调整）", "Figma 设计稿还原", "Python 爬虫", "pandas 清洗", "jieba / WordCloud 词云"],
  },
];

export const capabilityDimensions: CapabilityDimension[] = [
  {
    title: "需求分析与流程设计",
    summary: "把业务人员的操作、字段和异常规则梳理成可开发的表单和流程。",
    evidence: [
      "对接业务、工勘、仓管与商务，交付 15 张报表与表单，覆盖 10+ 个关键节点的流程追踪。",
      "重新梳理 ERP 订单录入步骤与字段校验，商务订单处理效率提升 70%。",
    ],
    projectSlug: "huiyi-qiqiao",
  },
  {
    title: "AI 应用与工作流",
    summary: "用业务规则定义 AI 要处理的任务，再把工作流接进实际应用。",
    evidence: [
      "用七巧低代码和 Dify 搭建智能审计流程，覆盖费用超标、三单匹配等场景。",
      "千条数据审计耗时由 4 小时降至 15 分钟，异常发现率提升 35%。",
    ],
    projectSlug: "huiyi-qiqiao",
  },
  {
    title: "系统集成与工程交付",
    summary: "参与应用接入和接口联调，把数据、权限、进度反馈和业务操作接成完整流程。",
    evidence: [
      "参与 GIS 和海洋信息两个业务子应用的独立构建与同源接入，处理会话校验与接口错误。",
      "参与 GIS 从文件导入、在线制图、任务进度到影像和地形瓦片发布的功能交付。",
    ],
    projectSlug: "zhongke-xingtu",
  },
];

export const experiences: ExperienceItem[] = [
  {
    period: "2026.08~至今",
    org: "中科星图",
    role: "前端开发实习",
    stack: "React 19 · TypeScript · Ant Design · Vite · npm workspaces",
    bullets: [
      "参与 GIS 和海洋信息两个业务子应用接入主平台，完成同源联调、会话校验和 API 错误处理。",
      "参与交付 GIS 数据导入、文件组管理、在线制图和瓦片发布，并接入任务实时进度。",
      "关键页面借助 AI 生成原型初稿，在 Figma 中按业务字段与交互流程调整，并按 UI 设计稿还原页面细节。",
    ],
  },
  {
    period: "2025.10~2026.05",
    org: "浙江辉驿网络科技有限公司",
    role: "信息部实习生",
    bullets: [
      "对接业务、工勘、仓管与商务，交付 15 张报表与表单，支持查看 10+ 个关键节点的超时与异常原因。",
      "独立完成 OKR 任务模块的表结构与开发，重制 ERP 订单录入页，提升商务订单处理效率 70%。",
      "用七巧低代码和 Dify 搭建智能审计，落地财务与采购等部门。",
    ],
  },
  {
    period: "2026.03~2026.07",
    org: "像素生活（Pixel Life）",
    role: "Android 客户端开发（课程设计）",
    stack: "Java · MVVM · Room · LiveData · Navigation Component · ViewBinding · RecyclerView",
    bullets: [
      "Android 本地库存管理与保质期提醒应用，含库存管理、智能采购、设置三个模块。",
      "集成百度 OCR、百度语音与 DeepSeek，支持拍照识别保质期、语音批量录入和菜谱采购清单，并用 Canvas 展示消耗趋势。",
      "用 Room 管理 5 张本地表，数据库版本为 6，注册 3 段显式迁移。通过 AlarmManager 调度后台提醒，开机后重建未发送的提醒。",
    ],
  },
];
