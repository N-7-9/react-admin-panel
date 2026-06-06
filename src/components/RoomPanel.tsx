import type { Device } from '../types'
import { useHome } from '../context/DeviceContext'
import DeviceCard from './DeviceCard'
import LightControl from './LightControl'
import ThermostatControl from './ThermostatControl'
import BlindControl from './BlindControl'

export default function RoomPanel({ roomId }: { roomId: string }) {
  const { state } = useHome()
  const room = state.rooms.find((r) => r.id === roomId)
  if (!room) return null

  const devices = state.devices.filter((d) => d.roomId === roomId)

  return (
    <div className="animate-fade-in">
      <div className="mb-4 flex items-center gap-3">
        <span className="text-2xl">{room.icon}</span>
        <div>
          <h2 className="text-lg font-semibold text-gray-100">{room.name}</h2>
          <p className="text-xs text-gray-500">{devices.filter((d) => d.status === 'online').length}/{devices.length} 台设备在线</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {devices.map((device) => (
          <div key={device.id}>
            {device.type === 'light' ? (
              <LightControl device={device} />
            ) : device.type === 'thermostat' ? (
              <ThermostatControl device={device} />
            ) : device.type === 'blind' ? (
              <BlindControl device={device} />
            ) : (
              <DeviceCard device={device} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
