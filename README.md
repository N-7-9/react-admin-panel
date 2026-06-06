# 🏠 HomeLink — 智能家居控制中心

> 完整的 React 前端控制面板，模拟 MCU 实时数据上报、多房间设备管理、传感器可视化。
>
> 面向**前端 / 全栈 / IoT 岗位**的作品集项目。

---

## ✨ 功能总览

| 模块 | 说明 |
|------|------|
| **📊 总览仪表盘** | 全局状态卡 + 温湿度实时曲线 + 能耗柱状图 |
| **🏠 房间分区管理** | 客厅/主卧/厨房/书房，独立设备列表与控制 |
| **💡 灯光控制** | 开关、亮度 (0–100%)、色温 (2700–6500K) |
| **❄️ 空调控制** | 开关、目标温度、4 种模式 (制冷/制热/自动/送风) |
| **🪟 智能窗帘** | 开合滑块 + 可视化 + 快捷按钮 |
| **📡 实时传感器** | 模拟 MCU 每 1.5s 上报温湿度，AreaChart 动态刷新 |
| **🎬 场景联动** | 离家/回家/睡眠/观影 — 一键切换全屋设备状态 |
| **⏰ 定时任务** | 添加/删除/启停自动化任务，按星期重复 |
| **🎤 语音控制** | 自然语言命令解析：`打开客厅灯`、`空调调到24度` |
| **🔍 设备详情弹窗** | 点击设备卡片查看完整信息 + 历史图表 |
| **🎨 主题切换** | 深色/浅色主题，实时切换 |
| **📱 响应式适配** | 移动端 Sidebar 抽屉菜单 |
| **✨ 页面动效** | Framer Motion 过渡动画 + Toast 通知反馈 |

## 🧱 技术栈

```
Vite 5 + React 18 + TypeScript + Tailwind CSS + Recharts + Framer Motion
```

- **状态管理**: Context + useReducer（全屋设备状态集中管理）
- **数据流**: `useSimulatedMqtt` hook 模拟 MCU → MQTT → WebSocket 实时上报
- **图表**: Recharts AreaChart（温湿度曲线）、BarChart（能耗对比）
- **动画**: Framer Motion 页面切换 / 列表进出 / Toast 弹出
- **样式**: Tailwind CSS + CSS 变量实现深色/浅色双主题
- **构建**: Vite 5，TypeScript strict 模式

## 🚀 快速启动

```bash
# 安装依赖
npm install

# 开发模式 (localhost:3000)
npm run dev

# 生产构建
npm run build
```

## 📁 项目结构

```
src/
├── types.ts                          # 全量 TypeScript 类型定义
├── context/DeviceContext.tsx          # useReducer 全局状态 + 场景联动
├── hooks/
│   ├── useSimulatedMqtt.ts           # MCU 数据模拟 + 实时时钟
│   ├── useDeviceActions.ts           # Toast 通知集成
│   └── voiceParser.ts                # 🆕 自然语言命令解析器
├── components/
│   ├── Header.tsx                    # 顶部导航 + 主题切换 ☀️🌙 + 汉堡菜单
│   ├── Sidebar.tsx                   # 导航菜单 + 系统状态指示
│   ├── OverviewCards.tsx             # 统计卡片
│   ├── RoomPanel.tsx                 # 房间面板容器
│   ├── DeviceCard.tsx                # 通用设备卡片（可点击弹窗）
│   ├── DeviceDetailModal.tsx         # 🆕 设备详情弹窗 + 历史图表
│   ├── LightControl.tsx              # 灯光控制
│   ├── ThermostatControl.tsx         # 空调控制
│   ├── BlindControl.tsx              # 窗帘控制
│   ├── TemperatureChart.tsx          # 温湿度实时 AreaChart
│   ├── EnergyPanel.tsx               # 能耗 BarChart
│   ├── ScenePanel.tsx                # 🆕 场景联动 (4种预设)
│   ├── SchedulePanel.tsx             # 🆕 定时任务面板
│   ├── VoicePanel.tsx                # 🆕 语音控制面板
│   └── ToastProvider.tsx             # 🆕 Toast 通知系统
├── App.tsx                           # 主布局 (Framer Motion 页面切换)
└── main.tsx                          # 入口
```

## 🧪 面试亮点

- **嵌入式理解**: 模拟 MCU 传感器数据上报，MQTT/WebSocket 的真实场景映射
- **组件化架构**: 按设备类型分离控制组件，Context + useReducer 状态管理
- **实时数据可视化**: Recharts 动态更新，60 秒滑动窗口
- **TypeScript 类型安全**: discriminated union 精确描述设备状态
- **自然语言处理**: 语音命令解析器，正则匹配 + 设备模糊查找
- **工程化**: Vite 全链路构建，TypeScript strict 模式
