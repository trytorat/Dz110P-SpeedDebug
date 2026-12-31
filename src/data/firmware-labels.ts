/**
 * 固件中文名映射（仅保留 Dz110P Mk2 的原厂 / 解速两份固件）
 */

export type FirmwareKind = '原厂' | '解速' | '解锁' | '救砖'

export interface FirmwareLabel {
  /** 中文名 */
  name: string
  /** 分类标签 */
  kind: FirmwareKind
  /** 一行补充说明 */
  note?: string
}

export const FIRMWARE_LABELS: Record<string, FirmwareLabel> = {
  DZ110P_MK2_STOCK: { name: 'Dz110P Mk2 · 原厂固件 v1.6.3', kind: '原厂', note: '本站内置固件，直接加载，不经过第三方镜像' },
  DZ110P_MK2_SPEED: { name: 'Dz110P Mk2 · 解速固件 v1.6.3', kind: '解速', note: '本站内置固件，写入前请确认车辆为 Dz110P Mk2（SN 前缀 N4DI）' },
}

export const labelOf = (key: string, fallback: string): FirmwareLabel =>
  FIRMWARE_LABELS[key] ?? { name: fallback, kind: '原厂' }

/** 该固件属于哪块板（TFT 独立，其余按仪表处理） */
export const boardOf = (key: string): 'DIS' | 'TFT' => (key.startsWith('TFT') ? 'TFT' : 'DIS')
