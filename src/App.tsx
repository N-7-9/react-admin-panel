import { motion, AnimatePresence } from 'framer-motion'
import { DeviceProvider, useHome } from './context/DeviceContext'
import { useSimulatedMqtt } from './hooks/useSimulatedMqtt'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import OverviewCards from './components/OverviewCards'
import RoomPanel from './components/RoomPanel'
import TemperatureChart from './components/TemperatureChart'
import EnergyPanel from './components/EnergyPanel'
import ScenePanel from './components/ScenePanel'
import SchedulePanel from './components/SchedulePanel'
import VoicePanel from './components/VoicePanel'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  in:     { opacity: 1, y: 0 },
  out:    { opacity: 0, y: -12 },
}

const pageTransition = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 30,
}

function Dashboard() {
  const { state } = useHome()

  // 启动 MCU 模拟数据流
  useSimulatedMqtt()

  const view = state.currentView

  return (
    <div className="flex h-screen flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              {view === 'overview' && <Overview />}
              {view === 'scenes' && <ScenePanel />}
              {view === 'schedules' && <SchedulePanel />}
              {view === 'voice' && <VoicePanel />}
              {view !== 'overview' && view !== 'scenes' && view !== 'schedules' && view !== 'voice' && (
                <RoomPanel roomId={view} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

function Overview() {
  return (
    <div className="animate-fade-in space-y-6 pb-8">
      <div>
        <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>总览仪表盘</h2>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>实时监控 · 全屋设备状态</p>
      </div>

      <OverviewCards />

      <div className="grid gap-6 lg:grid-cols-2">
        <TemperatureChart />
        <EnergyPanel />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <DeviceProvider>
      <Dashboard />
    </DeviceProvider>
  )
}
