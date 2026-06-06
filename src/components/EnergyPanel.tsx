import { useMemo } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { useHome } from '../context/DeviceContext'

const ROOM_COLORS: Record<string, string> = {
  living:  '#38bdf8',
  bedroom: '#a78bfa',
  kitchen: '#facc15',
  study:   '#4ade80',
}

export default function EnergyPanel() {
  const { state } = useHome()

  const chartData = useMemo(() => {
    return state.rooms.map((room) => {
      const power = state.devices
        .filter((d) => d.roomId === room.id)
        .reduce((s, d) => s + d.power, 0)
      return {
        name: room.name,
        icon: room.icon,
        power: Math.round(power * 10) / 10,
        devices: state.devices.filter((d) => d.roomId === room.id).length,
      }
    })
  }, [state.rooms, state.devices])

  const totalPower = chartData.reduce((s, d) => s + d.power, 0)

  return (
    <div className="glass-panel p-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-200">能耗监控</h3>
          <p className="text-xs text-gray-500">各房间实时功率</p>
        </div>
        <span className="text-sm font-semibold text-yellow-400 tabular-nums">
          {totalPower.toFixed(0)} W
        </span>
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: '#9ca3af' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}W`}
            />
            <Tooltip
              contentStyle={{
                background: '#1a1f2e',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                fontSize: 12,
              }}
              labelStyle={{ color: '#9ca3af' }}
              formatter={(value: number) => [`${value.toFixed(0)} W`, '功率']}
            />
            <Bar
              dataKey="power"
              radius={[6, 6, 0, 0]}
              maxBarSize={60}
              isAnimationActive={false}
            >
              {chartData.map((entry, idx) => (
                <Cell
                  key={idx}
                  fill={ROOM_COLORS[state.rooms[idx]?.id] ?? '#6b7280'}
                  fillOpacity={0.8}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 各房间明细 */}
      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
        {chartData.map((d) => (
          <div key={d.name} className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
            <span className="text-gray-400">
              {d.icon} {d.name}
            </span>
            <span className="tabular-nums text-gray-200">{d.power.toFixed(0)} W</span>
          </div>
        ))}
      </div>
    </div>
  )
}
