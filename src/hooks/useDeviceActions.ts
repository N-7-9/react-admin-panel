import { useCallback, useRef, useEffect } from 'react'
import { useHome } from '../context/DeviceContext'
import { useToast } from '../components/ToastProvider'
import type { DeviceAction, Device } from '../types'

/**
 * 包装 dispatch，自动根据 action 类型生成 Toast 通知
 * 同时跟踪设备状态变化，生成"XX 温度从 26.0°C 变为 27.0°C"这类消息
 */
export function useDeviceActions() {
  const { state, dispatch } = useHome()
  const toast = useToast()
  const prevDevices = useRef<Device[]>(state.devices)

  // 跟踪设备变化 → toast
  useEffect(() => {
    const prev = prevDevices.current
    for (const d of state.devices) {
      const p = prev.find((x) => x.id === d.id)
      if (!p) continue

      // 开关变化
      if (p.type === 'light' || p.type === 'thermostat') {
        const pState = p.state as any
        const dState = d.state as any
        if (pState.on !== dState.on) {
          toast.show(`${d.name}${dState.on ? '已打开 ✅' : '已关闭'}`)
        }
      }
    }
    prevDevices.current = state.devices
  }, [state.devices, toast])

  const act = useCallback(
    (action: DeviceAction) => {
      // 生成 toast
      if (action.type === 'TOGGLE') {
        const dev = state.devices.find((d) => d.id === action.deviceId)
        if (dev) {
          const isOn = dev.type === 'light'
            ? (dev.state as any).on
            : (dev.state as any).on
          toast.show(isOn ? `正在关闭 ${dev.name}...` : `正在打开 ${dev.name}...`)
        }
      } else if (action.type === 'SET_BRIGHTNESS') {
        const dev = state.devices.find((d) => d.id === action.deviceId)
        if (dev) toast.show(`${dev.name} 亮度调到 ${action.value}%`)
      } else if (action.type === 'SET_TARGET_TEMP') {
        const dev = state.devices.find((d) => d.id === action.deviceId)
        if (dev) toast.show(`${dev.name} 设定 ${action.value}°C`)
      } else if (action.type === 'SET_BLIND_POSITION') {
        const dev = state.devices.find((d) => d.id === action.deviceId)
        if (dev) toast.show(`${dev.name} ${action.value === 0 ? '已关闭' : `开到 ${action.value}%`}`)
      } else if (action.type === 'APPLY_SCENE') {
        const scene = state.scenes.find((s) => s.id === action.sceneId)
        if (scene) toast.show(`🎬 场景「${scene.name}」已执行`)
      }

      dispatch(action)
    },
    [state.devices, state.scenes, dispatch, toast],
  )

  return act
}
