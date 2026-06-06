import { DeviceProvider, useHome } from './context/DeviceContext'
import { useSimulatedMqtt } from './hooks/useSimulatedMqtt'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import OverviewCards from './components/OverviewCards'
import RoomPanel from './components/RoomPanel'
import TemperatureChart from './components/TemperatureChart'
import EnergyPanel from './components/EnergyPanel'

function Dashboard() {
  const { state } = useHome()

  // 启动 MCU 模拟数据流
  useSimulatedMqtt()

  return (
    <div className="flex h-screen flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6">
          {state.selectedRoom ? (
            <RoomPanel roomId={state.selectedRoom} />
          ) : (
            <Overview />
          )}
        </main>
      </div>
    </div>
  )
}

function Overview() {
  return (
    <div className="animate-fade-in space-y-6 pb-8">
      <div>
        <h2 className="text-lg font-semibold text-gray-100">总览仪表盘</h2>
        <p className="text-xs text-gray-500">实时监控 · 全屋设备状态</p>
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
