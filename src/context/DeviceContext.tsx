import { createContext, useContext, useReducer, type ReactNode, type Dispatch } from 'react'
import type { SmartHomeState, DeviceAction, ScenePreset, ScheduleTask } from '../types'
import { rooms, initialDevices, initialHistory } from '../data/mockData'

/* ===== 场景预设 ===== */
const defaultScenes: ScenePreset[] = [
  {
    id: 'away',
    name: '离家',
    icon: '🚪',
    description: '关闭所有灯光、空调、窗帘 → 节能模式',
    targets: {
      'living-light-1':  { on: false },
      'living-light-2':  { on: false },
      'living-tstat':    { on: false },
      'living-blind':    { position: 0 },
      'bedroom-light-1': { on: false },
      'bedroom-light-2': { on: false },
      'bedroom-tstat':   { on: false },
      'bedroom-blind':   { position: 0 },
      'kitchen-light-1': { on: false },
      'study-light-1':   { on: false },
      'study-blind':     { position: 0 },
      'study-tstat':     { on: false },
    },
  },
  {
    id: 'home',
    name: '回家',
    icon: '🏡',
    description: '客厅灯 80% · 空调 26°C · 窗帘打开',
    targets: {
      'living-light-1':  { on: true, brightness: 80, colorTemp: 4000 },
      'living-tstat':    { on: true, targetTemp: 26, mode: 'cool' },
      'living-blind':    { position: 80 },
      'bedroom-light-2': { on: true, brightness: 20 },
    },
  },
  {
    id: 'sleep',
    name: '睡眠',
    icon: '🌙',
    description: '全屋关灯 · 空调 25°C · 窗帘全关',
    targets: {
      'living-light-1':  { on: false },
      'living-light-2':  { on: false },
      'living-tstat':    { on: true, targetTemp: 25, mode: 'cool' },
      'living-blind':    { position: 0 },
      'bedroom-light-1': { on: false },
      'bedroom-light-2': { on: true, brightness: 10 },
      'bedroom-tstat':   { on: true, targetTemp: 25, mode: 'cool' },
      'bedroom-blind':   { position: 0 },
      'kitchen-light-1': { on: false },
      'study-light-1':   { on: false },
      'study-blind':     { position: 0 },
    },
  },
  {
    id: 'movie',
    name: '观影',
    icon: '🎬',
    description: '客厅灯 20% · 窗帘全关 · 空调 26°C',
    targets: {
      'living-light-1':  { on: true, brightness: 20, colorTemp: 3500 },
      'living-light-2':  { on: false },
      'living-tstat':    { on: true, targetTemp: 26, mode: 'cool' },
      'living-blind':    { position: 0 },
      'bedroom-light-1': { on: false },
      'bedroom-light-2': { on: false },
    },
  },
]

/* ===== 初始状态 ===== */
const initialState: SmartHomeState = {
  rooms,
  devices: initialDevices,
  sensorHistory: initialHistory,
  selectedRoom: null,
  selectedDevice: null,
  currentView: 'overview',
  scenes: defaultScenes,
  schedules: [],
}

/* ===== Reducer ===== */
function reducer(state: SmartHomeState, action: DeviceAction): SmartHomeState {
  switch (action.type) {
    case 'TOGGLE': {
      return patchDevice(state, action.deviceId, (d) => {
        if (d.type === 'light') {
          const s = d.state as any
          return { ...d, power: s.on ? 0 : 20, state: { ...s, on: !s.on } }
        }
        if (d.type === 'thermostat') {
          const s = d.state as any
          return { ...d, power: s.on ? 0 : 1200, state: { ...s, on: !s.on } }
        }
        return d
      })
    }

    case 'SET_BRIGHTNESS':
      return patchDevice(state, action.deviceId, (d) => {
        const s = d.state as any
        return { ...d, power: s.on ? action.value * 0.3 : 0, state: { ...s, brightness: action.value } }
      })

    case 'SET_COLOR_TEMP':
      return patchDevice(state, action.deviceId, (d) => {
        const s = d.state as any
        return { ...d, state: { ...s, colorTemp: action.value } }
      })

    case 'SET_TARGET_TEMP':
      return patchDevice(state, action.deviceId, (d) => {
        const s = d.state as any
        return { ...d, state: { ...s, targetTemp: action.value } }
      })

    case 'SET_HVAC_MODE':
      return patchDevice(state, action.deviceId, (d) => {
        const s = d.state as any
        return { ...d, state: { ...s, mode: action.value } }
      })

    case 'SET_BLIND_POSITION':
      return patchDevice(state, action.deviceId, (d) => {
        const s = d.state as any
        return { ...d, state: { ...s, position: action.value } }
      })

    case 'SENSOR_UPDATE': {
      const { deviceId, temperature, humidity } = action
      const prev = state.sensorHistory[deviceId] ?? []
      return {
        ...state,
        sensorHistory: {
          ...state.sensorHistory,
          [deviceId]: [...prev, { time: Date.now(), temperature, humidity }].slice(-120),
        },
      }
    }

    case 'SELECT_ROOM':
      return { ...state, selectedRoom: action.roomId, selectedDevice: null, currentView: action.roomId ?? 'overview' }

    case 'SELECT_DEVICE':
      return { ...state, selectedDevice: action.deviceId }

    case 'SET_VIEW':
      return { ...state, currentView: action.view, selectedRoom: null, selectedDevice: null }

    /* ===== 场景联动 ===== */
    case 'APPLY_SCENE': {
      const scene = state.scenes.find((s) => s.id === action.sceneId)
      if (!scene) return state
      let devices = [...state.devices]
      for (const [devId, target] of Object.entries(scene.targets)) {
        devices = devices.map((d) => {
          if (d.id !== devId) return d
          return { ...d, state: { ...d.state, ...target } as any }
        })
      }
      // 根据场景调整功率
      devices = devices.map((d) => {
        if (d.type === 'light') {
          const s = d.state as any
          return { ...d, power: s.on ? (s.brightness ?? 50) * 0.3 : 0 }
        }
        if (d.type === 'thermostat') {
          const s = d.state as any
          return { ...d, power: s.on ? 1200 : 0 }
        }
        if (d.type === 'blind') {
          const s = d.state as any
          return { ...d, power: 12 }
        }
        return d
      })
      return { ...state, devices }
    }

    /* ===== 定时任务 ===== */
    case 'ADD_SCHEDULE':
      return { ...state, schedules: [...state.schedules, action.task] }

    case 'REMOVE_SCHEDULE':
      return { ...state, schedules: state.schedules.filter((t) => t.id !== action.taskId) }

    case 'TOGGLE_SCHEDULE':
      return {
        ...state,
        schedules: state.schedules.map((t) =>
          t.id === action.taskId ? { ...t, enabled: !t.enabled } : t,
        ),
      }

    case 'EXECUTE_SCHEDULE': {
      const task = state.schedules.find((t) => t.id === action.taskId)
      if (!task) return state
      return patchDevice(state, task.deviceId, (d) => {
        if (task.action === 'toggle_on') {
          const s = { ...d.state, on: true } as any
          return { ...d, state: s, power: d.type === 'thermostat' ? 1200 : 20 }
        }
        if (task.action === 'toggle_off') {
          const s = { ...d.state, on: false } as any
          return { ...d, state: s, power: 0 }
        }
        if ('type' in task.action && task.action.type === 'set_brightness') {
          const s = { ...d.state, on: true, brightness: task.action.value } as any
          return { ...d, state: s, power: task.action.value * 0.3 }
        }
        if ('type' in task.action && task.action.type === 'set_position') {
          const s = { ...d.state, position: task.action.value } as any
          return { ...d, state: s }
        }
        return d
      })
    }

    default:
      return state
  }
}

function patchDevice(
  state: SmartHomeState,
  id: string,
  fn: (d: (typeof state.devices)[number]) => (typeof state.devices)[number],
) {
  return { ...state, devices: state.devices.map((d) => (d.id === id ? fn(d) : d)) }
}

/* ===== Context ===== */
const Ctx = createContext<{
  state: SmartHomeState
  dispatch: Dispatch<DeviceAction>
} | null>(null)

export function DeviceProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>
}

export function useHome() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useHome must be used within DeviceProvider')
  return ctx
}
