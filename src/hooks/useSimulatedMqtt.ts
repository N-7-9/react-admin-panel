import { useEffect } from 'react'
import { useHome } from '../context/DeviceContext'

/**
 * 模拟 MCU 通过 MQTT 上报温湿度数据
 * 实际项目中这里会是 WebSocket / MQTT 客户端
 */
export function useSimulatedMqtt() {
  const { state, dispatch } = useHome()

  useEffect(() => {
    const sensorIds = state.devices
      .filter((d) => d.type === 'sensor')
      .map((d) => d.id)

    if (sensorIds.length === 0) return

    const baseTemps: Record<string, number> = {}
    const baseHumids: Record<string, number> = {}
    for (const id of sensorIds) {
      const hist = state.sensorHistory[id]
      const last = hist?.[hist.length - 1]
      baseTemps[id] = last?.temperature ?? 26
      baseHumids[id] = last?.humidity ?? 55
    }

    const interval = setInterval(() => {
      for (const id of sensorIds) {
        // 模拟传感器随机漂移 ±0.3°C / ±1%RH
        const dt = (Math.random() - 0.5) * 0.6
        const dh = (Math.random() - 0.5) * 2
        dispatch({
          type: 'SENSOR_UPDATE',
          deviceId: id,
          temperature: +(baseTemps[id] + dt).toFixed(1),
          humidity:    +(baseHumids[id] + dh).toFixed(1),
        })
      }
    }, 1500)

    return () => clearInterval(interval)
  }, [state.devices, state.sensorHistory, dispatch])
}

/**
 * 实时时钟
 */
export function useClock() {
  // 直接用 Date，不存储状态避免不必要的重渲染
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return {
    time: `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`,
    date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
    dayOfWeek: ['日', '一', '二', '三', '四', '五', '六'][now.getDay()],
  }
}
