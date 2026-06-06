import { useHome } from '../context/DeviceContext'

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { state, dispatch } = useHome()
  const cv = state.currentView

  const navClass = (isActive: boolean) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
      isActive
        ? 'bg-accent-blue/10 text-accent-blue'
        : 'hover:bg-white/5'
    }`

  return (
    <aside className="flex w-56 flex-col border-r p-4"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-300)' }}>
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
        导航
      </h2>
      <nav className="flex flex-col gap-1">
        {/* 总览 */}
        <button
          onClick={() => dispatch({ type: 'SET_VIEW', view: 'overview' })}
          className={navClass(cv === 'overview')}
          style={{ color: cv === 'overview' ? undefined : 'var(--text-dim)' }}
        >
          <span>📊</span>
          <span className="flex-1 text-left">总览</span>
        </button>

        {/* 场景联动 */}
        <button
          onClick={() => dispatch({ type: 'SET_VIEW', view: 'scenes' })}
          className={navClass(cv === 'scenes')}
          style={{ color: cv === 'scenes' ? undefined : 'var(--text-dim)' }}
        >
          <span>🎬</span>
          <span className="flex-1 text-left">场景联动</span>
        </button>

        {/* 定时任务 */}
        <button
          onClick={() => dispatch({ type: 'SET_VIEW', view: 'schedules' })}
          className={navClass(cv === 'schedules')}
          style={{ color: cv === 'schedules' ? undefined : 'var(--text-dim)' }}
        >
          <span>⏰</span>
          <span className="flex-1 text-left">定时任务</span>
        </button>

        {/* 语音控制 */}
        <button
          onClick={() => dispatch({ type: 'SET_VIEW', view: 'voice' })}
          className={navClass(cv === 'voice')}
          style={{ color: cv === 'voice' ? undefined : 'var(--text-dim)' }}
        >
          <span>🎤</span>
          <span className="flex-1 text-left">语音控制</span>
        </button>

        <div className="my-2 border-t" style={{ borderColor: 'var(--border)' }} />

        {state.rooms.map((room) => {
          const devices = state.devices.filter((d) => d.roomId === room.id)
          const online = devices.filter((d) => d.status === 'online').length
          return (
            <button
              key={room.id}
              onClick={() => dispatch({ type: 'SELECT_ROOM', roomId: room.id })}
              className={navClass(state.selectedRoom === room.id)}
              style={{ color: state.selectedRoom === room.id ? undefined : 'var(--text-dim)' }}
            >
              <span>{room.icon}</span>
              <span className="flex-1 text-left">{room.name}</span>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{online}/{devices.length}</span>
            </button>
          )
        })}
      </nav>

      <div className="mt-auto border-t pt-4" style={{ borderColor: 'var(--border)' }}>
        <div className="rounded-lg bg-accent-blue/5 p-3">
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>系统状态</div>
          <div className="mt-1 flex items-center gap-2">
            <span className="dot-online" />
            <span className="text-xs" style={{ color: 'var(--text-dim)' }}>MQTT 已连接</span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="dot-online" />
            <span className="text-xs" style={{ color: 'var(--text-dim)' }}>MCU 在线</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
