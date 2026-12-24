import { loginSchema } from "@/lib/api/auth-schemas"
import { signIn } from "@/lib/api/handler"

export function POST(request: Request) {
  return signIn(request, "/auth/login", loginSchema)
}
