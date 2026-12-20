export const sessionName = "icon-session"
export const sessionLifetime = 24 * 60 * 60

const encoder = new TextEncoder()

async function sessionKey(code: string) {
  return crypto.subtle.importKey(
    "raw", encoder.encode(code), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]
  )
}

export async function createSession(code: string) {
  const expires = Date.now() + sessionLifetime * 1000
  const signature = await crypto.subtle.sign("HMAC", await sessionKey(code), encoder.encode(String(expires)))
  return expires + "." + btoa(String.fromCharCode(...new Uint8Array(signature)))
}

export async function hasAccess(cookies: { get(name: string): { value: string } | undefined }) {
  const code = process.env.AUTH_CODE
  if (!code) return true

  const session = cookies.get(sessionName)?.value
  const match = session?.match(/^(\d{13})\.([A-Za-z0-9+/]{43}=)$/)
  if (!match || Number(match[1]) <= Date.now()) return false

  const signature = Uint8Array.from(atob(match[2]), char => char.charCodeAt(0))
  return crypto.subtle.verify("HMAC", await sessionKey(code), signature, encoder.encode(match[1]))
}

export function unauthorized() {
  return new Response(null, { status: 401, headers: { "Cache-Control": "no-store" } })
}
