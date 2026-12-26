import { auth } from "@/lib/auth/config"
import { isAllowedEmail } from "@/lib/auth/allowed"

export async function getSession() {
  const session = await auth()
  // 許可を外した人は、ログインしたままでも使えなくする。
  return isAllowedEmail(session?.user?.email) ? session : null
}

export async function getCurrentUser() {
  const session = await getSession()
  return session?.user
}
