/** 固件目录（Dz110P / Dz110P Mk2 共用同一套原厂 / 解速内置固件，sha256 用于下载后校验） */

export interface FirmwareAsset {
  file: string
  sha: string
  size: number
  label: string
  /** 本站内置固件路径（public/firmware/ 下的静态文件） */
  embedded: string
}

/** 本站内置固件的存放目录（构建时 public/firmware/ 会原样复制到 dist/firmware/） */
const EMBEDDED_BASE = `${import.meta.env.BASE_URL}firmware/`

export const ASSETS = {
  DZ110P_MK2_STOCK: {
    file: "Dz110P_Mk2_1.6.3_Original.bin",
    sha: "8845ef40f016408ba3e140c18acafbba9207c373a7acbdf8e18c5b6473c773f5",
    size: 196616,
    label: "Dz110P / Dz110P Mk2 原厂 v1.6.3",
    embedded: `${EMBEDDED_BASE}Dz110P_Mk2_1.6.3_Original.bin`,
  },
  DZ110P_MK2_SPEED: {
    file: "Dz110P_Mk2_1.6.3_Speed.bin",
    sha: "85c8eae6489ac711ea7064a865c719cb6536b1be15875b91b47a4b840ad04920",
    size: 157616,
    label: "Dz110P / Dz110P Mk2 解速 v1.6.3",
    embedded: `${EMBEDDED_BASE}Dz110P_Mk2_1.6.3_Speed.bin`,
  },
} as const satisfies Record<string, FirmwareAsset>

export type AssetKey = keyof typeof ASSETS
