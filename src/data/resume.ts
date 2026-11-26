import type { CapabilityDimension, ExperienceItem, Profile, SkillGroup } from "./types";

export const profile: Profile = {
  name: "郑宇韬",
  role: "前端工程师",
  tagline: "以 React 和 TypeScript 为主的前端开发，做过 GIS 数据工作台、企业流程系统和 Android 应用。",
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
    title: "工程化与接口",
    items: ["npm workspaces", "Axios", "REST", "SSE", "ETag", "oxlint", "Prettier"],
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
    title: "GIS 与 Android",
    items: ["OpenLayers", "MVT", "Java", "Android（MVVM、Room）", "JUnit"],
  },
];

export const capabilityDimensions: CapabilityDimension[] = [
  {
    title: "技术能力",
    summary: "以 React 为主线，能独立完成从数据库设计到前端交付的全流程；持续跟进 AI 与新工具。",
    evidence: [
      "参与 GIS、海洋信息两个业务子应用的独立构建与同源接入。",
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
      "参与 GIS、海洋信息两个子应用的独立构建与同源接入，使用 npm workspaces 和 Vite 路径代理。",
      "实现路由级 Token 校验与失效回跳，封装 Axios 请求与错误处理，并复用 SearchTable 组件。",
      "参与数据与文件组管理、分片导入、OpenLayers 制图、SSE 进度和影像、地形瓦片发布。",
    ],
  },
  {
    period: "2025.10~2026.05",
    org: "浙江辉驿网络科技有限公司",
    role: "信息部实习生",
    bullets: [
      "独立完成 OKR 任务模块的表结构与前后端开发。重制 ERP 订单录入页，商务订单处理效率提升 70%。",
      "交付 15 张业务报表与表单，以状态总览页追踪 10+ 个关键节点，支持查看超时与出错原因。",
      "用七巧低代码和 Dify 搭建智能审计系统，千条数据审计由 4 小时降至 15 分钟，异常发现率提升 35%。",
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
