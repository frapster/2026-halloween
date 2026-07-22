import { api } from '../api/stubs'
import { CONFIG } from '../config'
import { GpsAverager, GpsTracker } from '../lib/gpsAverage'
import { navigate, type PageCleanup, type PageHandler } from '../router'
import { escapeHtml, shell } from '../ui'

export const revealPage: PageHandler = async (root) => {
  let result = await api.getReveal()

  async function paint() {
    root.innerHTML = await shell(`
      <div class="space-y-10">
        <div class="space-y-2">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Endgame</p>
          <h1 class="font-display text-3xl font-bold sm:text-4xl">Grand reveal</h1>
          <p class="max-w-xl text-sm text-mist">
            Top 3 and bottom 3 both win. Badges use rarity-weighted tag scores
            (weights in <code class="text-flame">CONFIG.RARITY_BADGE_WEIGHT</code>).
          </p>
        </div>
        ${
          !result.revealed
            ? `<div class="space-y-4 rounded-2xl border border-dashed border-ember/40 bg-bark/50 p-6 text-center">
                <p class="font-display text-xl font-bold">Scores hidden until reveal</p>
                <p class="text-sm text-mist">Admin can force the reveal for the POC.</p>
                <button type="button" id="btn-reveal" class="rounded-xl bg-ember px-6 py-3 font-semibold text-night hover:bg-flame">
                  Trigger reveal (admin)
                </button>
              </div>`
            : `
            <section class="space-y-4">
              <h2 class="font-display text-xl font-bold">Net value board</h2>
              <ul class="space-y-2">
                ${result.guests
                  .map((row, i) => {
                    const isTop = result.top3.includes(row.guest.id)
                    const isBottom = result.bottom3.includes(row.guest.id)
                    return `
                    <li class="animate-rise flex items-center gap-3 rounded-xl border border-white/10 bg-bark/70 px-4 py-3"
                      style="animation-delay:${i * 35}ms">
                      <span class="w-8 font-display text-lg font-bold text-mist">${i + 1}</span>
                      <div class="h-10 w-10 overflow-hidden rounded-full bg-night">
                        ${
                          row.guest.selfieDataUrl
                            ? `<img src="${row.guest.selfieDataUrl}" alt="" class="h-full w-full object-cover" />`
                            : `<div class="flex h-full items-center justify-center text-xs text-mist">?</div>`
                        }
                      </div>
                      <div class="min-w-0 flex-1">
                        <p class="truncate font-semibold">${escapeHtml(row.guest.handle)}</p>
                        <p class="text-xs text-mist">
                          ${isTop ? '<span class="text-treat">Top prize · </span>' : ''}
                          ${isBottom ? '<span class="text-flame">Biggest loser prize · </span>' : ''}
                          ${row.bagItems.length} items
                        </p>
                      </div>
                      <span class="font-display text-lg font-bold ${
                        row.netValue >= 0 ? 'text-treat' : 'text-trick'
                      }">${row.netValue > 0 ? `+${row.netValue}` : row.netValue}</span>
                    </li>`
                  })
                  .join('')}
              </ul>
            </section>
            <section class="space-y-4">
              <h2 class="font-display text-xl font-bold">Badges</h2>
              <div class="grid gap-3 sm:grid-cols-2">
                ${result.badges
                  .map((b) => {
                    const winner = result.guests.find((g) => g.guest.id === b.winnerId)
                    return `
                    <div class="rounded-xl border border-white/10 bg-bark/60 px-4 py-3">
                      <p class="text-xs uppercase tracking-wider text-ember">${escapeHtml(b.label)}</p>
                      <p class="font-display text-lg font-bold">${escapeHtml(winner?.guest.handle ?? '—')}</p>
                      <p class="text-xs text-mist">Score ${b.score}</p>
                    </div>`
                  })
                  .join('')}
              </div>
            </section>`
        }
        <a href="/admin" class="inline-block text-sm text-flame">Admin dashboard →</a>
      </div>
    `)

    root.querySelector('#btn-reveal')?.addEventListener('click', async () => {
      result = await api.triggerReveal()
      await paint()
    })
  }

  await paint()
}

export const huntPage: PageHandler = async (root) => {
  const guest = await api.getCurrentGuest()
  if (!guest) {
    root.innerHTML = await shell(`
      <div class="space-y-4 text-center">
        <h1 class="font-display text-2xl font-bold">Hunt locked</h1>
        <p class="text-sm text-mist">Prime at check-in first.</p>
        <a href="/register" class="text-flame">Register →</a>
      </div>
    `)
    return
  }
  const currentGuest = guest

  const chips = await api.getHuntChips()
  let progress = await api.getHuntProgress()
  let tracker: GpsTracker | null = null
  let error = ''

  const cleanup: PageCleanup = () => {
    tracker?.stop()
    tracker = null
  }

  async function paint() {
    const next = chips.find((c) => c.order === (progress?.foundChipIds.length ?? 0) + 1) ?? null
    const done = progress?.completedAt != null

    root.innerHTML = await shell(
      `
      <div class="space-y-8">
        <div class="space-y-2">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Game 2</p>
          <h1 class="font-display text-3xl font-bold">Themed scavenger hunt</h1>
          <p class="max-w-xl text-sm text-mist">
            Outdoor chips use GPS hot/cold with a running average of the last
            <strong class="text-bone">${CONFIG.GPS_WINDOW_SIZE}</strong> readings
            (<code class="text-flame">GpsAverager</code>). Indoor chips are clue-only.
          </p>
        </div>

        ${
          !progress
            ? `<button type="button" id="btn-start" class="rounded-xl bg-ember px-5 py-3 font-semibold text-night hover:bg-flame">Start hunt</button>`
            : `<p class="text-sm text-mist">Progress: ${progress.foundChipIds.length} / ${chips.length}${
                done ? ' <span class="text-treat">· Complete!</span>' : ''
              }</p>`
        }

        ${
          done
            ? `<div class="rounded-2xl border border-treat/30 bg-treat/10 p-6 text-center">
                <p class="font-display text-2xl font-bold">You finished the hunt</p>
                <p class="mt-2 text-sm text-mist">Progress stored in IndexedDB · sync stub in Admin.</p>
              </div>`
            : next && progress
              ? `<div class="space-y-5 rounded-2xl border border-white/10 bg-bark/70 p-5">
                  <div>
                    <p class="text-xs uppercase tracking-wider text-ember">
                      Clue ${next.order}${next.hotCold ? ' · Outdoor' : ' · Indoor'}
                    </p>
                    <h2 class="mt-1 font-display text-2xl font-bold">${escapeHtml(next.title)}</h2>
                    <p class="mt-3 text-base leading-relaxed text-mist">${escapeHtml(next.clue)}</p>
                  </div>
                  <div id="hotcold"></div>
                  <button type="button" id="btn-tap" class="w-full rounded-xl bg-ember py-3 font-semibold text-night hover:bg-flame">
                    Simulate NFC tap
                  </button>
                  ${error ? `<p class="text-sm text-trick">${escapeHtml(error)}</p>` : ''}
                </div>`
              : ''
        }

        <section class="space-y-3">
          <h2 class="font-display text-lg font-bold">Chip map (demo)</h2>
          <ul class="space-y-2">
            ${chips
              .map((chip) => {
                const found = progress?.foundChipIds.includes(chip.id)
                return `
                <li class="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm">
                  <span class="${found ? 'text-treat' : 'text-mist'}">${chip.order}. ${escapeHtml(chip.title)}</span>
                  <span class="text-xs text-mist/70">${chip.hotCold ? 'GPS' : 'Clue'} · ${found ? 'Found' : 'Hidden'}</span>
                </li>`
              })
              .join('')}
          </ul>
        </section>
      </div>
    `,
      { guest: currentGuest },
    )

    root.querySelector('#btn-start')?.addEventListener('click', async () => {
      progress = await api.startHunt(currentGuest.id)
      await paint()
    })

    root.querySelector('#btn-tap')?.addEventListener('click', async () => {
      if (!next) return
      try {
        error = ''
        progress = await api.findChip(next.id)
        await paint()
      } catch (e) {
        error = e instanceof Error ? e.message : 'Find failed'
        await paint()
      }
    })

    const hotEl = root.querySelector('#hotcold')
    if (hotEl && next) {
      if (!next.hotCold) {
        hotEl.innerHTML = `
          <p class="rounded-xl border border-white/10 bg-bark/60 px-4 py-3 text-sm text-mist">
            Indoor chip — no proximity meter. Follow the clue, then simulate the NFC tap.
          </p>`
      } else {
        tracker?.stop()
        tracker = new GpsTracker(CONFIG.GPS_WINDOW_SIZE)
        const target = { lat: next.lat!, lng: next.lng! }

        hotEl.innerHTML = `
          <div class="space-y-3 rounded-2xl border border-white/10 bg-bark/60 p-4">
            <div class="flex items-center justify-between gap-2">
              <p class="text-sm font-medium">Hot / cold · window ${CONFIG.GPS_WINDOW_SIZE}</p>
              <span id="gps-mode" class="text-xs text-mist">Starting GPS…</span>
            </div>
            <div class="h-3 overflow-hidden rounded-full bg-night">
              <div id="prox-bar" class="h-full w-[8%] rounded-full bg-flame/80 transition-[width] duration-200"></div>
            </div>
            <p id="prox-label" class="text-sm font-semibold text-mist">Acquiring…</p>
            <p id="gps-debug" class="font-mono text-[11px] text-mist/70"></p>
          </div>`

        const bar = hotEl.querySelector<HTMLElement>('#prox-bar')!
        const label = hotEl.querySelector('#prox-label')!
        const debug = hotEl.querySelector('#gps-debug')!
        const mode = hotEl.querySelector('#gps-mode')!

        // Prefer real GPS; fall back to simulation for desktop POC
        const canGeo = 'geolocation' in navigator
        mode.textContent = canGeo ? 'Live GPS (+ sim fallback)' : 'Simulated walk'
        tracker.start({
          simulate: !canGeo,
          target,
        })

        // If live GPS stalls, also run a soft sim after a beat for demo friendliness
        if (canGeo) {
          window.setTimeout(() => {
            if (tracker && tracker.averagerInstance.count === 0) {
              mode.textContent = 'Simulated (no GPS fix)'
              tracker.stop()
              tracker.start({ simulate: true, target })
            }
          }, 2500)
        }

        tracker.onUpdate((avg) => {
          const dist = GpsAverager.distanceMeters(avg, target)
          // Map ~0–80m → proximity 1→0 for demo meter
          const proximity = Math.max(0, Math.min(1, 1 - dist / 80))
          bar.style.width = `${Math.max(6, proximity * 100)}%`
          const hot = proximity > 0.7
          bar.className = `h-full rounded-full transition-[width] duration-200 ${
            hot ? 'animate-geiger bg-ember' : 'bg-flame/80'
          }`
          label.className = `text-sm font-semibold ${hot ? 'text-ember' : 'text-mist'}`
          label.textContent =
            proximity < 0.25
              ? 'Ice cold'
              : proximity < 0.5
                ? 'Cool'
                : proximity < 0.75
                  ? 'Warm'
                  : 'BURNING — tap when you find the tag'
          debug.textContent = `avg lat ${avg.lat.toFixed(5)}, lng ${avg.lng.toFixed(5)} · ~${dist.toFixed(0)}m · n=${tracker!.averagerInstance.count}`
          if (hot && navigator.vibrate) navigator.vibrate(40)
        })
      }
    }
  }

  await paint()
  return cleanup
}

export const adminPage: PageHandler = async (root) => {
  const [activity, catalog, houses, chips] = await Promise.all([
    api.getActivity(),
    api.getCatalog(),
    api.getHouses(),
    api.getHuntChips(),
  ])

  let syncMsg = ''

  async function paint() {
    const feed = await api.getActivity()
    root.innerHTML = await shell(`
      <div class="space-y-10">
        <div class="space-y-2">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Admin</p>
          <h1 class="font-display text-3xl font-bold">Night desk</h1>
          <p class="text-sm text-mist">Stub dashboard — no real DB. GPS window = ${CONFIG.GPS_WINDOW_SIZE}.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <button type="button" id="btn-sync" class="rounded-xl bg-ember px-4 py-2 text-sm font-semibold text-night hover:bg-flame">Opportunistic sync</button>
          <a href="/reveal" class="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold">Reveal controls</a>
          <button type="button" id="btn-reset" class="rounded-xl border border-trick/40 px-4 py-2 text-sm font-semibold text-trick">Reset demo</button>
        </div>
        ${syncMsg ? `<p class="text-sm text-treat">${escapeHtml(syncMsg)}</p>` : ''}

        <section class="space-y-3">
          <h2 class="font-display text-lg font-bold">Live activity</h2>
          ${
            feed.length === 0
              ? `<p class="text-sm text-mist">Quiet so far — register or scan to populate.</p>`
              : `<ul class="max-h-56 space-y-2 overflow-y-auto rounded-xl border border-white/10 bg-bark/50 p-3">
                  ${feed
                    .map(
                      (e) => `
                    <li class="flex gap-3 text-sm">
                      <span class="shrink-0 text-xs text-mist">${new Date(e.at).toLocaleTimeString()}</span>
                      <span>${escapeHtml(e.message)}</span>
                    </li>`,
                    )
                    .join('')}
                </ul>`
          }
        </section>

        <section class="space-y-3">
          <h2 class="font-display text-lg font-bold">House chip URLs</h2>
          <ul class="space-y-2 text-sm">
            ${houses
              .map(
                (h) => `
              <li class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 px-3 py-2">
                <span>${escapeHtml(h.name)}</span>
                <code class="text-xs text-flame">/house/${h.id}</code>
              </li>`,
              )
              .join('')}
          </ul>
        </section>

        <section class="space-y-3">
          <h2 class="font-display text-lg font-bold">Hunt chips</h2>
          <ul class="space-y-2 text-sm">
            ${chips
              .map(
                (c) => `
              <li class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 px-3 py-2">
                <span>${c.order}. ${escapeHtml(c.title)}</span>
                <span class="text-xs text-mist">${c.hotCold ? `GPS · window ${CONFIG.GPS_WINDOW_SIZE}` : 'Indoor clue'}</span>
              </li>`,
              )
              .join('')}
          </ul>
        </section>

        <section class="space-y-3">
          <h2 class="font-display text-lg font-bold">Item catalog (${catalog.length})</h2>
          <div class="overflow-x-auto rounded-xl border border-white/10">
            <table class="w-full min-w-[640px] text-left text-sm">
              <thead class="bg-bark text-xs uppercase tracking-wider text-mist">
                <tr>
                  <th class="px-3 py-2">Name</th>
                  <th class="px-3 py-2">Type</th>
                  <th class="px-3 py-2">Rarity</th>
                  <th class="px-3 py-2">Value</th>
                  <th class="px-3 py-2">Tags</th>
                </tr>
              </thead>
              <tbody>
                ${catalog
                  .map(
                    (item) => `
                  <tr class="border-t border-white/5">
                    <td class="px-3 py-2">${escapeHtml(item.name)}</td>
                    <td class="px-3 py-2 capitalize text-mist">${item.type}</td>
                    <td class="px-3 py-2 capitalize text-mist">${item.rarity}</td>
                    <td class="px-3 py-2 text-mist">${item.value}</td>
                    <td class="px-3 py-2 text-mist">${item.tags.join(', ')}</td>
                  </tr>`,
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `)

    root.querySelector('#btn-sync')?.addEventListener('click', async () => {
      const res = await api.syncBag()
      syncMsg = `Synced at ${new Date(res.syncedAt).toLocaleTimeString()} (stub)`
      await paint()
    })

    root.querySelector('#btn-reset')?.addEventListener('click', async () => {
      if (!confirm('Reset all demo IndexedDB data?')) return
      await api.resetDemo()
      navigate('/')
    })
  }

  // silence unused initial activity if paint refreshes
  void activity
  await paint()
}
