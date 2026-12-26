import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import { isAllowedEmail } from "@/lib/auth/allowed"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    // Google のアカウントがあるだけでは入れない。許可した人だけ。
    async signIn({ profile }) {
      return profile?.email_verified === true && isAllowedEmail(profile.email)
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub
      }
      return session
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
  },
  pages: {
    signIn: "/login",
  },
})
