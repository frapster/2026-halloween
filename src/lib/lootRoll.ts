import { CONFIG } from '../config'
import { CATALOG } from '../data/catalog'
import type { House, LootItem, Rarity } from '../types'
import { hashString, mulberry32 } from './hash'

/**
 * Deterministic drop: seed = hash(playerId + houseId).
 * Same guest + house always yields the same loot (anti re-roll).
 */
export function rollHouseLoot(playerId: string, house: House): LootItem[] {
  const seed = hashString(`${playerId}::${house.id}`)
  const rand = mulberry32(seed)

  const pool =
    house.lootPool.length > 0
      ? CATALOG.filter((i) => house.lootPool.includes(i.id))
      : [...CATALOG]

  const count =
    house.dropMin + Math.floor(rand() * (house.dropMax - house.dropMin + 1))

  const picks: LootItem[] = []
  for (let i = 0; i < count; i++) {
    const item = weightedPick(pool, rand)
    if (item) picks.push(item)
  }
  return picks
}

function weightedPick(pool: LootItem[], rand: () => number): LootItem | null {
  if (pool.length === 0) return null
  const weights = CONFIG.RARITY_DROP_WEIGHT
  const total = pool.reduce((sum, item) => sum + weights[item.rarity as Rarity], 0)
  let roll = rand() * total
  for (const item of pool) {
    roll -= weights[item.rarity]
    if (roll <= 0) return item
  }
  return pool[pool.length - 1] ?? null
}
