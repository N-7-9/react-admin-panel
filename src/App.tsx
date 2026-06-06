import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DeviceProvider, useHome } from './context/DeviceContext'
import { ToastProvider } from './components/ToastProvider'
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
import DeviceDetailModal from './components/DeviceDetailModal'
import ErrorBoundary from './components/ErrorBoundary'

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
  const [mobileSidebar, setMobileSidebar] = useState(false)

  useSimulatedMqtt()

  const view = state.currentView

  return (
    <div className="flex h-screen flex-col">
      <Header onMenuToggle={() => setMobileSidebar((v) => !v)} />

      <div className="relative flex flex-1 overflow-hidden">
        {/* 桌面端 Sidebar */}
        <div className="hidden md:flex">
          <Sidebar onNavigate={() => {}} />
        </div>

        {/* 移动端 Sidebar 抽屉 */}
        <AnimatePresence>
          {mobileSidebar && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-30 bg-black/40 md:hidden"
                onClick={() => setMobileSidebar(false)}
              />
              <motion.div
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                className="fixed left-0 top-0 z-40 h-full md:hidden"
              >
                <Sidebar onNavigate={() => setMobileSidebar(false)} />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* 主内容区 */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <DeviceDetailModal />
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
    <ErrorBoundary>
      <DeviceProvider>
        <ToastProvider>
          <Dashboard />
        </ToastProvider>
      </DeviceProvider>
    </ErrorBoundary>
  )
}
