import { timingSafeEqual } from "node:crypto"
import { NextRequest, NextResponse } from "next/server"
import { createSession, sessionLifetime, sessionName } from "@/lib/auth"

export async function POST(request: NextRequest) {
  const code = process.env.AUTH_CODE
  if (!code) return new Response(null, { status: 404 })

  const form = await request.formData().catch(() => null)
  const input = form?.get("code")
  const home = form?.get("locale") === "zh-CN" ? "/zh-CN" : "/"
  const expected = Buffer.from(code)
  const supplied = Buffer.from(typeof input === "string" ? input : "")
  const valid = supplied.length === expected.length && timingSafeEqual(supplied, expected)
  const response = new NextResponse(null, {
    status: 303,
    headers: { Location: valid ? home : home + "?invalid=1", "Cache-Control": "no-store" }
  })
  if (valid) {
    response.cookies.set(sessionName, await createSession(code), {
      httpOnly: true,
      secure: request.nextUrl.protocol === "https:" || request.headers.get("x-forwarded-proto") === "https",
      sameSite: "lax",
      path: "/",
      maxAge: sessionLifetime
    })
  }
  return response
}
