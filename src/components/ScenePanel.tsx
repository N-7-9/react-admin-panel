import { motion } from 'framer-motion'
import { useHome } from '../context/DeviceContext'
import { useDeviceActions } from '../hooks/useDeviceActions'

export default function ScenePanel() {
  const { state } = useHome()
  const act = useDeviceActions()

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>🎬 场景联动</h2>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          一键切换全屋设备状态，模拟 MCU 广播场景指令
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {state.scenes.map((scene, i) => (
          <motion.div
            key={scene.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <button
              onClick={() => act({ type: 'APPLY_SCENE', sceneId: scene.id })}
              className="glass-panel group w-full cursor-pointer p-5 text-left transition-all hover:scale-[1.02]"
            >
              <div className="mb-3 text-3xl">{scene.icon}</div>
              <h3 className="mb-1 text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                {scene.name}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {scene.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1">
                {Object.keys(scene.targets).slice(0, 4).map((devId) => {
                  const dev = state.devices.find((d) => d.id === devId)
                  return dev ? (
                    <span
                      key={devId}
                      className="rounded-md px-2 py-0.5 text-xs"
                      style={{ backgroundColor: 'var(--surface-400)', color: 'var(--text-dim)' }}
                    >
                      {dev.name}
                    </span>
                  ) : null
                })}
                {Object.keys(scene.targets).length > 4 && (
                  <span className="rounded-md px-2 py-0.5 text-xs" style={{ backgroundColor: 'var(--surface-400)', color: 'var(--text-muted)' }}>
                    +{Object.keys(scene.targets).length - 4}
                  </span>
                )}
              </div>
            </button>
          </motion.div>
        ))}
      </div>

      {/* 当前场景效果预览 */}
      <div className="glass-panel mt-6 p-4">
        <h3 className="mb-3 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
          设备状态变化预览
        </h3>
        <div className="grid gap-2 text-xs sm:grid-cols-2 lg:grid-cols-3">
          {state.devices
            .filter((d) => d.type !== 'sensor')
            .slice(0, 12)
            .map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between rounded-lg px-3 py-2"
                style={{ backgroundColor: 'var(--surface-400)' }}
              >
                <span style={{ color: 'var(--text-dim)' }}>{d.name}</span>
                <span className="tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  {formatState(d)}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

function formatState(d: { type: string; state: Record<string, any> }) {
  if (d.type === 'light') {
    return d.state.on ? `💡 ${d.state.brightness}% ${d.state.colorTemp}K` : '🔅 关闭'
  }
  if (d.type === 'thermostat') {
    return d.state.on
      ? `❄️ ${d.state.currentTemp}→${d.state.targetTemp}°C`
      : '⏹️ 关闭'
  }
  if (d.type === 'blind') {
    return d.state.position === 0
      ? '🪟 全关'
      : d.state.position === 100
        ? '🪟 全开'
        : `🪟 ${d.state.position}%`
  }
  return '—'
}
