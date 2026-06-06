import { motion, AnimatePresence } from 'framer-motion'
import { useHome } from '../context/DeviceContext'
import { useDeviceActions } from '../hooks/useDeviceActions'
import type { Device } from '../types'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

export default function DeviceDetailModal() {
  const { state, dispatch } = useHome()
  const act = useDeviceActions()
  const deviceId = state.selectedDevice
  const device = state.devices.find((d) => d.id === deviceId)

  if (!device) return null

  const sensorHistory = deviceId ? state.sensorHistory[deviceId] : undefined
  const chartData = sensorHistory
    ? sensorHistory.slice(-60).map((s: { time: number; temperature: number }) => ({
        time: new Date(s.time).toLocaleTimeString('zh-CN', { minute: '2-digit', second: '2-digit' }),
        value: device.type === 'sensor' ? s.temperature : undefined,
      }))
    : []

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        onClick={() => dispatch({ type: 'SELECT_DEVICE', deviceId: null })}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg rounded-2xl border p-6 shadow-2xl"
          style={{
            backgroundColor: 'var(--surface-200)',
            borderColor: 'var(--border)',
          }}
        >
          {/* 关闭按钮 */}
          <button
            onClick={() => dispatch({ type: 'SELECT_DEVICE', deviceId: null })}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg transition-all hover:bg-white/10"
            style={{ color: 'var(--text-muted)' }}
          >
            ✕
          </button>

          {/* 头部 */}
          <div className="mb-5 flex items-center gap-3">
            <span className="text-2xl">{typeIcon(device.type)}</span>
            <div>
              <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>{device.name}</h3>
              <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <span className={device.status === 'online' ? 'dot-online' : 'dot-offline'} />
                {device.status === 'online' ? '在线' : '离线'}
                <span>·</span>
                <span>{device.power.toFixed(0)} W</span>
                <span>·</span>
                <span>ID: {device.id}</span>
              </div>
            </div>
          </div>

          {/* 设备详情 */}
          <div className="mb-5 grid grid-cols-2 gap-3 text-sm">
            <DetailItem label="类型" value={typeLabel(device.type)} />
            <DetailItem label="状态" value={device.status === 'online' ? '在线' : '离线'} />
            <DetailItem label="功率" value={`${device.power.toFixed(1)} W`} />
            <DetailItem label="日耗电" value={`${(device.power * 24 / 1000).toFixed(2)} kWh`} />

            {device.type === 'light' && (
              <>
                <DetailItem label="亮度" value={`${(device.state as any).brightness}%`} />
                <DetailItem label="色温" value={`${(device.state as any).colorTemp}K`} />
              </>
            )}
            {device.type === 'thermostat' && (
              <>
                <DetailItem label="当前温度" value={`${(device.state as any).currentTemp.toFixed(1)}°C`} />
                <DetailItem label="目标温度" value={`${(device.state as any).targetTemp}°C`} />
                <DetailItem label="模式" value={(device.state as any).mode} />
              </>
            )}
            {device.type === 'blind' && (
              <DetailItem label="开合度" value={`${(device.state as any).position}%`} />
            )}
          </div>

          {/* 传感器图表 */}
          {chartData.length > 0 && (
            <div className="mb-4">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                传感器历史
              </h4>
              <div className="h-36">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="modalGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" tick={{ fontSize: 9, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 9, fill: '#6b7280' }} axisLine={false} tickLine={false} domain={['dataMin - 1', 'dataMax + 1']} />
                    <Tooltip
                      contentStyle={{ background: '#1a1f2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 11 }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#38bdf8" strokeWidth={2} fill="url(#modalGrad)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* 快捷操作 */}
          <div className="flex gap-2">
            {(device.type === 'light' || device.type === 'thermostat') && (
              <button
                onClick={() => act({ type: 'TOGGLE', deviceId: device.id })}
                className="flex-1 rounded-xl py-2.5 text-sm font-medium transition-all"
                style={{
                  backgroundColor: (device.state as any).on ? 'rgba(239,68,68,0.15)' : 'rgba(56,189,248,0.15)',
                  color: (device.state as any).on ? '#f87171' : '#38bdf8',
                }}
              >
                {(device.state as any).on ? '关闭' : '开启'}
              </button>
            )}
            <button
              onClick={() => dispatch({ type: 'SELECT_DEVICE', deviceId: null })}
              className="flex-1 rounded-xl py-2.5 text-sm transition-all"
              style={{ backgroundColor: 'var(--surface-400)', color: 'var(--text-dim)' }}
            >
              关闭
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg px-3 py-2" style={{ backgroundColor: 'var(--surface-400)' }}>
      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</div>
      <div className="text-sm font-medium tabular-nums" style={{ color: 'var(--text-primary)' }}>{value}</div>
    </div>
  )
}

function typeIcon(type: string) {
  const map: Record<string, string> = { light: '💡', thermostat: '❄️', blind: '🪟', sensor: '📡', plug: '🔌' }
  return map[type] ?? '📦'
}

function typeLabel(type: string) {
  const map: Record<string, string> = { light: '灯光', thermostat: '空调', blind: '窗帘', sensor: '传感器', plug: '插座' }
  return map[type] ?? '未知'
}
