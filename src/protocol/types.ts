/** 协议层与 UI 层共享的数据类型 */

import type { Bytes } from '../core/bytes'

export interface VehicleIdentity {
  /** 车辆是否已保存过 BLE 密码（true 表示可直接 login） */
  savedKey: boolean
  /** 16 字节认证参数，参与会话密钥派生 */
  authParam: Bytes
  /** 14 字节 SN 原始数据 */
  serialBytes: Bytes
  /** SN 字符串（大写） */
  serial: string
}

export interface ClientEvents {
  onLog?: (message: string) => void
  onStatus?: (message: string) => void
  onIdentity?: (identity: VehicleIdentity) => void
  onAuthenticated?: () => void
  onDisconnected?: (reason: string) => void
}

export interface OtaListener {
  onStage?: (stage: string) => void
  onProgress?: (percent: number, done: number, total: number) => void
}

/** 帧谓词：拿到解密后的明文帧，判断是不是自己要等的那条回复 */
export type FramePredicate = (plain: Bytes) => boolean
