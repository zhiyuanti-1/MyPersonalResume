import type { ProjectDetail } from "../types";

export const pixelLife: ProjectDetail = {
  slug: "pixel-life",
  title: "像素生活 · Android 客户端",
  context: "课程设计 / Android 客户端",
  subtitle: "家庭库存管理、保质期提醒与智能采购",
  tags: ["Java", "Android", "MVVM", "Room", "OCR", "AI"],
  cover: "images/projects/pixel-life/inventory.png",
  overview:
    "Android 课程设计项目，使用 Java、MVVM 与 Room 实现家庭库存、保质期提醒和智能采购，接入百度 OCR、百度语音与 DeepSeek。",
  background: [
    "家庭食品与日用品的库存、保质期靠人工记忆，容易过期浪费，缺少统一的记录与提醒工具。",
    "采购决策缺乏数据支撑，消耗趋势不可见，而库存录入又依赖手动输入，效率低。",
  ],
  challenges: [
    {
      title: "拍照、语音录入与采购建议",
      detail:
        "用百度 OCR 拍照识别保质期，用百度语音识别批量录入库存。DeepSeek 生成购物清单与菜谱采购清单，Canvas 自绘柱状图和折线图展示消耗趋势。",
    },
    {
      title: "可靠的后台提醒",
      detail:
        "通过 AlarmManager 调度临期和过期提醒，设备重启后由广播接收器恢复每日任务与未发送提醒。发送前检查商品状态，避免商品已过期仍提示即将过期。",
    },
    {
      title: "数据一致性与版本演进",
      detail:
        "Room 数据库第 6 版包含 5 张表，注册 3→4、4→5、5→6 三段显式迁移。每日用量在事务中按差值扣减，避免重复扣减和负库存。支持 JSON 导入导出，导入后重建提醒。",
    },
  ],
  metrics: [
    { label: "数据库表", value: "5 张" },
    { label: "显式迁移", value: "3 段" },
    { label: "单元测试文件", value: "24 个" },
    { label: "外部服务", value: "3 项" },
  ],
  architecture: [
    { label: "架构分层", nodes: ["Fragment", "ViewModel", "Repository", "DAO"], note: "MVVM" },
    { label: "数据", nodes: ["Room 数据库"], note: "数据库第 6 版，5 张表，3 段显式迁移" },
    { label: "外部服务", nodes: ["百度 OCR", "百度语音", "DeepSeek API"] },
    { label: "提醒", nodes: ["AlarmManager 后台定时提醒"] },
  ],
  business: {
    caseLabel: "库存、提醒与采购",
    scenarios: [
      {
        title: "家庭库存与保质期管理",
        detail:
          "用拍照或语音录入家庭食品和日用品，按分类与状态查看库存。",
      },
      {
        title: "库存用量记录",
        detail:
          "支持记录和撤销每日用量，并查看单品的消耗趋势。",
      },
      {
        title: "购物与菜谱采购",
        detail:
          "用库存与消耗记录辅助生成购物清单，并可按菜谱整理采购食材。",
      },
    ],
    caseSnippet: {
      context: "家庭库存靠人工记忆，容易过期浪费；手动录入效率低，采购决策缺乏数据支撑。",
      action:
        "把拍照、语音和手动录入接入同一库存流程，并用 AlarmManager 调度提醒。采购页展示单品用量趋势，也可按菜谱生成采购清单。",
      result:
        "用户可以录入库存、查看用量与临期状态、获取采购建议，并用 JSON 备份和恢复本地数据。",
    },
    deliveryStandards: [
      "通过 Android 系统文件选择器导入和导出库存 JSON。",
      "保留手动录入路径，用户可在识别失败时继续填写库存。",
      "用 JUnit 覆盖提醒策略、用量扣减、语音导入和第三方服务工具逻辑。",
    ],
  },
  gallery: [
    { src: "images/projects/pixel-life/inventory.png", caption: "库存管理主页" },
    { src: "images/projects/pixel-life/item-form.png", caption: "录入库存 · 拍照识别保质期" },
    { src: "images/projects/pixel-life/category-dialog.png", caption: "自定义分类 · 图标与颜色" },
    { src: "images/projects/pixel-life/templates.png", caption: "内置保质期系统模板" },
    { src: "images/projects/pixel-life/purchase.png", caption: "智能采购 · 使用统计" },
    { src: "images/projects/pixel-life/purchase-chart.png", caption: "消耗量柱状图 · Canvas 自绘" },
    { src: "images/projects/pixel-life/trend-line.png", caption: "单品每日使用趋势折线图" },
    { src: "images/projects/pixel-life/recipe-purchase.png", caption: "菜谱生成采购清单" },
  ],
};
