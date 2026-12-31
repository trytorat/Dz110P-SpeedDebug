/**
 * 九号支持机型的序列号前缀（Dz110P：N4DE、N4DG；Dz110P Mk2：N4DI）
 *
 * 用途：Web Bluetooth 的 requestDevice 只支持 namePrefix / name / 服务 UUID 过滤，
 * 用这些前缀把系统选择器里的设备收窄到 Dz110P / Dz110P Mk2。
 */

export interface SnPrefixInfo {
  prefix: string
  model: string
}

export const SN_PREFIXES: SnPrefixInfo[] = [
  { prefix: 'N4DE', model: 'Dz110P' },
  { prefix: 'N4DG', model: 'Dz110P' },
  { prefix: 'N4DI', model: 'Dz110P Mk2' },
]

/** 供 UI 展示的一行说明 */
export const SN_PREFIX_LABEL = SN_PREFIXES.map((p) => p.prefix).join(' / ')

/** 名字是否像支持的车辆序列号（前缀命中即认为像） */
export function looksLikeNinebot(name: string | null | undefined): boolean {
  if (!name) return false
  const upper = name.trim().toUpperCase()
  return SN_PREFIXES.some((p) => upper.startsWith(p.prefix))
}

/** Web Bluetooth 的 filters 参数 */
export function snFilters(): Array<{ namePrefix: string }> {
  return SN_PREFIXES.map((p) => ({ namePrefix: p.prefix }))
}
