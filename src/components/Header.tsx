import { useState, useEffect } from 'react'
import { useHome } from '../context/DeviceContext'
import { useClock } from '../hooks/useSimulatedMqtt'
import type { Device } from '../types'

export default function Header({ onMenuToggle }: { onMenuToggle?: () => void }) {
  const { state } = useHome()
  const clock = useClock()
  const online = state.devices.filter((d) => d.status === 'online').length
  const total = state.devices.length
  const totalPower = state.devices.reduce((s, d) => s + d.power, 0)

  return (
    <header className="flex h-16 items-center justify-between border-b px-6 backdrop-blur-md"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-300)' }}>
      {/* 左侧 Logo */}
      <div className="flex items-center gap-3">
        {/* 汉堡按钮（移动端） */}
        <button
          onClick={onMenuToggle}
          className="flex h-9 w-9 items-center justify-center rounded-lg transition-all hover:bg-white/10 md:hidden"
          style={{ color: 'var(--text-dim)' }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 5h14M3 10h14M3 15h14" />
          </svg>
        </button>
        <span className="text-2xl">🏠</span>
        <h1 className="text-lg font-semibold tracking-tight">
          Home<span className="text-accent-blue">Link</span>
        </h1>
        <span className="ml-2 hidden rounded-full bg-accent-blue/10 px-2.5 py-0.5 text-xs text-accent-blue sm:inline">
          v1.0
        </span>
      </div>

      {/* 中部状态 */}
      <div className="hidden items-center gap-6 md:flex">
        <StatusItem label="在线设备" value={`${online}/${total}`} color="text-green-400" />
        <StatusItem label="总功耗" value={`${totalPower.toFixed(0)} W`} color="text-yellow-400" />
        <StatusItem label="室温" value={`${getAvgTemp(state.devices)}°C`} color="text-cyan-400" />
      </div>

      {/* 右侧：主题切换 + 时钟 */}
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <div className="text-right">
          <div className="font-mono text-sm tracking-wider" style={{ color: 'var(--text-primary)' }}>{clock.time}</div>
          <div className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            {clock.date} 周{clock.dayOfWeek}
          </div>
        </div>
      </div>
    </header>
  )
}

function ThemeToggle() {
  const [isLight, setIsLight] = useState(() => localStorage.getItem('theme') === 'light')

  useEffect(() => {
    document.documentElement.classList.toggle('light', isLight)
    localStorage.setItem('theme', isLight ? 'light' : 'dark')
  }, [isLight])

  return (
    <button
      onClick={() => setIsLight((v) => !v)}
      className="flex h-8 w-8 items-center justify-center rounded-lg transition-all hover:bg-white/10"
      title="切换主题"
    >
      {isLight ? '🌙' : '☀️'}
    </button>
  )
}

function StatusItem({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="text-center">
      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</div>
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
