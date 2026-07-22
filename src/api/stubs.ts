/**
 * Stubbed server / DB layer — fake async returns for the POC.
 * Swap these for real API calls later.
 */
import { CONFIG } from '../config'
import { CATALOG, getItem } from '../data/catalog'
import { HOUSES } from '../data/houses'
import { HUNT_CHIPS } from '../data/hunt'
import { store } from '../lib/idb'
import { rollHouseLoot } from '../lib/lootRoll'
import type {
  ActivityEvent,
  Guest,
  House,
  HuntChip,
  HuntProgress,
  ItemTag,
  LootItem,
  RevealResult,
} from '../types'
import { TAG_BADGE_LABEL } from '../types'

const delay = (ms: number = CONFIG.STUB_DELAY_MS) =>
  new Promise((r) => setTimeout(r, ms))

function fakeBag(playerId: string) {
  return HOUSES.flatMap((house) =>
    rollHouseLoot(playerId, house).map((item) => ({
      itemId: item.id,
      houseId: house.id,
      obtainedAt: new Date().toISOString(),
    })),
  )
}

async function ensureDemoCrowd(self: Guest | null): Promise<Guest[]> {
  let guests = await store.getAllGuests()
  if (self && !guests.some((g) => g.id === self.id)) {
    await store.saveGuest(self, false)
    guests = await store.getAllGuests()
  }
  if (guests.length >= 3) return guests

  const fillers: Guest[] = [
    {
      id: 'demo-morgan',
      handle: 'Morgan',
      selfieDataUrl: null,
      registeredAt: new Date(Date.now() - 3600000).toISOString(),
      scannedHouses: HOUSES.map((h) => h.id),
      bag: fakeBag('demo-morgan'),
    },
    {
      id: 'demo-riley',
      handle: 'Riley',
      selfieDataUrl: null,
      registeredAt: new Date(Date.now() - 3200000).toISOString(),
      scannedHouses: HOUSES.map((h) => h.id),
      bag: fakeBag('demo-riley'),
    },
    {
      id: 'demo-sam',
      handle: 'Sam',
      selfieDataUrl: null,
      registeredAt: new Date(Date.now() - 2800000).toISOString(),
      scannedHouses: HOUSES.slice(0, 4).map((h) => h.id),
      bag: fakeBag('demo-sam').slice(0, 6),
    },
  ]

  for (const f of fillers) {
    if (!guests.some((g) => g.id === f.id)) {
      await store.saveGuest(f, false)
    }
  }
  return store.getAllGuests()
}

export const api = {
  async getCatalog(): Promise<LootItem[]> {
    await delay()
    return CATALOG
  },

  async getHouses(): Promise<House[]> {
    await delay()
    return HOUSES
  },

  async getHouse(id: string): Promise<House | null> {
    await delay()
    return HOUSES.find((h) => h.id === id) ?? null
  },

  async registerGuest(handle: string, selfieDataUrl: string | null): Promise<Guest> {
    await delay(280)
    const guest: Guest = {
      id: crypto.randomUUID(),
      handle: handle.trim() || 'Anonymous Ghoul',
      selfieDataUrl,
      registeredAt: new Date().toISOString(),
      bag: [],
      scannedHouses: [],
    }
    await store.saveGuest(guest)
    await store.pushActivity({ kind: 'register', message: `${guest.handle} checked in` })
    return guest
  },

  async getCurrentGuest(): Promise<Guest | null> {
    await delay(60)
    return store.getCurrentGuest()
  },

  async scanHouse(houseId: string): Promise<{
    house: House
    items: LootItem[]
    alreadyScanned: boolean
    guest: Guest
  }> {
    await delay(220)
    const guest = await store.getCurrentGuest()
    if (!guest) throw new Error('Not registered')
    const house = HOUSES.find((h) => h.id === houseId)
    if (!house) throw new Error('Unknown house')

    if (guest.scannedHouses.includes(houseId)) {
      const items = guest.bag
        .filter((e) => e.houseId === houseId)
        .map((e) => getItem(e.itemId))
        .filter((i): i is LootItem => !!i)
      return { house, items, alreadyScanned: true, guest }
    }

    const items = rollHouseLoot(guest.id, house)
    const updated: Guest = {
      ...guest,
      scannedHouses: [...guest.scannedHouses, houseId],
      bag: [
        ...guest.bag,
        ...items.map((item) => ({
          itemId: item.id,
          houseId,
          obtainedAt: new Date().toISOString(),
        })),
      ],
    }
    await store.saveGuest(updated)
    await store.pushActivity({
      kind: 'scan',
      message: `${updated.handle} hit ${house.name} (+${items.length} drops)`,
    })
    return { house, items, alreadyScanned: false, guest: updated }
  },

  async getHuntChips(): Promise<HuntChip[]> {
    await delay()
    return HUNT_CHIPS
  },

  async getHuntProgress(): Promise<HuntProgress | null> {
    await delay(60)
    return store.getHunt()
  },

  async startHunt(guestId: string): Promise<HuntProgress> {
    await delay(160)
    const existing = await store.getHunt()
    if (existing) return existing
    const progress: HuntProgress = {
      guestId,
      foundChipIds: [],
      startedAt: new Date().toISOString(),
      completedAt: null,
    }
    await store.saveHunt(progress)
    return progress
  },

  async findChip(chipId: string): Promise<HuntProgress> {
    await delay(160)
    const guest = await store.getCurrentGuest()
    if (!guest) throw new Error('Not registered')
    let progress = await store.getHunt()
    if (!progress) {
      progress = {
        guestId: guest.id,
        foundChipIds: [],
        startedAt: new Date().toISOString(),
        completedAt: null,
      }
    }
    const chip = HUNT_CHIPS.find((c) => c.id === chipId)
    if (!chip) throw new Error('Unknown chip')

    const expected = HUNT_CHIPS.find((c) => c.order === progress!.foundChipIds.length + 1)
    if (!expected || expected.id !== chipId) {
      throw new Error('Wrong chip — follow the clue order')
    }

    if (!progress.foundChipIds.includes(chipId)) {
      const found = [...progress.foundChipIds, chipId]
      progress = {
        ...progress,
        foundChipIds: found,
        completedAt: found.length >= HUNT_CHIPS.length ? new Date().toISOString() : null,
      }
      await store.saveHunt(progress)
      await store.pushActivity({
        kind: 'hunt_find',
        message: `${guest.handle} found “${chip.title}”`,
      })
    }
    return progress
  },

  async syncBag(): Promise<{ ok: true; syncedAt: string }> {
    await delay(350)
    await store.pushActivity({ kind: 'sync', message: 'Bag synced (stub)' })
    return { ok: true, syncedAt: new Date().toISOString() }
  },

  async getActivity(): Promise<ActivityEvent[]> {
    await delay(60)
    return store.getActivity()
  },

  async getReveal(): Promise<RevealResult> {
    await delay(250)
    const self = await store.getCurrentGuest()
    const guests = await ensureDemoCrowd(self)
    const scored = guests.map((guest) => {
      const bagItems = guest.bag
        .map((e) => getItem(e.itemId))
        .filter((i): i is LootItem => !!i)
      const netValue = bagItems.reduce((s, i) => s + i.value, 0)
      return { guest, netValue, bagItems }
    })
    scored.sort((a, b) => b.netValue - a.netValue)

    const top3 = scored.slice(0, 3).map((s) => s.guest.id)
    const bottom3 = [...scored].reverse().slice(0, 3).map((s) => s.guest.id)

    const tags = Object.keys(TAG_BADGE_LABEL) as ItemTag[]
    const badges = tags.map((tag) => {
      let bestId: string | null = null
      let bestScore = -1
      for (const row of scored) {
        const score = row.bagItems
          .filter((i) => i.tags.includes(tag))
          .reduce((s, i) => s + CONFIG.RARITY_BADGE_WEIGHT[i.rarity], 0)
        if (score > bestScore) {
          bestScore = score
          bestId = row.guest.id
        }
      }
      return {
        tag,
        label: TAG_BADGE_LABEL[tag],
        winnerId: bestScore > 0 ? bestId : null,
        score: bestScore,
      }
    })

    return {
      guests: scored,
      top3,
      bottom3,
      badges,
      revealed: await store.isRevealed(),
    }
  },

  async triggerReveal(): Promise<RevealResult> {
    await delay(160)
    await store.setRevealed(true)
    await store.pushActivity({ kind: 'reveal', message: 'Grand reveal triggered' })
    return this.getReveal()
  },

  async resetDemo(): Promise<void> {
    await delay(80)
    await store.resetAll()
  },
}
