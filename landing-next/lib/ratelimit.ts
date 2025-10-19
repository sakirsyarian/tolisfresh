const lastHit = new Map<string, number>()

export function tooMany(ip: string | undefined, windowMs = 30000) {
  if (!ip) return false
  const now = Date.now()
  const last = lastHit.get(ip) || 0
  if (now - last < windowMs) {
    return true
  }
  lastHit.set(ip, now)
  return false
}
