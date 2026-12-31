/**
 * 车型与固件的对应关系（Dz110P / Dz110P Mk2 共用同一套固件）
 */

export type Board = 'DIS' | 'TFT'

export interface ModelInfo {
  /** 稳定 id（路由/存储用） */
  id: string
  /** 展示名 */
  name: string
  /** 所属板卡 */
  board: Board
  /** 一句话说明 */
  desc: string
}

export const MODELS: ModelInfo[] = [
  { id: 'dz110p', name: 'Dz110P / Dz110P Mk2', board: 'DIS', desc: 'N4DE / N4DG / N4DI · 原厂 / 解速 v1.6.3' },
]

/** 固件 key → 车型 id */
const KEY_TO_MODEL: Record<string, string> = {
  DZ110P_MK2_STOCK: 'dz110p',
  DZ110P_MK2_SPEED: 'dz110p',
}

export const modelIdOf = (key: string): string => KEY_TO_MODEL[key] ?? 'dz110p'

export const modelById = (id: string): ModelInfo | undefined => MODELS.find((m) => m.id === id)

/** 该车型对应的板卡（写帧时用） */
export const boardOfModel = (id: string): Board => modelById(id)?.board ?? 'DIS'
