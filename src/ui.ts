import { api } from './api/stubs'
import type { Guest, LootItem } from './types'

export async function shell(
  content: string,
  opts?: { guest?: Guest | null },
): Promise<string> {
  const guest = opts?.guest !== undefined ? opts.guest : await api.getCurrentGuest()
  const nav = [
    ['/', 'Home'],
    ['/trick', 'Treat'],
    ['/hunt', 'Hunt'],
    ['/bag', 'Bag'],
    ['/reveal', 'Reveal'],
    ['/admin', 'Admin'],
  ]

  const guestBar = guest
    ? `<div class="border-t border-white/5 bg-bark/60 px-4 py-1.5 text-center text-xs text-mist">
        Playing as <span class="text-bone">${escapeHtml(guest.handle)}</span>
        · ${guest.scannedHouses.length} houses · ${guest.bag.length} items
      </div>`
    : ''

  return `
  <div class="min-h-dvh">
    <header class="sticky top-0 z-40 border-b border-white/5 bg-night/80 backdrop-blur-md">
      <div class="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3">
        <a href="/" class="font-display text-xl font-extrabold tracking-tight text-bone">
          HALLO<span class="text-ember">26</span>
        </a>
        <nav class="flex flex-wrap items-center gap-3 text-sm font-medium">
          ${nav
            .map(
              ([href, label]) =>
                `<a href="${href}" class="text-mist hover:text-bone">${label}</a>`,
            )
            .join('')}
        </nav>
      </div>
      ${guestBar}
    </header>
    <main class="mx-auto max-w-3xl px-4 py-8 pb-16">${content}</main>
  </div>`
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function itemCard(item: LootItem, index = 0): string {
  const isTreat = item.type === 'treat'
  const rarityColor: Record<string, string> = {
    common: 'text-mist border-white/10',
    uncommon: 'text-treat border-treat/30',
    rare: 'text-flame border-flame/40',
    legendary: 'text-ember border-ember/50',
  }
  return `
  <article class="animate-rise overflow-hidden rounded-2xl border border-white/10 bg-bark/80"
    style="animation-delay:${index * 70}ms">
    <div class="relative aspect-[5/4] overflow-hidden">
      <img src="${item.image}" alt="" class="h-full w-full object-cover" />
      <div class="absolute inset-x-0 bottom-0 flex justify-between gap-2 bg-gradient-to-t from-night/90 to-transparent p-3">
        <span class="rounded-md px-2 py-0.5 text-xs font-semibold uppercase ${
          isTreat ? 'bg-treat/90 text-night' : 'bg-trick/90 text-bone'
        }">${item.type}</span>
        <span class="rounded-md border bg-night/70 px-2 py-0.5 text-xs font-semibold capitalize ${
          rarityColor[item.rarity]
        }">${item.rarity}</span>
      </div>
    </div>
    <div class="space-y-2 p-4">
      <div class="flex items-start justify-between gap-3">
        <h3 class="font-display text-lg font-bold leading-tight">${escapeHtml(item.name)}</h3>
        <span class="shrink-0 font-display text-lg font-bold ${
          item.value >= 0 ? 'text-treat' : 'text-trick'
        }">${item.value > 0 ? `+${item.value}` : item.value}</span>
      </div>
      <p class="text-sm leading-relaxed text-mist">${escapeHtml(item.caption)}</p>
      <div class="flex flex-wrap gap-1.5 pt-1">
        ${item.tags
          .map(
            (t) =>
              `<span class="rounded border border-white/10 px-2 py-0.5 text-[11px] uppercase tracking-wider text-mist">${t}</span>`,
          )
          .join('')}
      </div>
    </div>
  </article>`
}

export function btnPrimary(label: string, attrs = ''): string {
  return `<button type="button" ${attrs} class="rounded-xl bg-ember px-5 py-3 font-semibold text-night hover:bg-flame disabled:opacity-60">${label}</button>`
}

export function btnGhost(label: string, href: string): string {
  return `<a href="${href}" class="inline-block rounded-xl border border-white/15 px-5 py-3 font-semibold text-bone hover:bg-white/5">${label}</a>`
}
