import { useHome } from '../context/DeviceContext'
import type { Device } from '../types'

const typeIcons: Record<string, string> = {
  light: '💡',
  thermostat: '❄️',
  blind: '🪟',
  sensor: '📡',
  plug: '🔌',
}

export default function DeviceCard({ device }: { device: Device }) {
  const { dispatch } = useHome()

  return (
    <div
      className="device-card cursor-pointer"
      onClick={() => dispatch({ type: 'SELECT_DEVICE', deviceId: device.id })}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl">{typeIcons[device.type] ?? '📦'}</span>
          <div>
            <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{device.name}</div>
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span className={device.status === 'online' ? 'dot-online' : 'dot-offline'} />
              {device.status === 'online' ? '在线' : '离线'}
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-sm tabular-nums" style={{ color: 'var(--text-dim)' }}>
            {device.power > 0 ? `${device.power.toFixed(0)} W` : '—'}
          </div>
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>功率</div>
        </div>
      </div>

      {/* 传感器特殊处理：展示读数 */}
      {device.type === 'sensor' && <SensorDetail deviceId={device.id} />}

      <div className="mt-2 text-right text-xs" style={{ color: 'var(--text-muted)' }}>
        👆 点击查看详情
      </div>
    </div>
  )
}

function SensorDetail({ deviceId }: { deviceId: string }) {
  return null
}
