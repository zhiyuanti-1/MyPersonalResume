import type { ProjectDetail } from "../types";

export const zhongkeXingtu: ProjectDetail = {
  slug: "zhongke-xingtu",
  title: "中科星图 · 云海平台 GIS 前端",
  subtitle: "可拆卸子应用架构 + GIS 数据管理、矢量制图与 WMS / WMTS / TMS 服务发布",
  tags: ["React 19", "TypeScript", "Ant Design", "OpenLayers", "Vite", "npm workspaces", "GIS"],
  cover: "images/projects/zhongke-xingtu/vector-cartography.png",
  overview:
    "参与云海平台前端开发：用 npm workspaces 将主平台与地理信息、海洋信息子应用解耦，独立构建、独立发布、同源接入；在地理信息侧落地数据集与文件组管理、矢量制图、格式转换、处理任务进度与多协议服务发布。",
  background: [
    "主平台承载多个业务线，子应用与主平台代码耦合，构建与上线相互牵制，难以按需交付。",
    "GIS 数据来源杂、体量大：SHP、GeoJSON、DXF、CAD、GeoTIFF 等多格式并存，坐标系、字段与解析状态不一致，缺少统一的数据集与文件组视图。",
    "矢量数据需要按图层分类配图并稳定渲染，处理任务耗时长、发布协议多，前端要同时解决渲染性能、并发版本与进度反馈。",
  ],
  challenges: [
    {
      title: "可拆卸的构建与部署边界",
      detail:
        "基于 npm workspaces 拆分主平台与地理信息、海洋信息子应用，独立构建、独立发布；开发态用 Vite 按 /apps/<name> 反向代理打通联调，生产态由控制服务 / Nginx 按路径托管，实现同源同标签页接入，入口、版本与回滚由后台统一管理。",
    },
    {
      title: "跨应用路由级 Token 校验",
      detail:
        "路由变化即校验 token，失效或 401 时清理会话并跳转登录；封装统一 HTTP 客户端，统一 Bearer 注入、业务码失败抛出、错误归一化与全局提示，降低多个子应用的接入与排错成本。",
    },
    {
      title: "多源 GIS 数据的统一组织与格式转换",
      detail:
        "数据按「数据集 → 文件组 → 原始文件」组织，接收 SHP、DXF、MIF、TAB、CSV、GPX、DWG、GeoJSON 与 GeoTIFF、IMG、JPG、PNG、GRIB2 等格式；服务端按名称、路径与内容自动归组，前端展示组装 / 解析状态、输入修订与成员详情。CSV 需配置源坐标系与 X/Y 字段、CAD 需源坐标系；格式转换工作台在浏览器 Worker 内读写 CSV / GeoJSON / SHP，识别经纬度、X/Y 与 GeoJSON 几何列，导出 ZIP 并保留 .schema，单次上限 128 MB。",
    },
    {
      title: "矢量制图与 MVT 瓦片渲染",
      detail:
        "制图工作区按「一个数据集、一个当前视窗上下文」工作：平移、缩放与图层筛选合并后请求 render-contexts，地图只读取带 contextId 的 MVT 瓦片，避免回退全量 GeoJSON；瓦片请求关闭通用 GET 自动重试并由独立队列限制在途数。图层分类、显隐与样式通过 ETag 原子保存，409 / 410 重建上下文、412 / 428 重读 ETag、422 缩小视窗；同时支持样式 JSON 导入导出与静态栅格瓦片预览。",
    },
    {
      title: "处理任务进度与多协议发布",
      detail:
        "处理任务通过 SSE 订阅 gis.progress，按 revision.epoch / sequence 比较快照新旧，进度只取 overall.percent，失败不视为 100%；任务详情保留参数、输入与产物。发布侧统一 WMS / WMTS / TMS 向导，服务详情支持地址复制与地图预览，样式版本可独立更新而数据地址保持不变。",
    },
  ],
  metrics: [
    { label: "可拆卸子应用", value: "3 个" },
    { label: "接入数据格式", value: "10+ 种" },
    { label: "发布协议", value: "3 种" },
    { label: "矢量渲染", value: "MVT 瓦片" },
  ],
  architecture: [
    {
      label: "接入",
      nodes: ["主平台 Shell", "地理信息子应用", "海洋信息子应用"],
      note: "npm workspaces 独立构建 / 发布，同源同标签页接入",
    },
    {
      label: "数据管理",
      nodes: ["数据集", "文件组", "原始文件"],
      note: "多格式自动归组、解析状态、空间检索与格式转换",
    },
    {
      label: "制图渲染",
      nodes: ["OpenLayers", "MVT 瓦片", "样式 JSON"],
      note: "视窗上下文 + ETag 原子保存，支持静态栅格瓦片",
    },
    {
      label: "处理任务",
      nodes: ["矢量 / 影像 / 地形", "SSE 进度", "处理产物"],
      note: "进度按 revision 比较新旧，失败不视为完成",
    },
    {
      label: "服务发布",
      nodes: ["WMS", "WMTS", "TMS"],
      note: "统一发布向导，服务详情支持预览与样式版本更新",
    },
    { label: "横切能力", nodes: ["统一 HTTP 客户端", "路由级 Token 校验"] },
  ],
  business: {
    caseLabel: "平台落地片段 / CASE",
    scenarios: [
      {
        title: "多业务线统一门户",
        detail:
          "客户希望一个入口访问多条业务线，新增业务按子应用独立上线，不影响主平台既有功能与版本节奏。",
      },
      {
        title: "GIS 数据治理与在线制图",
        detail:
          "将多来源矢量 / 影像数据导入平台，按数据集与文件组统一管理，按图层分类配图并在线预览，再生成静态瓦片或动态服务。",
      },
      {
        title: "OGC 服务对外开放",
        detail:
          "同一份处理成果可按 WMS / WMTS / TMS 发布，业务系统按需接入；样式调整通过样式版本独立更新，不更换数据地址。",
      },
    ],
    caseSnippet: {
      context:
        "多业务线共用门户，GIS 数据格式杂、体量大；数据导入、处理与发布链路分散，业务系统接入成本高。",
      action:
        "以 npm workspaces 拆分主平台与子应用；按数据集 / 文件组 / 原始文件组织数据；用 OpenLayers + MVT 瓦片完成矢量制图；处理任务接入 SSE 进度；统一 WMS / WMTS / TMS 发布向导。",
      result:
        "子应用可独立构建发布、同源接入；数据从导入、解析、制图到发布形成闭环，同一份成果可按多种 OGC 协议对外提供。",
    },
    deliveryStandards: [
      "数据核对：导入前确认格式、坐标系与字段，解析失败可按提示重新录入。",
      "发布验收：按 WMS / WMTS / TMS 分别验证地址、图层与预览效果。",
      "版本可回滚：发布版本与样式版本分离，更新样式不更换数据地址。",
      "任务可追踪：处理任务保留参数、输入与产物，进度可订阅、失败可定位。",
      "交付文档：提供数据导入规范、发布地址清单与子应用接入指南。",
    ],
  },
  gallery: [
    { src: "images/projects/zhongke-xingtu/dataset-wall.png", caption: "数据管理 · 数据集卡片视图" },
    { src: "images/projects/zhongke-xingtu/dataset-list.png", caption: "数据管理 · 列表视图与分类统计" },
    { src: "images/projects/zhongke-xingtu/dataset-detail.png", caption: "数据集详情 · 文件组与解析状态" },
    { src: "images/projects/zhongke-xingtu/vector-cartography.png", caption: "矢量制图 · 图层分类与样式方案" },
    { src: "images/projects/zhongke-xingtu/format-conversion.png", caption: "矢量格式转换 · SHP 预览与导出" },
    { src: "images/projects/zhongke-xingtu/processing-task.png", caption: "数据处理 · 任务详情与处理产物" },
    { src: "images/projects/zhongke-xingtu/service-detail.png", caption: "服务发布 · WMS / WMTS / TMS 预览" },
  ],
};
