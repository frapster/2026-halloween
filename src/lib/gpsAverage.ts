import { CONFIG } from '../config'
import type { GeoPoint } from '../types'

/**
 * Running-window GPS average.
 * Window size is configurable via CONFIG.GPS_WINDOW_SIZE (default 5).
 */
export class GpsAverager {
  private readonly windowSize: number
  private readings: GeoPoint[] = []

  constructor(windowSize: number = CONFIG.GPS_WINDOW_SIZE) {
    if (windowSize < 1) throw new Error('GPS window size must be >= 1')
    this.windowSize = windowSize
  }

  get size(): number {
    return this.windowSize
  }

  get count(): number {
    return this.readings.length
  }

  get readingsSnapshot(): readonly GeoPoint[] {
    return this.readings
  }

  push(point: Omit<GeoPoint, 'at'> & { at?: number }): GeoPoint {
    const reading: GeoPoint = {
      lat: point.lat,
      lng: point.lng,
      accuracy: point.accuracy,
      at: point.at ?? Date.now(),
    }
    this.readings.push(reading)
    if (this.readings.length > this.windowSize) {
      this.readings.shift()
    }
    return reading
  }

  /** Simple arithmetic mean of lat/lng in the current window. */
  average(): GeoPoint | null {
    if (this.readings.length === 0) return null
    const n = this.readings.length
    let lat = 0
    let lng = 0
    let accuracySum = 0
    let accuracyCount = 0
    for (const r of this.readings) {
      lat += r.lat
      lng += r.lng
      if (typeof r.accuracy === 'number') {
        accuracySum += r.accuracy
        accuracyCount++
      }
    }
    return {
      lat: lat / n,
      lng: lng / n,
      accuracy: accuracyCount ? accuracySum / accuracyCount : undefined,
      at: Date.now(),
    }
  }

  clear(): void {
    this.readings = []
  }

  /** Haversine distance in meters between two points. */
  static distanceMeters(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
    const R = 6371000
    const toRad = (d: number) => (d * Math.PI) / 180
    const dLat = toRad(b.lat - a.lat)
    const dLng = toRad(b.lng - a.lng)
    const lat1 = toRad(a.lat)
    const lat2 = toRad(b.lat)
    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2
    return 2 * R * Math.asin(Math.sqrt(h))
  }
}

/**
 * Live geolocation sampler that feeds GpsAverager.
 * Falls back to a simulated wander for desktop POC demos.
 */
export class GpsTracker {
  private averager: GpsAverager
  private watchId: number | null = null
  private simTimer: number | null = null
  private listeners = new Set<(avg: GeoPoint, raw: GeoPoint) => void>()

  constructor(windowSize?: number) {
    this.averager = new GpsAverager(windowSize)
  }

  get averagerInstance(): GpsAverager {
    return this.averager
  }

  onUpdate(cb: (avg: GeoPoint, raw: GeoPoint) => void): () => void {
    this.listeners.add(cb)
    return () => this.listeners.delete(cb)
  }

  start(opts?: { simulate?: boolean; target?: { lat: number; lng: number } }): void {
    this.stop()
    const simulate = opts?.simulate ?? !('geolocation' in navigator)

    if (!simulate && 'geolocation' in navigator) {
      this.watchId = navigator.geolocation.watchPosition(
        (pos) => {
          const raw = this.averager.push({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          })
          const avg = this.averager.average()
          if (avg) this.emit(avg, raw)
        },
        () => this.startSim(opts?.target),
        { enableHighAccuracy: true, maximumAge: 1000, timeout: 8000 },
      )
      return
    }

    this.startSim(opts?.target)
  }

  private startSim(target?: { lat: number; lng: number }): void {
    const origin = target ?? { lat: 41.8781, lng: -87.6298 }
    let t = 0
    this.simTimer = window.setInterval(() => {
      t += 0.15
      // Wander toward target with noise — good for hot/cold demo
      const raw = this.averager.push({
        lat: origin.lat + Math.sin(t) * 0.00035 + (Math.random() - 0.5) * 0.00005,
        lng: origin.lng + Math.cos(t * 0.8) * 0.00035 + (Math.random() - 0.5) * 0.00005,
        accuracy: 8 + Math.random() * 12,
      })
      const avg = this.averager.average()
      if (avg) this.emit(avg, raw)
    }, CONFIG.GPS_SAMPLE_MS)
  }

  private emit(avg: GeoPoint, raw: GeoPoint): void {
    for (const cb of this.listeners) cb(avg, raw)
  }

  stop(): void {
    if (this.watchId != null) {
      navigator.geolocation.clearWatch(this.watchId)
      this.watchId = null
    }
    if (this.simTimer != null) {
      clearInterval(this.simTimer)
      this.simTimer = null
    }
  }
}
