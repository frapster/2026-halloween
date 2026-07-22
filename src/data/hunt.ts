import type { HuntChip } from '../types'

export const HUNT_CHIPS: HuntChip[] = [
  {
    id: 'chip-1',
    order: 1,
    title: 'The Whispering Gate',
    clue: 'Where guests first cross into the night — look low, near the welcome light.',
    hotCold: true,
    lat: 41.8781,
    lng: -87.6298,
  },
  {
    id: 'chip-2',
    order: 2,
    title: 'Lantern of False Hope',
    clue: 'Follow the orange glow that isn’t a pumpkin. Indoors — no GPS, just your eyes.',
    hotCold: false,
  },
  {
    id: 'chip-3',
    order: 3,
    title: 'The Reluctant Scarecrow',
    clue: 'Out back, standing watch. When the meter screams, you’re close.',
    hotCold: true,
    lat: 41.8783,
    lng: -87.6295,
  },
  {
    id: 'chip-4',
    order: 4,
    title: 'Mirror That Knows Too Much',
    clue: 'Inside, where reflections tell on you. Clue-only — trust the copy.',
    hotCold: false,
  },
  {
    id: 'chip-5',
    order: 5,
    title: 'Final Offering',
    clue: 'Return to the hub. The last chip hides in plain sight near the drinks.',
    hotCold: true,
    lat: 41.878,
    lng: -87.63,
  },
]

export function getChip(id: string): HuntChip | undefined {
  return HUNT_CHIPS.find((c) => c.id === id)
}
