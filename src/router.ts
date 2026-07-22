export type PageCleanup = () => void

export type PageHandler = (
  root: HTMLElement,
  params: Record<string, string>,
) => void | PageCleanup | Promise<void | PageCleanup>

interface Route {
  pattern: RegExp
  keys: string[]
  handler: PageHandler
}

const routes: Route[] = []
let cleanup: PageCleanup | null = null

export function route(path: string, handler: PageHandler): void {
  const keys: string[] = []
  const pattern = new RegExp(
    `^${path.replace(/\//g, '\\/').replace(/:([A-Za-z]+)/g, (_, key: string) => {
      keys.push(key)
      return '([^/]+)'
    })}$`,
  )
  routes.push({ pattern, keys, handler })
}

export function navigate(path: string): void {
  history.pushState({}, '', path)
  void render()
}

export function linkClick(e: MouseEvent): void {
  const a = (e.target as HTMLElement).closest('a[href]')
  if (!a) return
  const href = a.getAttribute('href')
  if (!href || href.startsWith('http') || href.startsWith('mailto:')) return
  e.preventDefault()
  navigate(href)
}

export async function render(): Promise<void> {
  cleanup?.()
  cleanup = null

  const app = document.querySelector<HTMLElement>('#app')
  if (!app) return

  const path = location.pathname.replace(/\/$/, '') || '/'
  for (const r of routes) {
    const match = path.match(r.pattern)
    if (!match) continue
    const params: Record<string, string> = {}
    r.keys.forEach((key, i) => {
      params[key] = decodeURIComponent(match[i + 1] ?? '')
    })
    const result = await r.handler(app, params)
    if (typeof result === 'function') cleanup = result
    return
  }

  app.innerHTML = `
    <div class="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 class="font-display text-2xl font-bold">404</h1>
      <p class="mt-2 text-mist">Nothing here.</p>
      <a href="/" class="mt-4 inline-block text-flame">Home</a>
    </div>`
}

export function startRouter(): void {
  document.addEventListener('click', linkClick)
  window.addEventListener('popstate', () => void render())
  void render()
}
