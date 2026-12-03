import { execFileSync } from 'node:child_process'

// Env variables per chain, tried in order; RPC_URL_FOR_CHAIN_<id> overrides.
const RPC_ENV = {
  1: ['ETHEREUM_RPC_URL'],
  10: ['OPTIMISM_RPC_URL'],
  56: ['BSC_RPC_URL'],
  100: ['GNOSIS_RPC_URL'],
  130: ['UNICHAIN_RPC_URL'],
  137: ['POLYGONPOS_RPC_URL', 'POLYGON_RPC_URL'],
  146: ['SONIC_RPC_URL'],
  204: ['OPBNB_RPC_URL'],
  250: ['FANTOM_RPC_URL'],
  324: ['ZKSYNC2_RPC_URL', 'ZKSYNC_RPC_URL'],
  999: ['HYPEREVM_RPC_URL'],
  5000: ['MANTLE_RPC_URL'],
  8453: ['BASE_RPC_URL'],
  42161: ['ARBITRUM_RPC_URL'],
  43114: ['AVALANCHE_RPC_URL'],
  59144: ['LINEA_RPC_URL'],
  60808: ['BOB_RPC_URL', 'BOBANETWORK_RPC_URL'],
  81457: ['BLAST_RPC_URL'],
  80094: ['BERACHAIN_RPC_URL'],
  167000: ['TAIKO_RPC_URL'],
  534352: ['SCROLL_RPC_URL'],
}

// Public fallbacks: enough for transactions and blocks, rarely for traces.
const PUBLIC_RPC = {
  30: 'https://public-node.rsk.co',
  122: 'https://explorer-node.fuse.io',
  250: 'https://rpcapi.fantom.network',
  288: 'https://mainnet.boba.network',
  295: 'https://mainnet.hashio.io/api',
  314: 'https://filfox.info/rpc/v1',
  1868: 'https://rpc.soneium.org',
  204: 'https://opbnb-mainnet-rpc.bnbchain.org',
  252: 'https://fraxtal.drpc.org',
  369: 'https://rpc.pulsechain.com',
  999: 'https://rpc.hyperliquid.xyz/evm',
  1030: 'https://evm.confluxrpc.com',
  1101: 'https://zkevm-rpc.com',
  1116: 'https://core.drpc.org',
  747: 'https://mainnet.evm.nodes.onflow.org',
  787: 'https://eth-rpc-acala.aca-api.network',
  4114: 'https://rpc.mainnet.citrea.xyz',
  4153: 'https://rpc.risechain.com',
  4663: 'https://rpc.mainnet.chain.robinhood.com',
  33139: 'https://rpc.apechain.com/http',
  80094: 'https://rpc.berachain.com',
}

export const EMPTY_CODE_HASH = '0xc5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470'

export function rpcUrl(chainId) {
  for (const name of [`RPC_URL_FOR_CHAIN_${chainId}`, ...(RPC_ENV[chainId] ?? [])])
    if (process.env[name]) return process.env[name]
  return PUBLIC_RPC[chainId]
}

export async function rpc(chainId, method, params) {
  const url = rpcUrl(chainId)
  if (!url) throw new Error(`no RPC for eip155:${chainId}; set RPC_URL_FOR_CHAIN_${chainId}`)
  let body
  for (let attempt = 0; !body; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        signal: AbortSignal.timeout(120_000),
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
      })
      if (response.status === 429 || response.status >= 500) throw new Error(`HTTP ${response.status}`)
      body = await response.json()
    } catch (error) {
      if (attempt === 7) throw error
      await new Promise((resolve) => setTimeout(resolve, 300 * 2 ** Math.min(attempt, 5)))
    }
  }
  if (body.error) throw new Error(`${method}: ${body.error.message ?? JSON.stringify(body.error)}`)
  return body.result
}

export const hexInt = (value) => (value === null || value === undefined ? null : Number.parseInt(value, 16))
export const blockTag = (number) => `0x${number.toString(16)}`

export async function keccak256(chainId, data) {
  try {
    return (await rpc(chainId, 'web3_sha3', [data])).toLowerCase()
  } catch {
    return execFileSync('cast', ['keccak', data], { encoding: 'utf8' }).trim().toLowerCase()
  }
}

const prefixed = (value) => (typeof value === 'string' && /^[0-9a-f]+$/i.test(value) ? `0x${value}` : value)
// Some nodes (Fuse) omit the 0x of addresses and calldata in callTracer frames.
const normalized = (frame) => {
  for (const key of ['from', 'to', 'input', 'output']) if (key in frame) frame[key] = prefixed(frame[key])
  frame.calls?.forEach(normalized)
  return frame
}

// callTracer tree; parity trace_transaction output is rebuilt into the same shape.
export async function callTrace(chainId, hash) {
  try {
    return normalized(await rpc(chainId, 'debug_traceTransaction', [hash, { tracer: 'callTracer' }]))
  } catch (debugError) {
    const flat = await rpc(chainId, 'trace_transaction', [hash]).catch(() => null)
    if (!Array.isArray(flat) || flat.length === 0) throw debugError
    const frames = new Map()
    for (const { action: a = {}, result, type, traceAddress, error } of flat) {
      const frame =
        type === 'suicide'
          ? { type: 'SELFDESTRUCT', from: a.address, to: a.refundAddress, value: a.balance }
          : type === 'create'
            ? { type: String(a.creationMethod ?? 'create').toUpperCase(), from: a.from, to: result?.address, value: a.value }
            : { type: String(a.callType ?? type).toUpperCase(), from: a.from, to: a.to, value: a.value, input: a.input }
      frames.set(traceAddress.join(','), { ...frame, ...(error ? { error } : {}), calls: [] })
    }
    for (const { traceAddress } of flat)
      if (traceAddress.length > 0)
        frames.get(traceAddress.slice(0, -1).join(','))?.calls.push(frames.get(traceAddress.join(',')))
    return frames.get('')
  }
}

export function traceFrames(frame, ancestors = [], output = []) {
  if (!frame) return output
  output.push({ frame, ancestors })
  for (const child of frame.calls ?? []) traceFrames(child, [...ancestors, frame], output)
  return output
}

// Some nodes (seen on BSC) return a log with the transactionHash of a neighbouring transaction; the
// block's own transaction at the log's index is authoritative. Takes a log or { block, index, hash }.
const blockHashes = new Map()
export async function logTx(chainId, log) {
  const block = log.blockNumber ?? blockTag(log.block)
  const index = log.transactionIndex === undefined ? log.index : hexInt(log.transactionIndex)
  const reported = (log.transactionHash ?? log.hash).toLowerCase()
  const key = `${chainId}:${hexInt(block)}`
  if (!blockHashes.has(key))
    blockHashes.set(key, rpc(chainId, 'eth_getBlockByNumber', [block, false]).then((found) => found?.transactions ?? [], () => []))
  const actual = (await blockHashes.get(key))[index]?.toLowerCase()
  if (!actual || actual === reported) return reported
  console.error(`warning: eip155:${chainId} block ${hexInt(block)} index ${index}: node reported ${reported}, block lists ${actual}`)
  return actual
}

export const TRANSFER_TOPIC = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef'
export const lower = (value) => value?.toLowerCase()
export const word = (value) => `0x${value.replace(/^0x/, '').padStart(64, '0')}`
export const topicAddress = (topic) => `0x${topic.slice(-40)}`
export const before = (a, b) => a.block < b.block || (a.block === b.block && a.index < b.index)
export const frameType = (frame) => String(frame.type).toUpperCase()
export const delegated = (frame) => /^(DELEGATECALL|CALLCODE)$/.test(frameType(frame))
export const succeeded = ({ frame, ancestors }) => !frame.error && !ancestors.some((ancestor) => ancestor.error)

/** The entry of a prestateTracer state keyed by address, whatever its case. */
export function account(state, address) {
  const key = Object.keys(state ?? {}).find((candidate) => prefixed(candidate).toLowerCase() === address)
  return key === undefined ? undefined : state[key]
}

/** fn(item, index) over items with `size` concurrent workers; results in order. */
export async function pool(items, size, fn) {
  const out = []
  let next = 0
  const worker = async () => {
    while (next < items.length) {
      const index = next++
      out[index] = await fn(items[index], index)
    }
  }
  await Promise.all(Array.from({ length: size }, worker))
  return out
}

/** A token amount as a decimal string; `precision` keeps a readable number of fraction digits. */
export const decimal = (value, decimals, precision = Infinity) => {
  const digits = (value < 0n ? -value : value).toString().padStart(decimals + 1, '0')
  const whole = digits.slice(0, digits.length - decimals)
  let fraction = digits.slice(digits.length - decimals)
  if (precision !== Infinity) fraction = fraction.slice(0, whole === '0' ? fraction.search(/[1-9]/) + 4 : precision)
  fraction = fraction.replace(/0+$/, '')
  return `${value < 0n ? '-' : ''}${whole}${fraction ? `.${fraction}` : ''}`
}

// ERC-20 symbol and decimals at the block, else at the latest block (the contract may not have existed yet).
const metadata = new Map()
export async function token(chainId, address, block = 'latest') {
  const key = `${chainId}:${address}`
  if (metadata.has(key)) return metadata.get(key)
  const call = async (data) => {
    const at = block === 'latest' ? '0x' : await rpc(chainId, 'eth_call', [{ to: address, data }, blockTag(block)]).catch(() => '0x')
    return at !== '0x' ? at : rpc(chainId, 'eth_call', [{ to: address, data }, 'latest']).catch(() => '0x')
  }
  // A fallback function answers any selector (TheDAO returns true, read as 1 decimal); what it returns
  // for an unknown selector is not metadata.
  const [decimalsHex, symbolHex, fallbackHex] = await Promise.all([call('0x313ce567'), call('0x95d89b41'), call('0xdeadbeef')])
  const real = (hex) => (fallbackHex.length > 2 && hex === fallbackHex ? '0x' : hex)
  const symbolData = real(symbolHex)
  let symbol
  if (symbolData.length >= 194) symbol = Buffer.from(symbolData.slice(130, 130 + 2 * hexInt(symbolData.slice(66, 130))), 'hex').toString('utf8')
  else if (symbolData.length === 66) symbol = Buffer.from(symbolData.slice(2), 'hex').toString('utf8')
  symbol = symbol?.replace(/[^\x20-\x7e]/g, '').trim() || `${address.slice(0, 8)}…`
  const decimalsData = real(decimalsHex)
  const read = decimalsData.length >= 66 ? hexInt(decimalsData.slice(0, 66)) : undefined
  const decimals = read <= 77 ? read : undefined
  return metadata.set(key, { decimals, symbol }).get(key)
}
