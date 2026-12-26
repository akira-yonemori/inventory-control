/**
 * 使ってよい人かを、メールアドレスで確かめる。
 *
 * 環境変数 ALLOWED_EMAILS に、使ってよい人のメールアドレスをカンマ区切りで書く。
 * 🔴 書いていないときは誰も入れない（書き忘れで全員が入れる形にしない）。
 */
export function isAllowedEmail(
  email: string | null | undefined,
  list: string | undefined = process.env.ALLOWED_EMAILS
): boolean {
  if (!email) return false
  const allowed = (list ?? "")
    .split(",")
    .map((v) => v.trim().toLowerCase())
    .filter(Boolean)
  return allowed.includes(email.trim().toLowerCase())
}
