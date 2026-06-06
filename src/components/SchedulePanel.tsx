import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useHome } from '../context/DeviceContext'
import type { ScheduleTask } from '../types'

export default function SchedulePanel() {
  const { state, dispatch } = useHome()

  const [showForm, setShowForm] = useState(false)
  const [label, setLabel] = useState('')
  const [hour, setHour] = useState(8)
  const [minute, setMinute] = useState(0)
  const [deviceId, setDeviceId] = useState(state.devices[0]?.id ?? '')
  const [actionType, setActionType] = useState<'toggle_on' | 'toggle_off'>('toggle_on')
  const [days, setDays] = useState<number[]>([1, 2, 3, 4, 5])

  const toggleDay = (d: number) => {
    setDays((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]))
  }

  const addTask = () => {
    if (!label || !deviceId) return
    const task: ScheduleTask = {
      id: Date.now().toString(36),
      label,
      hour,
      minute,
      days,
      deviceId,
      action: actionType,
      enabled: true,
    }
    dispatch({ type: 'ADD_SCHEDULE', task })
    setShowForm(false)
    setLabel('')
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>⏰ 定时任务</h2>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            自动化设备控制，到期自动执行
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-accent-blue px-4 py-2 text-sm font-medium text-white transition-all hover:bg-accent-blue/80"
        >
          + 添加任务
        </button>
      </div>

      {/* 添加表单 */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-panel mb-6 overflow-hidden"
          >
            <div className="grid gap-4 p-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs" style={{ color: 'var(--text-muted)' }}>任务名称</label>
                <input
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="如：早上开灯"
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none transition-all"
                  style={{
                    backgroundColor: 'var(--surface-400)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs" style={{ color: 'var(--text-muted)' }}>设备</label>
                <select
                  value={deviceId}
                  onChange={(e) => setDeviceId(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--surface-400)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {state.devices.filter((d) => d.type !== 'sensor').map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="mb-1 block text-xs" style={{ color: 'var(--text-muted)' }}>时</label>
                  <input
                    type="number" min={0} max={23}
                    value={hour}
                    onChange={(e) => setHour(Number(e.target.value))}
                    className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--surface-400)',
                      borderColor: 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
                <div className="flex-1">
                  <label className="mb-1 block text-xs" style={{ color: 'var(--text-muted)' }}>分</label>
                  <input
                    type="number" min={0} max={59}
                    value={minute}
                    onChange={(e) => setMinute(Number(e.target.value))}
                    className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--surface-400)',
                      borderColor: 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
                <div className="flex-1">
                  <label className="mb-1 block text-xs" style={{ color: 'var(--text-muted)' }}>动作</label>
                  <select
                    value={actionType}
                    onChange={(e) => setActionType(e.target.value as any)}
                    className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--surface-400)',
                      borderColor: 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <option value="toggle_on">开启</option>
                    <option value="toggle_off">关闭</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs" style={{ color: 'var(--text-muted)' }}>重复</label>
                <div className="flex gap-1">
                  {['日', '一', '二', '三', '四', '五', '六'].map((d, i) => (
                    <button
                      key={i}
                      onClick={() => toggleDay(i)}
                      className={`h-8 w-8 rounded-lg text-xs transition-all ${
                        days.includes(i)
                          ? 'bg-accent-blue text-white'
                          : ''
                      }`}
                      style={{
                        backgroundColor: days.includes(i) ? undefined : 'var(--surface-400)',
                        color: days.includes(i) ? undefined : 'var(--text-dim)',
                      }}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t px-4 py-3"
              style={{ borderColor: 'var(--border)' }}>
              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg px-4 py-2 text-sm transition-all"
                style={{ color: 'var(--text-dim)', backgroundColor: 'var(--surface-400)' }}
              >
                取消
              </button>
              <button
                onClick={addTask}
                className="rounded-lg bg-accent-blue px-4 py-2 text-sm font-medium text-white transition-all hover:bg-accent-blue/80"
              >
                添加
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 任务列表 */}
      {state.schedules.length === 0 ? (
        <div className="glass-panel flex flex-col items-center justify-center py-12 text-center">
          <span className="mb-2 text-3xl">📭</span>
          <p className="text-sm" style={{ color: 'var(--text-dim)' }}>暂无定时任务</p>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>点击上方「添加任务」创建第一个自动化</p>
        </div>
      ) : (
        <div className="space-y-2">
          <AnimatePresence>
            {state.schedules.map((task) => {
              const dev = state.devices.find((d) => d.id === task.deviceId)
              return (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass-panel flex items-center gap-4 p-4"
                  style={{ opacity: task.enabled ? 1 : 0.5 }}
                >
                  <button
                    onClick={() => dispatch({ type: 'TOGGLE_SCHEDULE', taskId: task.id })}
                    className={`relative h-6 w-11 flex-shrink-0 rounded-full transition-colors ${
                      task.enabled ? 'bg-accent-blue' : 'bg-gray-700'
                    }`}
                  >
                    <span
                      className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                        task.enabled ? 'translate-x-5' : ''
                      }`}
                    />
                  </button>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-semibold tabular-nums"
                        style={{ color: 'var(--text-primary)' }}>
                        {String(task.hour).padStart(2, '0')}:{String(task.minute).padStart(2, '0')}
                      </span>
                      <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{task.label}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                      <span>{dev?.name ?? '未知设备'}</span>
                      <span>·</span>
                      <span>{task.action === 'toggle_on' ? '开启' : '关闭'}</span>
                      <span>·</span>
                      <span>
                        周{task.days.map((d) => ['日', '一', '二', '三', '四', '五', '六'][d]).join(' ')}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => dispatch({ type: 'REMOVE_SCHEDULE', taskId: task.id })}
                    className="rounded-lg p-2 text-sm transition-all hover:bg-red-500/10"
                    style={{ color: 'var(--text-muted)' }}
                    title="删除"
                  >
                    🗑️
                  </button>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
