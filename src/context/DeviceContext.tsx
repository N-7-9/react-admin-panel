import { createContext, useContext, useReducer, type ReactNode, type Dispatch } from 'react'
import type { SmartHomeState, DeviceAction } from '../types'
import { rooms, initialDevices, initialHistory } from '../data/mockData'

/* ===== 初始状态 ===== */
const initialState: SmartHomeState = {
  rooms,
  devices: initialDevices,
  sensorHistory: initialHistory,
  selectedRoom: null,
  selectedDevice: null,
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

    case 'SET_BRIGHTNESS': {
      return patchDevice(state, action.deviceId, (d) => {
        const s = d.state as any
        return { ...d, power: s.on ? action.value * 0.3 : 0, state: { ...s, brightness: action.value } }
      })
    }

    case 'SET_COLOR_TEMP': {
      return patchDevice(state, action.deviceId, (d) => {
        const s = d.state as any
        return { ...d, state: { ...s, colorTemp: action.value } }
      })
    }

    case 'SET_TARGET_TEMP': {
      return patchDevice(state, action.deviceId, (d) => {
        const s = d.state as any
        return { ...d, state: { ...s, targetTemp: action.value } }
      })
    }

    case 'SET_HVAC_MODE': {
      return patchDevice(state, action.deviceId, (d) => {
        const s = d.state as any
        return { ...d, state: { ...s, mode: action.value } }
      })
    }

    case 'SET_BLIND_POSITION': {
      return patchDevice(state, action.deviceId, (d) => {
        const s = d.state as any
        return { ...d, state: { ...s, position: action.value } }
      })
    }

    case 'SENSOR_UPDATE': {
      const { deviceId, temperature, humidity } = action
      const prev = state.sensorHistory[deviceId] ?? []
      const now = Date.now()
      return {
        ...state,
        sensorHistory: {
          ...state.sensorHistory,
          [deviceId]: [...prev, { time: now, temperature, humidity }].slice(-120),
        },
      }
    }

    case 'SELECT_ROOM':
      return { ...state, selectedRoom: action.roomId, selectedDevice: null }

    case 'SELECT_DEVICE':
      return { ...state, selectedDevice: action.deviceId }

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
