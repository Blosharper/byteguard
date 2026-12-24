export { encode } from './encoder.ts'
export { generateLoader } from './decoder.ts'
export { xorEncode } from './algorithms/xor.ts'
export { aesEncode } from './algorithms/aes.ts'
export { byteguardInflate, INFLATE_SOURCE } from './runtime/inflate.ts'
// Also reachable as `byteguard/runtime`, which is the import app code should
// use: this entry pulls in node:crypto and node:zlib for the encoder.
export { loadWorker } from './runtime/worker.ts'
export type { LoadWorkerOptions, KeyMaterial } from './runtime/worker.ts'
export {
  MAGIC,
  VERSION,
  VERSION_FLAGS,
  FLAG_GZIP,
  ALG_XOR,
  ALG_AES_GCM,
  DEFAULT_KEY_PROVIDER,
  KEY_PROVIDER_MARKER
} from './types.ts'
export type {
  Algorithm,
  ByteGuardOptions,
  KeySource,
  KeyFallback,
  Compression,
  InflateMode
} from './types.ts'
export type { EncodeOptions } from './encoder.ts'
export type { LoaderOptions } from './decoder.ts'
