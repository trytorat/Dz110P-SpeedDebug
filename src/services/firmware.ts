/** 固件下载 + SHA-256 校验（仅从本站内置目录加载） */

import { ASSETS, type FirmwareAsset } from '../data/assets'
import { boardOf } from '../data/firmware-labels'
import { toHex } from '../core/bytes'
import { sha256 } from '../core/hash'

const cache = new Map<string, Uint8Array>()

export async function sha256Hex(bytes: Uint8Array): Promise<string> {
  return toHex(await sha256(bytes))
}

export async function fetchWithTimeout(url: string, timeoutMs = 90000): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(url, { mode: 'cors', cache: 'default', signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

export interface LoadHooks {
  log?: (message: string) => void
  onDetail?: (message: string) => void
}

/** 固件地址：所有固件均为本站内置，只走同源路径 */
export function firmwareUrls(asset: FirmwareAsset): string[] {
  return [asset.embedded]
}

/** 从本站加载并校验固件 */
export async function loadFirmware(asset: FirmwareAsset, hooks: LoadHooks = {}): Promise<Uint8Array> {
  const { log = () => {}, onDetail = () => {} } = hooks
  const hit = cache.get(asset.file)
  if (hit) return hit

  const errors: string[] = []
  for (const url of firmwareUrls(asset)) {
    try {
      log(`下载固件：${asset.file}`)
      onDetail(`正在下载 ${asset.label}…`)
      const response = await fetchWithTimeout(url)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const bytes = new Uint8Array(await response.arrayBuffer())
      if (bytes.length !== asset.size) throw new Error(`大小不匹配（${bytes.length} != ${asset.size}）`)
      const hash = await sha256Hex(bytes)
      if (hash.toLowerCase() !== asset.sha.toLowerCase()) {
        throw new Error(`SHA-256 不匹配（${hash.slice(0, 16)}…）`)
      }
      cache.set(asset.file, bytes)
      log(`固件校验通过：${asset.file} · ${(bytes.length / 1024).toFixed(0)} KB`)
      return bytes
    } catch (error) {
      errors.push(`本站: ${(error as Error).message}`)
      log(`加载失败：本站 · ${(error as Error).message}`)
    }
  }
  throw new Error(`固件下载或校验失败。\n${errors.join('\n')}`)
}

/** 本地文件（不做 sha 校验，但会记录大小） */
export async function readLocalFirmware(file: File): Promise<Uint8Array> {
  return new Uint8Array(await file.arrayBuffer())
}

/** 按板卡分组列出固件 */
export function assetsByBoard(board: 'DIS' | 'TFT'): Array<{ key: string; asset: FirmwareAsset }> {
  return Object.entries(ASSETS)
    .filter(([key]) => boardOf(key) === board)
    .map(([key, asset]) => ({ key, asset: asset as FirmwareAsset }))
}
