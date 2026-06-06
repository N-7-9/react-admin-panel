/* ===== 设备类型 ===== */

export type DeviceType = 'light' | 'thermostat' | 'blind' | 'sensor' | 'plug'

export type DeviceStatus = 'online' | 'offline'

export type HvacMode = 'cool' | 'heat' | 'auto' | 'fan'

/** 灯光 */
export interface LightState {
  on: boolean
  brightness: number       // 0–100
  colorTemp: number        // 2700–6500K
}

/** 空调/温控 */
export interface ThermostatState {
  on: boolean
  targetTemp: number       // °C
  currentTemp: number      // °C
  mode: HvacMode
}

/** 智能窗帘 */
export interface BlindState {
  position: number         // 0(全关)–100(全开)
}

/** 传感器读数 */
export interface SensorReading {
  temperature: number
  humidity: number
  updatedAt: number
}

/** 通用设备 */
export interface Device {
  id: string
  name: string
  roomId: string
  type: DeviceType
  status: DeviceStatus
  // 按 type 区分负载数据
  state: LightState | ThermostatState | BlindState | Record<string, never>
  power: number             // 当前功率 W
}

/* ===== 房间 ===== */

export interface Room {
  id: string
  name: string
  icon: string
}

/* ===== 传感器历史 ===== */

export interface SensorSample {
  time: number
  temperature: number
  humidity: number
}

/* ===== 全局状态 ===== */

export interface SmartHomeState {
  rooms: Room[]
  devices: Device[]
  sensorHistory: Record<string, SensorSample[]>   // deviceId → 60s 滑动窗口
  selectedRoom: string | null
  selectedDevice: string | null
}

/* ===== Action ===== */

export type DeviceAction =
  | { type: 'TOGGLE'; deviceId: string }
  | { type: 'SET_BRIGHTNESS'; deviceId: string; value: number }
  | { type: 'SET_COLOR_TEMP'; deviceId: string; value: number }
  | { type: 'SET_TARGET_TEMP'; deviceId: string; value: number }
  | { type: 'SET_HVAC_MODE'; deviceId: string; value: HvacMode }
  | { type: 'SET_BLIND_POSITION'; deviceId: string; value: number }
  | { type: 'SENSOR_UPDATE'; deviceId: string; temperature: number; humidity: number }
  | { type: 'SELECT_ROOM'; roomId: string | null }
  | { type: 'SELECT_DEVICE'; deviceId: string | null }
