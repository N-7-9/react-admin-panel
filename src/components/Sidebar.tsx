import { useHome } from '../context/DeviceContext'

export default function Sidebar() {
  const { state, dispatch } = useHome()

  return (
    <aside className="flex w-56 flex-col border-r border-white/5 bg-surface-300/50 p-4">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">房间</h2>
      <nav className="flex flex-col gap-1">
        <button
          onClick={() => dispatch({ type: 'SELECT_ROOM', roomId: null })}
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
            state.selectedRoom === null
              ? 'bg-accent-blue/10 text-accent-blue'
              : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
          }`}
        >
          <span>📊</span>
          <span>总览</span>
        </button>

        {state.rooms.map((room) => {
          const devices = state.devices.filter((d) => d.roomId === room.id)
          const online = devices.filter((d) => d.status === 'online').length
          return (
            <button
              key={room.id}
              onClick={() => dispatch({ type: 'SELECT_ROOM', roomId: room.id })}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
                state.selectedRoom === room.id
                  ? 'bg-accent-blue/10 text-accent-blue'
                  : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
              }`}
            >
              <span>{room.icon}</span>
              <span className="flex-1 text-left">{room.name}</span>
              <span className="text-xs text-gray-600">{online}/{devices.length}</span>
            </button>
          )
        })}
      </nav>

      <div className="mt-auto border-t border-white/5 pt-4">
        <div className="rounded-lg bg-accent-blue/5 p-3">
          <div className="text-xs text-gray-500">系统状态</div>
          <div className="mt-1 flex items-center gap-2">
            <span className="dot-online" />
            <span className="text-xs text-gray-300">MQTT 已连接</span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="dot-online" />
            <span className="text-xs text-gray-300">MCU 在线</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
