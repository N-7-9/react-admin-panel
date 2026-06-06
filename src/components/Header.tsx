import { useHome } from '../context/DeviceContext'
import { useClock } from '../hooks/useSimulatedMqtt'
import type { Device } from '../types'

export default function Header() {
  const { state } = useHome()
  const clock = useClock()
  const online = state.devices.filter((d) => d.status === 'online').length
  const total = state.devices.length
  const totalPower = state.devices.reduce((s, d) => s + d.power, 0)

  return (
    <header className="flex h-16 items-center justify-between border-b border-white/5 bg-surface-300/80 px-6 backdrop-blur-md">
      {/* 左侧 Logo */}
      <div className="flex items-center gap-3">
        <span className="text-2xl">🏠</span>
        <h1 className="text-lg font-semibold tracking-tight">
          Home<span className="text-accent-blue">Link</span>
        </h1>
        <span className="ml-2 rounded-full bg-accent-blue/10 px-2.5 py-0.5 text-xs text-accent-blue">
          v1.0
        </span>
      </div>

      {/* 中部状态 */}
      <div className="hidden items-center gap-6 md:flex">
        <StatusItem label="在线设备" value={`${online}/${total}`} color="text-green-400" />
        <StatusItem label="总功耗" value={`${totalPower.toFixed(0)} W`} color="text-yellow-400" />
        <StatusItem label="室温" value={`${getAvgTemp(state.devices)}°C`} color="text-cyan-400" />
      </div>

      {/* 右侧时钟 */}
      <div className="text-right">
        <div className="font-mono text-sm tracking-wider text-gray-200">{clock.time}</div>
        <div className="font-mono text-xs text-gray-500">
          {clock.date} 周{clock.dayOfWeek}
        </div>
      </div>
    </header>
  )
}

function StatusItem({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="text-center">
      <div className="text-xs text-gray-500">{label}</div>
      <div className={`text-sm font-semibold tabular-nums ${color}`}>{value}</div>
    </div>
  )
}

function getAvgTemp(devices: Device[]) {
  const temps = devices
    .filter((d) => d.type === 'thermostat')
    .map((d) => (d.state as any).currentTemp as number)
  if (temps.length === 0) return '--'
  return (temps.reduce((a, b) => a + b, 0) / temps.length).toFixed(1)
}
