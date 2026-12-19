import { jwtVerify, createRemoteJWKSet } from "jose";

const JWKS = createRemoteJWKSet(
  new URL(
    "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com"
  )
);

/**
 * Verifica un ID Token de Firebase Auth utilizando la Web Crypto API (jose).
 * No depende de firebase-admin, compatible con Cloudflare Workers.
 */
export async function verifyIdToken(token: string) {
  const projectId = import.meta.env["PUBLIC_FIREBASE_PROJECT_ID"];
  
  try {
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId,
    });

    return {
      uid: payload.sub as string,
      email: payload["email"] as string,
      role: ((payload["role"] as string) === 'admin' ? 'admin' : 'client'),
      ...payload
    };
  } catch (error) {
    console.error("Token verification failed:", error);
    return null;
  }
}

/**
 * Stub para referencias que antes usaban firebase-admin.
 * En esta arquitectura, el servidor utiliza principalmente el SDK de cliente
 * o interactúa mediante validación de tokens.
 */
export const adminDb = null;
export const adminAuth = null;
