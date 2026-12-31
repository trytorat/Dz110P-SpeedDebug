/**
 * 通过 SN 前缀识别车型（仅保留 Dz110P Mk2：N4DI）
 *
 * 命中后自动切到 Dz110P Mk2 的固件方案，并显示车型名。
 */

import { modelById, type ModelInfo } from './models'

export interface SnMatch {
  /** 前缀（4 位） */
  prefix: string
  /** 对应车型 id（没有对应固件时为 null） */
  modelId: string | null
  /** 展示名（可比固件方案名更口语化） */
  displayName: string
  /** 备注 */
  note?: string
}

/** 前缀表：只支持 Dz110P Mk2 */
const PREFIX_TABLE: SnMatch[] = [
  { prefix: 'N4DI', modelId: 'dz110p-mk2', displayName: 'Dz110P Mk2' },
]

/** SN → 车型 */
export function detectModel(serial: string | null | undefined): SnMatch | null {
  if (!serial) return null
  const sn = serial.toUpperCase()
  return PREFIX_TABLE.find((row) => sn.startsWith(row.prefix)) ?? null
}

/** 展示用的车型名（识别不出来就回落到「未知车型」） */
export const modelLabel = (match: SnMatch | null): string =>
  match?.displayName ?? '未知车型'

/** SN 打码显示：N4DI******** */
export function maskSerial(serial: string | null | undefined): string {
  if (!serial) return '------'
  if (serial.length <= 8) return serial
  return `${serial.slice(0, 4)}****${serial.slice(-5)}`
}

/** 车型对应的固件方案信息（给 UI 显示） */
export function firmwareModelFor(match: SnMatch | null): ModelInfo | undefined {
  return match?.modelId ? modelById(match.modelId) : undefined
}
