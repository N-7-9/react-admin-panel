import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useHome } from '../context/DeviceContext'
import { parseCommand } from '../hooks/voiceParser'

const SUGGESTIONS = [
  '打开客厅灯',
  '关闭卧室空调',
  '把客厅空调调到24度',
  '把落地灯调到60%',
  '把窗帘开到一半',
  '关闭所有灯光',
]

export default function VoicePanel() {
  const { state, dispatch } = useHome()
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<{ text: string; success: boolean }[]>([])
  const [isListening, setIsListening] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // 自动聚焦
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (cmd?: string) => {
    const text = (cmd ?? input).trim()
    if (!text) return

    const result = parseCommand(text, state.devices)
    setHistory((prev) => [...prev.slice(-19), { text: result.text, success: result.success }])

    if (result.action) {
      // 延迟一点执行，让用户看到反馈
      setTimeout(() => {
        dispatch(result.action as any)
      }, 300)
    }

    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>🎤 语音控制</h2>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          输入自然语言命令控制设备，模拟语音识别结果
        </p>
      </div>

      {/* 输入区 */}
      <div className="glass-panel mb-6 p-4">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder='输入指令，如 "打开客厅灯"'
              className="w-full rounded-xl border px-4 py-3 pr-12 text-sm outline-none transition-all"
              style={{
                backgroundColor: 'var(--surface-400)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
            {/* 麦克风动画 */}
            <button
              onClick={() => {
                setIsListening((v) => !v)
                if (!isListening) {
                  inputRef.current?.focus()
                }
              }}
              className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 transition-all ${
                isListening ? 'bg-red-500/20' : 'hover:bg-white/10'
              }`}
            >
              {isListening ? (
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="inline-block"
                >
                  🎙️
                </motion.span>
              ) : (
                <span>🎤</span>
              )}
            </button>
          </div>
          <button
            onClick={() => handleSubmit()}
            className="rounded-xl bg-accent-blue px-6 py-3 text-sm font-medium text-white transition-all hover:bg-accent-blue/80"
          >
            执行
          </button>
        </div>

        {/* 快捷建议 */}
        <div className="mt-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => {
                setInput(s)
                handleSubmit(s)
              }}
              className="rounded-lg px-3 py-1.5 text-xs transition-all hover:bg-accent-blue/10"
              style={{ backgroundColor: 'var(--surface-400)', color: 'var(--text-dim)' }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* 历史记录 */}
      <div className="glass-panel p-4">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
          执行记录
        </h3>

        {history.length === 0 ? (
          <div className="flex flex-col items-center py-8 text-center">
            <span className="mb-2 text-3xl">🎤</span>
            <p className="text-sm" style={{ color: 'var(--text-dim)' }}>还没有指令记录</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>在上方输入指令开始控制设备</p>
          </div>
        ) : (
          <div className="space-y-2">
            <AnimatePresence>
              {[...history].reverse().map((h, i) => (
                <motion.div
                  key={history.length - i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm"
                  style={{
                    backgroundColor: h.success ? 'rgba(74,222,128,0.05)' : 'rgba(248,113,113,0.05)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span>{h.success ? '✅' : '❌'}</span>
                  <span>{h.text}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}
