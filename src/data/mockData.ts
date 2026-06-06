import type { Room, Device, SensorSample } from '../types'

/* ===== 房间 ===== */
export const rooms: Room[] = [
  { id: 'living',   name: '客厅', icon: '🛋️' },
  { id: 'bedroom',  name: '主卧', icon: '🛏️' },
  { id: 'kitchen',  name: '厨房', icon: '🍳' },
  { id: 'study',    name: '书房', icon: '📚' },
]

/* ===== 设备 ===== */
export const initialDevices: Device[] = [
  // —— 客厅 ——
  { id: 'living-light-1',   name: '主灯',        roomId: 'living', type: 'light',      status: 'online', state: { on: true, brightness: 80, colorTemp: 4000 }, power: 24 },
  { id: 'living-light-2',   name: '落地灯',      roomId: 'living', type: 'light',      status: 'online', state: { on: false, brightness: 40, colorTemp: 3000 }, power: 0 },
  { id: 'living-tstat',     name: '中央空调',    roomId: 'living', type: 'thermostat', status: 'online', state: { on: true, targetTemp: 26, currentTemp: 27.5, mode: 'cool' }, power: 1800 },
  { id: 'living-blind',     name: '落地窗帘',    roomId: 'living', type: 'blind',      status: 'online', state: { position: 70 }, power: 12 },
  { id: 'living-sensor',    name: '环境传感器',  roomId: 'living', type: 'sensor',     status: 'online', state: {}, power: 0.5 },
  // —— 主卧 ——
  { id: 'bedroom-light-1',  name: '主灯',        roomId: 'bedroom', type: 'light',      status: 'online', state: { on: false, brightness: 60, colorTemp: 3500 }, power: 0 },
  { id: 'bedroom-light-2',  name: '床头灯',      roomId: 'bedroom', type: 'light',      status: 'online', state: { on: true, brightness: 20, colorTemp: 2700 }, power: 6 },
  { id: 'bedroom-tstat',    name: '分体空调',    roomId: 'bedroom', type: 'thermostat', status: 'online', state: { on: true, targetTemp: 25, currentTemp: 26.0, mode: 'cool' }, power: 1200 },
  { id: 'bedroom-blind',    name: '遮光窗帘',    roomId: 'bedroom', type: 'blind',      status: 'online', state: { position: 100 }, power: 10 },
  // —— 厨房 ——
  { id: 'kitchen-light-1',  name: '顶灯',        roomId: 'kitchen', type: 'light',      status: 'online', state: { on: true, brightness: 100, colorTemp: 5000 }, power: 18 },
  { id: 'kitchen-sensor',   name: '烟感+温湿度', roomId: 'kitchen', type: 'sensor',     status: 'online', state: {}, power: 0.5 },
  // —— 书房 ——
  { id: 'study-light-1',    name: '台灯',        roomId: 'study', type: 'light',      status: 'online', state: { on: true, brightness: 50, colorTemp: 4000 }, power: 12 },
  { id: 'study-blind',      name: '百叶窗',      roomId: 'study', type: 'blind',      status: 'online', state: { position: 30 }, power: 8 },
  { id: 'study-tstat',      name: '壁挂空调',    roomId: 'study', type: 'thermostat', status: 'online', state: { on: false, targetTemp: 26, currentTemp: 27.0, mode: 'auto' }, power: 0 },
]

/* ===== 传感器历史（初始化 60 个样本） ===== */
function initHistory(): Record<string, SensorSample[]> {
  const now = Date.now()
  const history: Record<string, SensorSample[]> = {}
  const sensorIds = ['living-sensor', 'kitchen-sensor']
  for (const id of sensorIds) {
    const samples: SensorSample[] = []
    for (let i = 60; i >= 0; i--) {
      samples.push({
        time: now - i * 1000,
        temperature: 26 + Math.sin(i * 0.15) * 3 + (Math.random() - 0.5) * 0.5,
        humidity:    55 + Math.cos(i * 0.12) * 8 + (Math.random() - 0.5) * 1,
      })
    }
    history[id] = samples
  }
  return history
}

export const initialHistory = initHistory()
