import { useHome } from '../context/DeviceContext'
import type { Device } from '../types'

export default function OverviewCards() {
  const { state } = useHome()
  const devices = state.devices
  const online = devices.filter((d) => d.status === 'online').length
  const totalPower = devices.reduce((s, d) => s + d.power, 0)
  const lightsOn = devices.filter((d) => d.type === 'light' && (d.state as any).on).length
  const totalLights = devices.filter((d) => d.type === 'light').length

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <Card
        icon="🔌"
        label="在线设备"
        value={`${online}/${devices.length}`}
        sub="已连接"
        accent="text-green-400"
      />
      <Card
        icon="⚡"
        label="总功耗"
        value={`${totalPower.toFixed(0)} W`}
        sub={`≈ ${(totalPower * 24 / 1000).toFixed(1)} kWh/天`}
        accent="text-yellow-400"
      />
      <Card
        icon="💡"
        label="照明"
        value={`${lightsOn}/${totalLights}`}
        sub="已开启"
        accent="text-blue-400"
      />
      <Card
        icon="🌡️"
        label="平均室温"
        value={`${avgTemp(devices)}°C`}
        sub={`目标 ${avgTarget(devices)}°C`}
        accent="text-cyan-400"
      />
    </div>
  )
}

function Card({
  icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: string
  label: string
  value: string
  sub: string
  accent: string
}) {
  return (
    <div className="glass-panel p-4 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-gray-500">{label}</div>
          <div className={`mt-1 text-2xl font-bold tabular-nums ${accent}`}>{value}</div>
          <div className="mt-1 text-xs text-gray-600">{sub}</div>
        </div>
        <span className="text-2xl opacity-60">{icon}</span>
      </div>
    </div>
  )
}

function avgTemp(devices: Device[]) {
  const ts = devices
    .filter((d) => d.type === 'thermostat')
    .map((d) => (d.state as any).currentTemp as number)
  return ts.length ? (ts.reduce((a, b) => a + b, 0) / ts.length).toFixed(1) : '--'
}

function avgTarget(devices: Device[]) {
  const ts = devices
    .filter((d) => d.type === 'thermostat')
    .map((d) => (d.state as any).targetTemp as number)
  return ts.length ? (ts.reduce((a, b) => a + b, 0) / ts.length).toFixed(1) : '--'
}
