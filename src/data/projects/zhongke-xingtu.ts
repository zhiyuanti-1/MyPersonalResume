import type { ProjectDetail } from "../types";

export const zhongkeXingtu: ProjectDetail = {
  slug: "zhongke-xingtu",
  title: "云海平台 GIS 前端",
  context: "中科星图 / 前端开发实习",
  subtitle: "从 GIS 数据导入、在线制图到影像和地形瓦片发布。",
  tags: ["React 19", "TypeScript", "Ant Design", "OpenLayers", "Vite", "npm workspaces"],
  cover: "images/projects/zhongke-xingtu/vector-cartography.png",
  overview:
    "参与云海平台前端开发，支持 GIS 和海洋信息子应用独立构建与同源接入。地理信息模块覆盖文件组管理、数据导入、矢量制图、任务进度与瓦片发布。",
  background: [
    "多个业务应用经统一门户访问，开发和发布各有节奏，需要明确应用之间的边界。",
    "矢量、影像和地形数据格式多，导入后的文件归组、解析状态和长任务进度需要在同一界面追踪。",
  ],
  challenges: [
    {
      title: "原型设计与设计还原",
      detail:
        "关键页面先用 AI 生成原型初稿，再在 Figma 中按业务字段与交互流程调整信息层级和状态；开发阶段按 UI 设计稿还原间距、字号与组件状态，减少来回返工。",
    },
    {
      title: "可独立构建的子应用",
      detail:
        "利用 npm workspaces 管理共享组件和请求层。GIS 与海洋信息应用分别构建，开发时由 Vite 路径代理同源接入门户。路由级 Token 校验在明确失效或收到 401 时清理会话并回到登录页。",
    },
    {
      title: "分片上传与文件组管理",
      detail:
        "用数据集、文件组和原始文件三个层级组织 GIS 数据。大文件按分片上传，以偏移推进上传并支持失败重试。文件组视图显示组装和解析状态、输入修订、成员及空间范围。",
    },
    {
      title: "版本化 MVT 渲染与矢量编辑",
      detail:
        "OpenLayers 读取以数据集和 tileVersion 标识的 MVT 瓦片，平移或缩放沿用当前数据源，独立队列限制请求并发。用 ETag 控制制图配置与原始要素写入，支持在地图上拖动顶点和编辑属性。瓦片版本失效时刷新地图定义。",
    },
    {
      title: "SSE 进度与瓦片发布",
      detail:
        "SSE 传输完整进度快照，以 revision.epoch 和 sequence 判断新旧，重连后补查活动任务。影像与地形切片完成后可发布或停用，服务详情提供访问地址、描述文件和适用的瓦片模板。",
    },
  ],
  metrics: [
    { label: "业务子应用", value: "2 个" },
    { label: "矢量瓦片", value: "MVT" },
    { label: "实时任务进度", value: "SSE" },
  ],
  architecture: [
    { label: "应用接入", nodes: ["门户", "GIS 子应用", "海洋信息子应用"], note: "npm workspaces 与 Vite 同源代理" },
    { label: "数据组织", nodes: ["数据集", "文件组", "原始文件"] },
    { label: "制图", nodes: ["地图定义", "版本化 MVT", "OpenLayers"], note: "ETag 控制样式和要素保存" },
    { label: "任务与发布", nodes: ["处理任务", "SSE 进度", "影像 / 地形瓦片服务"] },
  ],
  business: {
    caseLabel: "GIS 数据接入与发布",
    scenarios: [
      { title: "统一门户", detail: "在同一个地址访问不同业务应用，各应用可独立构建与接入。" },
      { title: "GIS 数据工作台", detail: "导入多源数据，跟踪组装与解析状态，在地图中配置样式与编辑要素。" },
      { title: "瓦片发布", detail: "从已完成的地形或影像处理任务发布服务，获取地址供下游接入。" },
    ],
    caseSnippet: {
      context: "业务人员需要在一处完成数据接入、查看解析结果并跟踪长时间的处理任务。",
      action: "用层级列表管理数据，接入 OpenLayers 和 MVT 完成制图，用 SSE 连接上传及处理状态。",
      result: "形成从文件导入、解析和制图到瓦片发布的前端工作流。",
    },
    deliveryStandards: [
      "导入时核对文件格式、坐标系和字段，错误可定位到对应文件组。",
      "发布后可核对服务地址、描述文件、来源任务和发布状态。",
    ],
  },
  gallery: [
    { src: "images/projects/zhongke-xingtu/dataset-wall.png", caption: "数据管理 · 数据集卡片视图" },
    { src: "images/projects/zhongke-xingtu/dataset-list.png", caption: "数据管理 · 列表视图与分类统计" },
    { src: "images/projects/zhongke-xingtu/dataset-detail.png", caption: "数据集详情 · 文件组与解析状态" },
    { src: "images/projects/zhongke-xingtu/processing-task.png", caption: "数据处理 · 任务详情与处理产物" },
  ],
};
