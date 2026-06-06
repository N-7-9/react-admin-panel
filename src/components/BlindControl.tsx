import { type Device } from '../types'
import { useHome } from '../context/DeviceContext'

export default function BlindControl({ device }: { device: Device }) {
  const { dispatch } = useHome()
  const state = device.state as { position: number }

  return (
    <div className={`device-card ${!device.status ? 'opacity-60' : ''}`}>
      <div className="flex items-center justify-between">
        <div
          className="flex cursor-pointer items-center gap-3"
          onClick={() => dispatch({ type: 'SELECT_DEVICE', deviceId: device.id })}
        >
          <span className="text-xl">🪟</span>
          <div>
            <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{device.name}</div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>开合 {state.position}%</div>
          </div>
        </div>
        <span className={device.status === 'online' ? 'dot-online' : 'dot-offline'} />
      </div>

      {/* 窗帘可视化 */}
      <div className="my-4 flex items-end justify-center gap-1" style={{ height: 60 }}>
        {Array.from({ length: 10 }).map((_, i) => {
          const open = (i + 0.5) / 10 < state.position / 100
          return (
            <div
              key={i}
              className="w-3 rounded-t-sm transition-all duration-300"
              style={{
                height: open ? `${40 + Math.random() * 20}%` : '90%',
                background: open
                  ? 'linear-gradient(180deg, rgba(56,189,248,0.3), rgba(56,189,248,0.1))'
                  : '#374151',
              }}
            />
          )
        })}
      </div>

      {/* 滑块 */}
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-gray-500">关闭</span>
        <span className="text-gray-300">{state.position}%</span>
        <span className="text-gray-500">打开</span>
      </div>
      <input
        type="range"
        min={0} max={100}
        value={state.position}
        onChange={(e) =>
          dispatch({ type: 'SET_BLIND_POSITION', deviceId: device.id, value: Number(e.target.value) })
        }
        className="w-full"
        style={{
          background: `linear-gradient(to right, #38bdf8 ${state.position}%, #374151 ${state.position}%)`,
        }}
      />

      {/* 快捷按钮 */}
      <div className="mt-3 flex gap-2">
        {[
          { label: '全开', v: 100 },
          { label: '半开', v: 50 },
          { label: '关闭', v: 0 },
        ].map((btn) => (
          <button
            key={btn.v}
            onClick={() =>
              dispatch({ type: 'SET_BLIND_POSITION', deviceId: device.id, value: btn.v })
            }
            className={`flex-1 rounded-lg py-1 text-xs transition-all ${
              state.position === btn.v
                ? 'bg-accent-blue/15 text-accent-blue'
                : 'bg-white/5 text-gray-500 hover:bg-white/10'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="mt-3 text-xs text-gray-600">
        {device.power > 0 ? `${device.power.toFixed(0)} W` : '待机'}
      </div>
    </div>
  )
}
