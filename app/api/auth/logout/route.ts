import { cookies } from "next/headers"

import { signOut } from "@/lib/api/handler"
import { fetchNest } from "@/lib/api/server"
import { REFRESH_COOKIE } from "@/lib/api/session"

export function POST(request: Request) {
  return signOut(request, async () => {
    const refreshToken = (await cookies()).get(REFRESH_COOKIE)?.value
    // Không có phiên thì không có gì để thu hồi.
    if (!refreshToken) return new Response(null, { status: 204 })
    return fetchNest("/auth/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    })
  })
}
