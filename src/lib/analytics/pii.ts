const PII_KEYS = new Set([
  'email',
  'e-mail',
  'mail',
  'ip',
  'ipaddress',
  'ip_address',
  'user',
  'username',
  'userid',
  'user_id',
  'useremail',
  'user_email',
  'phone',
  'tel',
  'telephone',
  'password',
  'passwd',
  'secret',
  'token',
  'authorization',
  'cookie',
  'set-cookie',
])

const EMAIL_RE = /[\w.%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi
const IPV4_RE = /\b(?:\d{1,3}\.){3}\d{1,3}\b/g
const IPV6_RE = /\b(?:[0-9a-f]{1,4}:){2,7}[0-9a-f]{1,4}\b/gi

const isPiiKey = (key: string): boolean => {
  const normalized = key.trim().toLowerCase().replace(/-/g, '_')
  if (PII_KEYS.has(normalized))
    return true
  if (normalized.includes('email') || normalized.includes('ip_address'))
    return true
  if (normalized === 'user' || normalized.startsWith('user_'))
    return true
  return false
}

const redactString = (value: string): string =>
  value
    .replace(EMAIL_RE, '[redacted-email]')
    .replace(IPV4_RE, '[redacted-ip]')
    .replace(IPV6_RE, '[redacted-ip]')

const scrubUnknown = (value: unknown, seen: WeakSet<object>): unknown => {
  if (typeof value === 'string')
    return redactString(value)

  if (value == null || typeof value !== 'object')
    return value

  if (seen.has(value))
    return undefined
  seen.add(value)

  if (Array.isArray(value))
    return value.map(item => scrubUnknown(item, seen))

  const output: Record<string, unknown> = {}
  for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
    if (isPiiKey(key))
      continue
    output[key] = scrubUnknown(nested, seen)
  }
  return output
}

/**
 * Strip email, IP and user fields from a payload before it leaves the browser.
 * Safe on cyclic structures; never throws.
 */
export const scrubPii = <T>(value: T): T => {
  try {
    return scrubUnknown(value, new WeakSet()) as T
  }
  catch {
    return value
  }
}

export const scrubSentryEvent = <T extends Record<string, unknown>>(event: T): T => {
  const next = scrubPii(event)
  if (next && typeof next === 'object') {
    delete (next as Record<string, unknown>).user
    const request = (next as { request?: Record<string, unknown> }).request
    if (request && typeof request === 'object') {
      delete request.ip
      delete request.cookies
      delete request.env
      const headers = request.headers
      if (headers && typeof headers === 'object') {
        const cleanHeaders: Record<string, unknown> = {}
        for (const [header, headerValue] of Object.entries(headers as Record<string, unknown>)) {
          const name = header.toLowerCase()
          if (name === 'cookie' || name === 'authorization' || name === 'x-forwarded-for' || name === 'x-real-ip')
            continue
          cleanHeaders[header] = headerValue
        }
        request.headers = cleanHeaders
      }
    }
  }
  return next
}
