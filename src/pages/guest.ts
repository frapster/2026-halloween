import { api } from '../api/stubs'
import { navigate, type PageHandler } from '../router'
import { btnGhost, escapeHtml, itemCard, shell } from '../ui'

export const homePage: PageHandler = async (root) => {
  const guest = await api.getCurrentGuest()
  root.innerHTML = await shell(`
    <section class="relative min-h-[70vh] overflow-hidden rounded-3xl">
      <div class="absolute inset-0"
        style="background: linear-gradient(180deg, rgba(12,9,8,0.25) 0%, rgba(12,9,8,0.88) 72%, #0c0908 100%),
          radial-gradient(ellipse at 30% 40%, rgba(232,93,4,0.35), transparent 55%),
          radial-gradient(ellipse at 75% 65%, rgba(42,157,143,0.2), transparent 50%)"></div>
      <div class="relative flex min-h-[70vh] flex-col justify-end gap-5 p-8 sm:p-10">
        <p class="animate-rise font-display text-5xl font-extrabold tracking-tight sm:text-7xl">
          HALLO<span class="text-ember">26</span>
        </p>
        <h1 class="animate-rise max-w-xl font-display text-2xl font-bold leading-snug sm:text-3xl" style="animation-delay:70ms">
          Two offline-first party games. NFC taps. Pure chaos.
        </h1>
        <p class="animate-rise max-w-md text-mist" style="animation-delay:120ms">
          Vanilla TypeScript PWA POC — stubbed storage, IndexedDB bags, GPS averaging for hot/cold.
        </p>
        <div class="animate-rise flex flex-wrap gap-3" style="animation-delay:170ms">
          ${
            guest
              ? `<a href="/trick" class="rounded-xl bg-ember px-5 py-3 font-semibold text-night hover:bg-flame">Start trick-or-treat</a>`
              : `<a href="/register" class="rounded-xl bg-ember px-5 py-3 font-semibold text-night hover:bg-flame">Check in</a>`
          }
          <a href="/hunt" class="rounded-xl border border-bone/20 bg-bone/5 px-5 py-3 font-semibold text-bone hover:bg-bone/10">Scavenger hunt</a>
        </div>
      </div>
    </section>
    <section class="mt-12 grid gap-8 sm:grid-cols-2">
      <div class="space-y-2">
        <h2 class="font-display text-xl font-bold">NFC Trick-or-Treat</h2>
        <p class="text-sm text-mist">Register, scan houses, deterministic loot, top &amp; bottom 3 win at reveal.</p>
        <a href="/trick" class="text-sm font-semibold text-flame">Open game →</a>
      </div>
      <div class="space-y-2">
        <h2 class="font-display text-xl font-bold">Scavenger Hunt</h2>
        <p class="text-sm text-mist">Clues + outdoor hot/cold (GPS window avg) + NFC confirm. Progress in IndexedDB.</p>
        <a href="/hunt" class="text-sm font-semibold text-flame">Open hunt →</a>
      </div>
    </section>
  `)
}

export const registerPage: PageHandler = async (root) => {
  const existing = await api.getCurrentGuest()
  if (existing) {
    navigate('/trick')
    return
  }

  root.innerHTML = await shell(`
    <div class="mx-auto max-w-lg space-y-8">
      <div class="space-y-2">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Registration chip</p>
        <h1 class="font-display text-3xl font-bold">Who’s crashing the party?</h1>
        <p class="text-sm text-mist">In production, the check-in NFC tag opens this page.</p>
      </div>
      <form id="reg-form" class="space-y-6">
        <label class="block space-y-2">
          <span class="text-sm font-medium">Name / handle</span>
          <input id="handle" required maxlength="24" placeholder="e.g. SpookyMike"
            class="w-full rounded-xl border border-white/10 bg-bark px-4 py-3 outline-none ring-ember placeholder:text-mist/50 focus:ring-2" />
        </label>
        <div class="space-y-2">
          <span class="text-sm font-medium">Selfie for the results board</span>
          <div class="flex items-center gap-4">
            <div id="selfie-preview" class="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-ember/40 bg-bark text-xs text-mist">No selfie</div>
            <div class="flex flex-wrap gap-2">
              <button type="button" id="btn-cam" class="rounded-lg bg-ember px-3 py-2 text-sm font-semibold text-night">Take selfie</button>
              <button type="button" id="btn-upload" class="rounded-lg border border-white/15 px-3 py-2 text-sm font-semibold">Upload</button>
              <button type="button" id="btn-ph" class="rounded-lg border border-white/15 px-3 py-2 text-sm font-semibold text-mist">Placeholder</button>
              <input id="file" type="file" accept="image/*" capture="user" class="hidden" />
            </div>
          </div>
          <p id="cam-err" class="hidden text-sm text-trick"></p>
        </div>
        <p id="reg-err" class="hidden text-sm text-trick"></p>
        <button type="submit" class="w-full rounded-xl bg-ember py-3 font-semibold text-night hover:bg-flame">Enter the night</button>
      </form>
    </div>
  `)

  let selfie: string | null = null
  const preview = root.querySelector('#selfie-preview')!

  function setSelfie(dataUrl: string) {
    selfie = dataUrl
    preview.innerHTML = `<img src="${dataUrl}" alt="" class="h-full w-full object-cover" />`
  }

  root.querySelector('#btn-ph')!.addEventListener('click', () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><rect fill="#1a0f0a" width="320" height="320"/><circle cx="160" cy="130" r="54" fill="#e85d04"/><ellipse cx="160" cy="260" rx="90" ry="70" fill="#2a9d8f"/><text x="160" y="145" text-anchor="middle" font-size="40">🎃</text></svg>`
    setSelfie(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`)
  })

  root.querySelector('#btn-upload')!.addEventListener('click', () => {
    root.querySelector<HTMLInputElement>('#file')!.click()
  })

  root.querySelector('#file')!.addEventListener('change', (e) => {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setSelfie(String(reader.result))
    reader.readAsDataURL(file)
  })

  root.querySelector('#btn-cam')!.addEventListener('click', async () => {
    const errEl = root.querySelector('#cam-err')!
    errEl.classList.add('hidden')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false,
      })
      const video = document.createElement('video')
      video.srcObject = stream
      await video.play()
      await new Promise((r) => setTimeout(r, 300))
      const canvas = document.createElement('canvas')
      canvas.width = 320
      canvas.height = 320
      const ctx = canvas.getContext('2d')!
      const size = Math.min(video.videoWidth, video.videoHeight)
      ctx.drawImage(
        video,
        (video.videoWidth - size) / 2,
        (video.videoHeight - size) / 2,
        size,
        size,
        0,
        0,
        320,
        320,
      )
      stream.getTracks().forEach((t) => t.stop())
      setSelfie(canvas.toDataURL('image/jpeg', 0.85))
    } catch {
      errEl.textContent = 'Camera unavailable — upload or use placeholder.'
      errEl.classList.remove('hidden')
    }
  })

  root.querySelector('#reg-form')!.addEventListener('submit', async (e) => {
    e.preventDefault()
    const handle = root.querySelector<HTMLInputElement>('#handle')!.value
    const err = root.querySelector('#reg-err')!
    try {
      await api.registerGuest(handle, selfie)
      navigate('/trick')
    } catch {
      err.textContent = 'Registration failed (stub).'
      err.classList.remove('hidden')
    }
  })
}

export const trickPage: PageHandler = async (root) => {
  const guest = await api.getCurrentGuest()
  if (!guest) {
    root.innerHTML = await shell(`
      <div class="space-y-4 text-center">
        <h1 class="font-display text-2xl font-bold">Check in first</h1>
        <p class="text-sm text-mist">Registration chip → name + selfie before you roam.</p>
        <a href="/register" class="inline-block rounded-xl bg-ember px-5 py-3 font-semibold text-night">Register</a>
      </div>
    `)
    return
  }

  const houses = await api.getHouses()
  root.innerHTML = await shell(
    `
    <div class="space-y-8">
      <div class="space-y-2">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Game 1</p>
        <h1 class="font-display text-3xl font-bold">NFC Trick-or-Treat</h1>
        <p class="max-w-xl text-sm text-mist">
          Simulate house chips below (production NFC opens <code class="text-flame">/house/:id</code>).
          One scan per house. Drops are deterministic.
        </p>
      </div>
      <div class="grid gap-3 sm:grid-cols-2">
        ${houses
          .map((house, i) => {
            const done = guest.scannedHouses.includes(house.id)
            return `
            <a href="/house/${house.id}" class="animate-rise group rounded-2xl border border-white/10 bg-bark/70 p-5 hover:border-ember/40"
              style="animation-delay:${i * 40}ms">
              <div class="flex items-start justify-between gap-2">
                <h2 class="font-display text-lg font-bold group-hover:text-flame">${escapeHtml(house.name)}</h2>
                <span class="shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase ${
                  done ? 'bg-treat/20 text-treat' : 'bg-white/5 text-mist'
                }">${done ? 'Scanned' : 'Open'}</span>
              </div>
              <p class="mt-1 text-xs uppercase tracking-wider text-ember/80">${escapeHtml(house.theme)}</p>
              <p class="mt-2 text-sm text-mist">${escapeHtml(house.description)}</p>
              <p class="mt-3 text-xs text-mist/70">Drop ${house.dropMin}–${house.dropMax} items</p>
            </a>`
          })
          .join('')}
      </div>
      <div class="flex flex-wrap gap-3">
        ${btnGhost('View candy bag', '/bag')}
        ${btnGhost('Grand reveal', '/reveal')}
      </div>
    </div>
  `,
    { guest },
  )
}

export const housePage: PageHandler = async (root, params) => {
  const houseId = params.houseId
  root.innerHTML = await shell(`
    <div class="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <div class="h-16 w-16 animate-spin rounded-full border-4 border-ember/30 border-t-ember"></div>
      <p class="font-display text-xl font-bold">Rolling your loot…</p>
      <p class="text-sm text-mist">Deterministic seed · hash(you + house)</p>
    </div>
  `)

  await new Promise((r) => setTimeout(r, 650))

  try {
    const result = await api.scanHouse(houseId)
    root.innerHTML = await shell(
      `
      <div class="space-y-8">
        <div class="space-y-2">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">
            ${result.alreadyScanned ? 'Already scanned' : 'Fresh drop'}
          </p>
          <h1 class="font-display text-3xl font-bold">${escapeHtml(result.house.name)}</h1>
          <p class="text-sm text-mist">
            ${
              result.alreadyScanned
                ? 'One scan per house — showing your original pull.'
                : 'Added to your bag. Keep roaming.'
            }
          </p>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          ${result.items.map((item, i) => itemCard(item, i)).join('')}
        </div>
        <div class="flex flex-wrap gap-3">
          <a href="/trick" class="rounded-xl bg-ember px-5 py-3 font-semibold text-night hover:bg-flame">More houses</a>
          ${btnGhost('Open bag', '/bag')}
        </div>
      </div>
    `,
      { guest: result.guest },
    )
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Scan failed'
    root.innerHTML = await shell(`
      <div class="space-y-4 text-center">
        <h1 class="font-display text-2xl font-bold">Scan blocked</h1>
        <p class="text-sm text-trick">${escapeHtml(msg)}</p>
        <a href="/register" class="text-flame">Go register →</a>
      </div>
    `)
  }
}

export const bagPage: PageHandler = async (root) => {
  const guest = await api.getCurrentGuest()
  if (!guest) {
    root.innerHTML = await shell(`
      <div class="space-y-4 text-center">
        <h1 class="font-display text-2xl font-bold">Empty night</h1>
        <a href="/register" class="text-flame">Register to fill your bag →</a>
      </div>
    `)
    return
  }

  const catalog = await api.getCatalog()
  const items = guest.bag
    .map((e) => catalog.find((c) => c.id === e.itemId))
    .filter((i): i is NonNullable<typeof i> => !!i)
  const net = items.reduce((s, i) => s + i.value, 0)

  root.innerHTML = await shell(
    `
    <div class="space-y-8">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Candy bag</p>
          <h1 class="font-display text-3xl font-bold">${escapeHtml(guest.handle)}’s haul</h1>
        </div>
        <div class="text-right">
          <p class="text-xs uppercase tracking-wider text-mist">Net value</p>
          <p class="font-display text-3xl font-bold ${net >= 0 ? 'text-treat' : 'text-trick'}">
            ${net > 0 ? `+${net}` : net}
          </p>
        </div>
      </div>
      ${
        items.length === 0
          ? `<p class="text-sm text-mist">No drops yet. <a href="/trick" class="text-flame">Hit a house</a>.</p>`
          : `<div class="grid gap-4 sm:grid-cols-2">${items.map((item, i) => itemCard(item, i)).join('')}</div>`
      }
    </div>
  `,
    { guest },
  )
}
