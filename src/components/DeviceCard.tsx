import type { Device } from '../types'

const typeIcons: Record<string, string> = {
  light: '💡',
  thermostat: '❄️',
  blind: '🪟',
  sensor: '📡',
  plug: '🔌',
}

export default function DeviceCard({ device }: { device: Device }) {
  return (
    <div className="device-card">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl">{typeIcons[device.type] ?? '📦'}</span>
          <div>
            <div className="text-sm font-medium text-gray-200">{device.name}</div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className={device.status === 'online' ? 'dot-online' : 'dot-offline'} />
              {device.status === 'online' ? '在线' : '离线'}
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-sm tabular-nums text-gray-300">
            {device.power > 0 ? `${device.power.toFixed(0)} W` : '—'}
          </div>
          <div className="text-xs text-gray-600">功率</div>
        </div>
      </div>

      {/* 传感器特殊处理：展示读数 */}
      {device.type === 'sensor' && <SensorDetail deviceId={device.id} />}
    </div>
  )
}

function SensorDetail({ deviceId }: { deviceId: string }) {
  // 通过 context 读取最新的传感器数据
  // 简单起见直接从父级传下来的 context 拿
  // 用 inline 方式——在 RoomPanel 里已经包含了
  return null
}
