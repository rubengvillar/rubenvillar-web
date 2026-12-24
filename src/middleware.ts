import { defineMiddleware } from "astro:middleware";
import { jwtVerify, createRemoteJWKSet } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com"));

const ADMIN_ROUTES = ["/admin", "/admin/"];
const PUBLIC_ROUTES = ["/login", "/login/"];

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const token = context.cookies.get("session")?.value;
  
  // Log temporal para diagnóstico
  console.log("Middleware checking path:", pathname, "Token exists:", !!token);

  const normalizedPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const isPublicRoute = PUBLIC_ROUTES.includes(normalizedPath);
  const isAdminRoute = ADMIN_ROUTES.some(route => pathname.startsWith(route));


  if (isPublicRoute) {
    return next();
  }

  if (token) {
    try {
      const { payload } = await jwtVerify(token, JWKS, {
        issuer: `https://securetoken.google.com/${import.meta.env["PUBLIC_FIREBASE_PROJECT_ID"]}`,
        audience: import.meta.env["PUBLIC_FIREBASE_PROJECT_ID"],
      });

      context.locals.user = {
        uid: payload.sub as string,
        email: payload["email"] as string,
        role: ((payload["role"] as string) === 'admin' ? 'admin' : 'client'), 
      };

      // Si está en /admin y no es admin, redirigir al login o denegar
      if (isAdminRoute && context.locals.user.role !== 'admin') {
        return context.redirect("/login/");
      }

      return next();
    } catch (e) {
      console.error("JWT verification failed:", e);
      context.locals.user = undefined;
      if (isAdminRoute) {
        return context.redirect("/login/?error=session-expired");
      }
      return next();
    }
  } else {
    context.locals.user = undefined;
    if (isAdminRoute) {
      return context.redirect("/login/");
    }
    return next();
  }
});
