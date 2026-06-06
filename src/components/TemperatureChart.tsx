import { useMemo } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useHome } from '../context/DeviceContext'

export default function TemperatureChart() {
  const { state } = useHome()

  // 取客厅传感器数据
  const sensorId = 'living-sensor'
  const history = state.sensorHistory[sensorId] ?? []

  const chartData = useMemo(() => {
    return history.slice(-60).map((s) => ({
      time: new Date(s.time).toLocaleTimeString('zh-CN', { minute: '2-digit', second: '2-digit' }),
      temperature: s.temperature,
      humidity: s.humidity,
    }))
  }, [history])

  const latest = history[history.length - 1]

  return (
    <div className="glass-panel p-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-200">环境传感器 · 客厅</h3>
          <p className="text-xs text-gray-500">过去 60 秒实时数据</p>
        </div>
        {latest && (
          <div className="flex gap-4 text-xs">
            <span className="text-accent-blue">
              🌡️ {latest.temperature.toFixed(1)}°C
            </span>
            <span className="text-accent-green">
              💧 {latest.humidity.toFixed(0)}%
            </span>
          </div>
        )}
      </div>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="humiGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4ade80" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#4ade80" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              tick={{ fontSize: 10, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="temp"
              tick={{ fontSize: 10, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
              domain={['dataMin - 1', 'dataMax + 1']}
              tickFormatter={(v) => `${v}°C`}
            />
            <YAxis
              yAxisId="humi"
              orientation="right"
              tick={{ fontSize: 10, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
              domain={[40, 80]}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              contentStyle={{
                background: '#1a1f2e',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                fontSize: 12,
              }}
              labelStyle={{ color: '#9ca3af' }}
            />
            <Legend
              wrapperStyle={{ fontSize: 11, color: '#9ca3af' }}
            />
            <Area
              yAxisId="temp"
              type="monotone"
              dataKey="temperature"
              stroke="#38bdf8"
              strokeWidth={2}
              fill="url(#tempGrad)"
              name="温度 °C"
              dot={false}
              isAnimationActive={false}
            />
            <Area
              yAxisId="humi"
              type="monotone"
              dataKey="humidity"
              stroke="#4ade80"
              strokeWidth={2}
              fill="url(#humiGrad)"
              name="湿度 %"
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
