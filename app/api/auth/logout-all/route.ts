import { signOut } from "@/lib/api/handler"
import { fetchNest } from "@/lib/api/server"

export function POST(request: Request) {
  return signOut(request, () =>
    fetchNest("/auth/logout-all", { method: "POST" })
  )
}
