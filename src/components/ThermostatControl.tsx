import { type Device } from '../types'
import { useHome } from '../context/DeviceContext'
import { Toggle, SliderRow } from './LightControl'

const MODES = [
  { value: 'cool', label: '制冷', icon: '❄️' },
  { value: 'heat', label: '制热', icon: '🔥' },
  { value: 'auto', label: '自动', icon: '🤖' },
  { value: 'fan', label: '送风', icon: '🌀' },
] as const

export default function ThermostatControl({ device }: { device: Device }) {
  const { dispatch } = useHome()
  const state = device.state as {
    on: boolean
    targetTemp: number
    currentTemp: number
    mode: string
  }

  const modeIcon = MODES.find((m) => m.value === state.mode)?.icon ?? '❄️'

  return (
    <div className={`device-card ${!device.status ? 'opacity-60' : ''}`}>
      {/* 顶栏 */}
      <div className="flex items-center justify-between">
        <div
          className="flex cursor-pointer items-center gap-3"
          onClick={() => dispatch({ type: 'SELECT_DEVICE', deviceId: device.id })}
        >
          <span className="text-xl">{modeIcon}</span>
          <div>
            <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{device.name}</div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {state.currentTemp.toFixed(1)}°C → {state.targetTemp}°C
            </div>
          </div>
        </div>
        <Toggle
          on={state.on}
          onClick={() => dispatch({ type: 'TOGGLE', deviceId: device.id })}
        />
      </div>

      {/* 当前温度大数字 */}
      <div className="my-4 text-center">
        <span className={`text-5xl font-light tabular-nums ${state.on ? 'text-cyan-400' : 'text-gray-600'}`}>
          {state.currentTemp.toFixed(1)}
        </span>
        <span className="text-xl text-gray-500">°C</span>
      </div>

      {state.on && (
        <div className="animate-fade-in space-y-4">
          {/* 目标温度滑块 */}
          <SliderRow
            label="目标温度"
            value={state.targetTemp}
            min={16} max={30}
            valueLabel={`${state.targetTemp}°C`}
            onChange={(v) => dispatch({ type: 'SET_TARGET_TEMP', deviceId: device.id, value: v })}
          />

          {/* 模式选择 */}
          <div>
            <div className="mb-2 text-xs text-gray-500">模式</div>
            <div className="flex gap-1.5">
              {MODES.map((m) => (
                <button
                  key={m.value}
                  onClick={() =>
                    dispatch({ type: 'SET_HVAC_MODE', deviceId: device.id, value: m.value as any })
                  }
                  className={`flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-xs transition-all ${
                    state.mode === m.value
                      ? 'bg-accent-blue/15 text-accent-blue'
                      : 'bg-white/5 text-gray-500 hover:bg-white/10'
                  }`}
                >
                  <span>{m.icon}</span>
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-3 flex items-center justify-between text-xs text-gray-600">
        <span>{device.power > 0 ? `${device.power.toFixed(0)} W` : '待机'}</span>
        <span className={device.status === 'online' ? 'dot-online' : 'dot-offline'} />
      </div>
    </div>
  )
}
