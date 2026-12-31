/**
 * 协议自检：不连车也能验证密码学与帧构造是否正常
 * 在「关于」里点一下就能跑，结果直接展示。
 */

import { fromHex, toHex } from '../core/bytes'
import { encryptBlock, expandKey } from '../core/aes'
import { Encryption2 } from '../protocol/encryption2'
import { buildReadFrame, splitFrames } from '../protocol/frame'
import { MODULE_DIS } from '../protocol/constants'
import { detectModel } from '../data/sn-models'

export interface TestLine {
  label: string
  ok: boolean
  detail: string
}

export interface TestResult {
  ok: boolean
  lines: TestLine[]
  at: string
}

export async function runSelfTest(): Promise<TestResult> {
  const lines: TestLine[] = []

  // 1) AES-128 FIPS-197
  const ct = toHex(
    encryptBlock(
      expandKey(fromHex('000102030405060708090a0b0c0d0e0f')),
      fromHex('00112233445566778899aabbccddeeff'),
    ),
  )
  lines.push({
    label: 'AES-128',
    ok: ct === '69c4e0d86a7b0430d8cdb78070b4c55a',
    detail: ct,
  })

  // 2) Encryption2 初始 mask
  const enc = await Encryption2.create('N4BCD21A0B123456')
  const mask = toHex(enc.debugInitialMask)
  lines.push({
    label: 'Encryption2 初始',
    ok: mask === '3494a3b78ae30759a472e7b8887ad297',
    detail: mask,
  })

  // 3) 会话帧往返
  await enc.establish(new Uint8Array(16), new Uint8Array(16).fill(7))
  const plain = new Uint8Array([0x5a, 0xa5, 0x0e, 0x3e, 0x04, 0x5d, 0x00])
  const wire = enc.encryptFrame(3, plain)
  const back = enc.decryptFrame(wire)
  lines.push({
    label: 'Encryption2 会话',
    ok: back.macValid && toHex(back.plain) === toHex(plain),
    detail: `${wire.length} 字节 · MAC ${back.macValid ? '有效' : '无效'}`,
  })

  // 4) 帧构造 + 切帧（链路长度 = LEN + 13）（链路帧 = 明文 + 4 字节 MAC + 2 字节计数器）
  const read = buildReadFrame(MODULE_DIS, 0x00, 2)
  const wireFrames = new Uint8Array([...read, 0xaa, 0xbb, 0xcc, 0xdd, 0x00, 0x07])
  const frames = splitFrames(new Uint8Array([...wireFrames, ...wireFrames])).frames.length
  lines.push({
    label: '帧构造',
    ok: toHex(read) === '5aa5013e01010002' && frames === 2,
    detail: `${toHex(read)} · 粘包切分 ${frames} 帧`,
  })

  // 5) SN 车型识别
  const snDz110p = detectModel('N4DEL2531J1285')
  const snDz110pG = detectModel('N4DGL2531J1285')
  const snMk2 = detectModel('N4DIL2531J1285')
  lines.push({
    label: 'SN 识别',
    ok:
      snDz110p?.modelId === 'dz110p' &&
      snDz110p.displayName === 'Dz110P' &&
      snDz110pG?.modelId === 'dz110p' &&
      snDz110pG.displayName === 'Dz110P' &&
      snMk2?.modelId === 'dz110p' &&
      snMk2.displayName === 'Dz110P Mk2',
    detail:
      snDz110p && snDz110pG && snMk2
        ? `${snDz110p.prefix} / ${snDz110pG.prefix} → ${snDz110p.displayName} · ${snMk2.prefix} → ${snMk2.displayName}`
        : '未命中',
  })

  const at = new Date().toLocaleTimeString('zh-CN', { hour12: false })
  return { ok: lines.every((l) => l.ok), lines, at }
}
