import { defineMiddleware } from "astro:middleware";
import { jwtVerify, createRemoteJWKSet } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com"));

export const onRequest = defineMiddleware(async (context, next) => {
  const token = context.cookies.get("session")?.value;

  if (token) {
    try {
      const { payload } = await jwtVerify(token, JWKS, {
        issuer: `https://securetoken.google.com/${import.meta.env["PUBLIC_FIREBASE_PROJECT_ID"]}`,
        audience: import.meta.env["PUBLIC_FIREBASE_PROJECT_ID"],
      });

      // Contexto de usuario validado
      context.locals.user = {
        uid: payload.sub as string,
        email: payload["email"] as string,
        // El rol se puede extraer de custom claims si existen
        role: (payload["role"] as string) || "client", 
      };
    } catch (e) {
      console.error("JWT verification failed:", e);
      context.locals.user = undefined;
    }
  } else {
    context.locals.user = undefined;
  }

  return next();
});
