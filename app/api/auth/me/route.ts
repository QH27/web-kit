import { relay } from "@/lib/api/handler"
import { fetchNest } from "@/lib/api/server"

export async function GET() {
  return relay(await fetchNest("/auth/me"))
}
