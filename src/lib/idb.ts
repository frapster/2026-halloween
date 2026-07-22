import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { ActivityEvent, Guest, HuntProgress } from '../types'

interface HalloDb extends DBSchema {
  meta: {
    key: string
    value: unknown
  }
  guests: {
    key: string
    value: Guest
  }
  activity: {
    key: string
    value: ActivityEvent
  }
}

const DB_NAME = 'hallo26'
const DB_VERSION = 1

let dbPromise: Promise<IDBPDatabase<HalloDb>> | null = null

function db(): Promise<IDBPDatabase<HalloDb>> {
  if (!dbPromise) {
    dbPromise = openDB<HalloDb>(DB_NAME, DB_VERSION, {
      upgrade(database) {
        database.createObjectStore('meta')
        database.createObjectStore('guests', { keyPath: 'id' })
        database.createObjectStore('activity', { keyPath: 'id' })
      },
    })
  }
  return dbPromise
}

export const store = {
  async getCurrentGuest(): Promise<Guest | null> {
    const database = await db()
    const id = (await database.get('meta', 'currentGuestId')) as string | undefined
    if (!id) return null
    return (await database.get('guests', id)) ?? null
  },

  async saveGuest(guest: Guest, setCurrent = true): Promise<void> {
    const database = await db()
    await database.put('guests', guest)
    if (setCurrent) await database.put('meta', guest.id, 'currentGuestId')
  },

  async getAllGuests(): Promise<Guest[]> {
    return (await db()).getAll('guests')
  },

  async clearCurrentGuest(): Promise<void> {
    await (await db()).delete('meta', 'currentGuestId')
  },

  async getHunt(): Promise<HuntProgress | null> {
    return ((await (await db()).get('meta', 'hunt')) as HuntProgress | undefined) ?? null
  },

  async saveHunt(progress: HuntProgress): Promise<void> {
    await (await db()).put('meta', progress, 'hunt')
  },

  async isRevealed(): Promise<boolean> {
    return ((await (await db()).get('meta', 'revealed')) as boolean | undefined) ?? false
  },

  async setRevealed(value: boolean): Promise<void> {
    await (await db()).put('meta', value, 'revealed')
  },

  async pushActivity(
    event: Omit<ActivityEvent, 'id' | 'at'> & { at?: string },
  ): Promise<void> {
    const database = await db()
    const row: ActivityEvent = {
      id: crypto.randomUUID(),
      at: event.at ?? new Date().toISOString(),
      kind: event.kind,
      message: event.message,
    }
    await database.put('activity', row)
    const all = await database.getAll('activity')
    all.sort((a, b) => b.at.localeCompare(a.at))
    for (const old of all.slice(40)) {
      await database.delete('activity', old.id)
    }
  },

  async getActivity(): Promise<ActivityEvent[]> {
    const all = await (await db()).getAll('activity')
    return all.sort((a, b) => b.at.localeCompare(a.at))
  },

  async resetAll(): Promise<void> {
    const database = await db()
    await database.clear('meta')
    await database.clear('guests')
    await database.clear('activity')
  },
}
