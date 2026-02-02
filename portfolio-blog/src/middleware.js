import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const origin = context.url.origin;
  // Pages that require auth
  const protectedRoutes = ["/home", "/dashboard"];
  const isProtected = protectedRoutes.some((r) => pathname.startsWith(r));

  // Your actual login page route
  const isLoginPage = pathname.startsWith("/workspace");

  // Default: assume "not authenticated" unless we can prove otherwise.
  let isAuthed = false;

  // Only check auth when it matters
  const shouldCheckAuth = isProtected || isLoginPage;

  if (shouldCheckAuth) {
    try {
      // Same-origin call (Nginx will proxy /auth/me to FastAPI)
      const authRes = await fetch(`${origin}/auth/me`, {
        // Forward incoming cookies so the backend can do cookie-based auth.
        headers: { Cookie: context.request.headers.get("cookie") ?? "" },
      });

      isAuthed = authRes.ok;
    } catch {
      isAuthed = false;
    }
  }

  // If user is already authed, don't let them see the login page
  if (isLoginPage && isAuthed) return context.redirect("/home");

  // If route is protected and user is not authed, send them to the login page
  if (isProtected && !isAuthed) return context.redirect("/workspace");

  return next();
});
