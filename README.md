# 🏠 HomeLink — 智能家居控制中心

> 一个完整的智能家居前端控制面板，模拟 MCU 实时数据上报、多房间设备管理、传感器可视化。
>
> 面向嵌入式/前端全栈岗位的**作品集项目**。

---

## ✨ 功能特性

| 模块 | 说明 |
|------|------|
| **总览仪表盘** | 全局状态卡：在线设备数、总功耗、照明统计、平均室温 |
| **房间分区管理** | 客厅 / 主卧 / 厨房 / 书房，独立设备列表与控制 |
| **灯光控制** | 开关、亮度（0–100%）、色温（2700–6500K） |
| **空调控制** | 开关、目标温度设定、模式切换（制冷/制热/自动/送风） |
| **智能窗帘** | 开合百分比滑块 + 快捷按钮（全开/半开/关闭）+ 可视化 |
| **实时传感器** | 模拟 MCU 每 1.5s 上报温湿度，AreaChart 动态刷新 |
| **能耗监控** | 各房间实时功率柱状图 + 详细列表 |
| **暗色主题** | 全局玻璃态设计（Glassmorphism），适配桌面端 |

## 🧱 技术栈

```
Vite + React 18 + TypeScript + Tailwind CSS + Recharts
```

- **状态管理**: Context + useReducer（全屋设备状态集中管理）
- **数据流**: 自定义 hook `useSimulatedMqtt` 模拟 MCU → MQTT → WebSocket 实时上报
- **图表**: Recharts AreaChart（温湿度曲线）、BarChart（能耗对比）
- **构建**: Vite 5，TypeScript strict 模式

## 🚀 快速启动

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build
```

## 📁 项目结构

```
src/
├── types.ts                     # 全量 TypeScript 类型定义
├── context/DeviceContext.tsx     # 全局状态（useReducer）
├── hooks/useSimulatedMqtt.ts    # MCU 数据模拟 + 实时时钟
├── data/mockData.ts             # 初始设备数据 + 传感器历史
├── components/
│   ├── Header.tsx               # 顶部导航（Logo + 状态 + 时钟）
│   ├── Sidebar.tsx              # 房间导航 + 系统状态指示
│   ├── OverviewCards.tsx        # 总览统计卡片
│   ├── RoomPanel.tsx            # 房间面板容器
│   ├── DeviceCard.tsx           # 通用设备卡片
│   ├── LightControl.tsx         # 灯光控制组件 + 滑块/开关复用
│   ├── ThermostatControl.tsx    # 空调控制组件
│   ├── BlindControl.tsx         # 窗帘控制组件 + 可视化
│   ├── TemperatureChart.tsx     # 温湿度实时曲线
│   └── EnergyPanel.tsx          # 能耗柱状图 + 明细
├── App.tsx                      # 主布局
└── main.tsx                     # 入口
```

## 🧪 面试亮点

- **嵌入式理解**: 模拟 MCU 传感器数据上报（`useSimulatedMqtt` hook），MQTT/WebSocket 的真实场景映射
- **组件化架构**: 按设备类型分离控制组件（LightControl / ThermostatControl / BlindControl），Props + Context 通信
- **实时数据可视化**: Recharts 动态更新，60 秒滑动窗口
- **TypeScript 类型安全**: 联合类型 +  discriminated union 精确描述设备状态
- **暗色主题 + 动效**: Tailwind 自定义主题 + 玻璃态 UI + 微交互动画
