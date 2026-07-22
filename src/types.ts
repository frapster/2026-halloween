export type ItemType = 'treat' | 'trick'
export type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary'
export type ItemTag = 'naughty' | 'gross' | 'wholesome' | 'cursed' | 'spooky'

export interface LootItem {
  id: string
  name: string
  type: ItemType
  tags: ItemTag[]
  rarity: Rarity
  value: number
  caption: string
  image: string
}

export interface House {
  id: string
  name: string
  theme: string
  description: string
  dropMin: number
  dropMax: number
  lootPool: string[]
}

export interface BagEntry {
  itemId: string
  houseId: string
  obtainedAt: string
}

export interface Guest {
  id: string
  handle: string
  selfieDataUrl: string | null
  registeredAt: string
  bag: BagEntry[]
  scannedHouses: string[]
}

export interface HuntChip {
  id: string
  order: number
  title: string
  clue: string
  hotCold: boolean
  lat?: number
  lng?: number
}

export interface HuntProgress {
  guestId: string
  foundChipIds: string[]
  startedAt: string
  completedAt: string | null
}

export interface ActivityEvent {
  id: string
  kind: 'register' | 'scan' | 'hunt_find' | 'reveal' | 'sync'
  message: string
  at: string
}

export interface GeoPoint {
  lat: number
  lng: number
  accuracy?: number
  at: number
}

export interface RevealResult {
  guests: Array<{ guest: Guest; netValue: number; bagItems: LootItem[] }>
  top3: string[]
  bottom3: string[]
  badges: Array<{
    tag: ItemTag
    label: string
    winnerId: string | null
    score: number
  }>
  revealed: boolean
}

export const TAG_BADGE_LABEL: Record<ItemTag, string> = {
  naughty: 'Most Naughty',
  gross: 'Filthiest',
  wholesome: 'Wholesome Hero',
  cursed: 'Most Cursed',
  spooky: 'Spookiest',
}
