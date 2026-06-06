import { type Device } from '../types'
import { useHome } from '../context/DeviceContext'

export default function LightControl({ device }: { device: Device }) {
  const { dispatch } = useHome()
  const state = device.state as { on: boolean; brightness: number; colorTemp: number }

  return (
    <div className={`device-card ${!device.status || !state.on ? 'opacity-60' : ''}`}>
      {/* 顶栏：名称 + 开关 */}
      <div className="flex items-center justify-between">
        <div
          className="flex cursor-pointer items-center gap-3"
          onClick={() => dispatch({ type: 'SELECT_DEVICE', deviceId: device.id })}
        >
          <span className="text-xl">{state.on ? '💡' : '🔅'}</span>
          <div>
            <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{device.name}</div>
            <div className="text-xs text-gray-500">
              色温 {state.colorTemp}K · {state.brightness}%
            </div>
          </div>
        </div>
        <Toggle
          on={state.on}
          onClick={() => dispatch({ type: 'TOGGLE', deviceId: device.id })}
        />
      </div>

      {state.on && (
        <div className="mt-4 animate-fade-in space-y-3">
          {/* 亮度 */}
          <SliderRow
            label="亮度"
            value={state.brightness}
            min={1} max={100}
            onChange={(v) => dispatch({ type: 'SET_BRIGHTNESS', deviceId: device.id, value: v })}
          />
          {/* 色温 */}
          <SliderRow
            label="色温"
            value={state.colorTemp}
            min={2700} max={6500} step={100}
            valueLabel={`${state.colorTemp}K`}
            onChange={(v) => dispatch({ type: 'SET_COLOR_TEMP', deviceId: device.id, value: v })}
          />
        </div>
      )}

      <div className="mt-3 flex items-center justify-between text-xs text-gray-600">
        <span>{device.power > 0 ? `${device.power.toFixed(0)} W` : '待机'}</span>
        <span className={device.status === 'online' ? 'dot-online' : 'dot-offline'} />
      </div>
    </div>
  )
}

/* ----- 通用子组件 ----- */

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`relative h-6 w-11 rounded-full transition-colors ${
        on ? 'bg-accent-blue' : 'bg-gray-700'
      }`}
    >
      <span
        className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
          on ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  )
}

function SliderRow({
  label,
  value,
  min,
  max,
  step = 1,
  valueLabel,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  valueLabel?: string
  onChange: (v: number) => void
}) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-gray-500">{label}</span>
        <span className="text-gray-300 tabular-nums">{valueLabel ?? value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
        style={{
          background: `linear-gradient(to right, #38bdf8 ${((value - min) / (max - min)) * 100}%, #374151 ${((value - min) / (max - min)) * 100}%)`,
        }}
      />
    </div>
  )
}

export { Toggle, SliderRow }
