import { NextResponse } from "next/server"

/**
 * 準備のときだけ使う窓口を、公開先では「無い」ことにする。
 * 手元（npm run dev）では null を返すので、これまでどおり使える。
 */
export function blockInProduction(): NextResponse | null {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not Found" }, { status: 404 })
  }
  return null
}
