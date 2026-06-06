/**
 * 简易自然语言命令解析器
 * 将中文语音/文本指令映射为设备操作
 */

import type { Device } from '../types'

export interface ParsedCommand {
  success: boolean
  text: string
  action?: {
    type: string
    deviceId: string
    payload?: Record<string, any>
  }
}

type Rule = {
  pattern: RegExp
  extract: (match: RegExpMatchArray, devices: Device[]) => ParsedCommand['action'] | null
}

const rules: Rule[] = [
  // "打开/关闭 XXX"
  {
    pattern: /^(打开|关闭|开|关)(.+)/,
    extract: ([, verb, target], devices) => {
      const dev = findDevice(target, devices)
      if (!dev) return null
      return { type: 'TOGGLE', deviceId: dev.id, payload: { wantOn: verb === '打开' || verb === '开' } }
    },
  },
  // "把 XXX 调到 Y 度" (空调)
  {
    pattern: /把(.+?)(调到?|设为?|设定为?|设置为?)(\d+)\s*度/,
    extract: ([, target, , tempStr], devices) => {
      const dev = findDevice(target, devices)
      if (!dev || dev.type !== 'thermostat') return null
      const temp = Math.max(16, Math.min(30, Number(tempStr)))
      return { type: 'SET_TARGET_TEMP', deviceId: dev.id, payload: { value: temp } }
    },
  },
  // "把 XXX 调到 Y%" (亮度/窗帘)
  {
    pattern: /把(.+?)(调到?|设为?)(\d+)\s*%/,
    extract: ([, target, , pctStr], devices) => {
      const dev = findDevice(target, devices)
      if (!dev) return null
      const pct = Math.max(0, Math.min(100, Number(pctStr)))
      if (dev.type === 'light') {
        return { type: 'SET_BRIGHTNESS', deviceId: dev.id, payload: { value: pct } }
      }
      if (dev.type === 'blind') {
        return { type: 'SET_BLIND_POSITION', deviceId: dev.id, payload: { value: pct } }
      }
      return null
    },
  },
  // "XXX 亮度调到 Y"
  {
    pattern: /(.+?)亮度(调到?|设为?)(\d+)/,
    extract: ([, target, , val], devices) => {
      const dev = findDevice(target, devices)
      if (!dev || dev.type !== 'light') return null
      return { type: 'SET_BRIGHTNESS', deviceId: dev.id, payload: { value: Math.max(1, Math.min(100, Number(val))) } }
    },
  },
  // "把窗帘开到/关到一半"
  {
    pattern: /把(.+?)(开|关)到一半/,
    extract: ([, target, dir], devices) => {
      const dev = findDevice(target, devices)
      if (!dev || dev.type !== 'blind') return null
      return { type: 'SET_BLIND_POSITION', deviceId: dev.id, payload: { value: dir === '开' ? 50 : 0 } }
    },
  },
]

function findDevice(query: string, devices: Device[]): Device | undefined {
  const q = query.trim()
  // 精确匹配
  let dev = devices.find((d) => d.name === q)
  if (dev) return dev
  // 模糊匹配
  dev = devices.find((d) => d.name.includes(q) || q.includes(d.name.replace('灯', '').replace('空调', '')))
  if (dev) return dev
  // 关键词匹配
  if (q.includes('灯')) return devices.find((d) => d.type === 'light')
  if (q.includes('空调') || q.includes('温度')) return devices.find((d) => d.type === 'thermostat')
  if (q.includes('窗帘') || q.includes('窗')) return devices.find((d) => d.type === 'blind')
  return undefined
}

export function parseCommand(input: string, devices: Device[]): ParsedCommand {
  const trimmed = input.trim()

  // 空指令
  if (!trimmed) return { success: false, text: '请输入语音指令' }

  // 匹配规则
  for (const rule of rules) {
    const match = trimmed.match(rule.pattern)
    if (match) {
      const action = rule.extract(match, devices)
      if (action) {
        return { success: true, text: `✅ 已识别：${trimmed}`, action }
      }
    }
  }

  return { success: false, text: `❌ 无法识别：「${trimmed}」` }
}
