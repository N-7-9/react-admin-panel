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

/* ===== 场景联动 ===== */

export type SceneId = 'away' | 'home' | 'sleep' | 'movie'

export interface ScenePreset {
  id: SceneId
  name: string
  icon: string
  description: string
  /** 每个设备的 target 状态 */
  targets: Record<string, Partial<LightState | ThermostatState | BlindState>>
}

/* ===== 定时任务 ===== */

export interface ScheduleTask {
  id: string
  label: string
  hour: number
  minute: number
  days: number[]       // 0=Sun, 1=Mon, ...
  deviceId: string
  action: 'toggle_on' | 'toggle_off' | { type: 'set_brightness'; value: number } | { type: 'set_position'; value: number }
  enabled: boolean
}

/* ===== 视图路由 ===== */

export type AppView = 'overview' | 'scenes' | 'schedules' | 'voice' | string

/* ===== 全局状态 ===== */

export interface SmartHomeState {
  rooms: Room[]
  devices: Device[]
  sensorHistory: Record<string, SensorSample[]>
  selectedRoom: string | null
  selectedDevice: string | null
  currentView: AppView
  scenes: ScenePreset[]
  schedules: ScheduleTask[]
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
  | { type: 'SET_VIEW'; view: AppView }
  // 场景
  | { type: 'APPLY_SCENE'; sceneId: SceneId }
  // 定时
  | { type: 'ADD_SCHEDULE'; task: ScheduleTask }
  | { type: 'REMOVE_SCHEDULE'; taskId: string }
  | { type: 'TOGGLE_SCHEDULE'; taskId: string }
  | { type: 'EXECUTE_SCHEDULE'; taskId: string }
