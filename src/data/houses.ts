import type { House } from '../types'

export const HOUSES: House[] = [
  {
    id: 'house-porch',
    name: 'The Porch of Temptation',
    theme: 'Front door energy',
    description: 'Where first impressions (and bad ideas) begin.',
    dropMin: 1,
    dropMax: 3,
    lootPool: [],
  },
  {
    id: 'house-shed',
    name: 'Shed of Secrets',
    theme: 'Tools & trouble',
    description: 'What happens in the shed stays… until the reveal.',
    dropMin: 1,
    dropMax: 4,
    lootPool: [
      'tr-flatulence',
      'tr-wet-wipe',
      'tr-gross-dare',
      't-glowstick',
      't-bat-kiss',
      'tr-cursed-playlist',
    ],
  },
  {
    id: 'house-hot-tub',
    name: 'Bubbling Cauldron',
    theme: 'Steamy',
    description: 'Keep it classy. Or don’t.',
    dropMin: 2,
    dropMax: 3,
    lootPool: [
      't-love-potion',
      't-bat-kiss',
      't-legendary-loot',
      'tr-haunted-debt',
      't-glowstick',
      'tr-cursed-playlist',
    ],
  },
  {
    id: 'house-garage',
    name: 'Garage of Mild Peril',
    theme: 'Domestic chaos',
    description: 'Home of unfinished projects and unfinished drinks.',
    dropMin: 1,
    dropMax: 3,
    lootPool: [],
  },
  {
    id: 'house-tree',
    name: 'The Judgment Tree',
    theme: 'Outdoor omen',
    description: 'The branches know your search history.',
    dropMin: 1,
    dropMax: 2,
    lootPool: [
      'tr-spooky-tax',
      'tr-haunted-debt',
      'tr-bottom-feeder',
      't-broomstick',
      't-wholesome-soup',
      't-pumpkin-spice',
    ],
  },
  {
    id: 'house-bathroom',
    name: 'Throne Room',
    theme: 'Potty humor HQ',
    description: 'Scan at your own risk. Wash your hands after.',
    dropMin: 1,
    dropMax: 3,
    lootPool: [
      'tr-toilet-paper',
      'tr-flatulence',
      'tr-wet-wipe',
      'tr-gross-dare',
      't-candy-corn',
      't-wholesome-soup',
    ],
  },
]

export function getHouse(id: string): House | undefined {
  return HOUSES.find((h) => h.id === id)
}
