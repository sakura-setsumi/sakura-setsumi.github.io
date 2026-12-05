(() => {
  const API_URL = 'https://events.vercount.one/api/v2/log'
  const CACHE_KEY = 'visitorCountData'
  const UV_COOKIE_PREFIX = 'vercount_uv_'
  const KEYS = ['site_pv', 'page_pv', 'site_uv']
  const TIMEOUT_MS = 4500

  const normalize = payload => {
    if (!payload || typeof payload !== 'object') return null
    const src = payload.data && typeof payload.data === 'object' ? payload.data : payload
    const hasMetric = KEYS.some(k => src[k] !== undefined && src[k] !== null)
    if (!hasMetric) return null
    return {
      site_pv: Number(src.site_pv ?? 0),
      page_pv: Number(src.page_pv ?? 0),
      site_uv: Number(src.site_uv ?? 0)
    }
  }

  const getCookieName = () => {
    const host = window.location.host || 'unknown-host'
    return `${UV_COOKIE_PREFIX}${host.replace(/[^a-zA-Z0-9_-]/g, '_')}`
  }

  const hasUvCookie = name => {
    return document.cookie.split('; ').some(item => item.startsWith(`${name}=`))
  }

  const setUvCookie = name => {
    document.cookie = `${name}=1; path=/; max-age=31536000; samesite=lax`
  }

  const readCache = () => {
    try {
      const raw = localStorage.getItem(CACHE_KEY)
      return raw ? normalize(JSON.parse(raw)) : null
    } catch (_) {
      return null
    }
  }

  const writeCache = data => {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(data))
    } catch (_) {}
  }

  const showContainers = () => {
    KEYS.forEach(k => {
      const b = document.getElementById(`busuanzi_container_${k}`)
      const v = document.getElementById(`vercount_container_${k}`)
      if (b) b.style.display = 'inline'
      if (v) v.style.display = 'inline'
    })
  }

  const renderCounts = data => {
    KEYS.forEach(k => {
      const val = String(data[k] ?? 0)
      const b = document.getElementById(`busuanzi_value_${k}`)
      const v = document.getElementById(`vercount_value_${k}`)
      if (b) b.textContent = val
      if (v) v.textContent = val
    })
    showContainers()
  }

  const renderFallback = () => {
    KEYS.forEach(k => {
      const b = document.getElementById(`busuanzi_value_${k}`)
      const v = document.getElementById(`vercount_value_${k}`)
      if (b && b.querySelector('.fa-spinner')) b.textContent = '--'
      if (v && v.querySelector('.fa-spinner')) v.textContent = '--'
    })
    showContainers()
  }

  const fetchCounts = async () => {
    const pageUrl = window.location.href
    if (!pageUrl.startsWith('http')) return null

    const cookieName = getCookieName()
    const isNewUv = !hasUvCookie(cookieName)
    if (isNewUv) setUvCookie(cookieName)

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
    const timer = controller ? setTimeout(() => controller.abort(), TIMEOUT_MS) : null

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: pageUrl, isNewUv }),
        signal: controller ? controller.signal : undefined
      })
      if (timer) clearTimeout(timer)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = await res.json()
      return normalize(json)
    } catch (_) {
      if (timer) clearTimeout(timer)
      return null
    }
  }

  const run = async () => {
    const cached = readCache()
    if (cached) renderCounts(cached)

    const fresh = await fetchCounts()
    if (fresh) {
      renderCounts(fresh)
      writeCache(fresh)
    } else if (!cached) {
      renderFallback()
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true })
  } else {
    run()
  }
})()
