import { withAuth } from "next-auth/middleware"

export default withAuth({
  callbacks: {
    authorized: ({ req, token }) => {
      const pathname = req.nextUrl.pathname
      
      // Only protect /admin routes
      if (pathname.startsWith("/admin")) {
        // Exempt the login page itself
        if (pathname === "/admin/login") {
          return true
        }
        
        // Require a token with role ADMIN for all other /admin routes
        return token?.role === "ADMIN"
      }

      return true
    },
  },
  pages: {
    signIn: "/admin/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
})

export const config = {
  matcher: ["/admin/:path*"]
}
