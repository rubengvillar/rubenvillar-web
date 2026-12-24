import type { APIRoute } from 'astro';
import { jwtVerify, createRemoteJWKSet } from 'jose';

export const prerender = false;

const JWKS = createRemoteJWKSet(
  new URL(
    'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com'
  )
);

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const { idToken } = await request.json();
    if (!idToken || typeof idToken !== 'string') {
      return new Response(JSON.stringify({ error: 'Invalid token' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const projectId = import.meta.env['PUBLIC_FIREBASE_PROJECT_ID'];
    const { payload } = await jwtVerify(idToken, JWKS, {
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId,
    });

    const role = payload['role'] === 'admin' ? 'admin' : 'client';
    const user = {
      uid: payload.sub as string,
      email: payload['email'] as string,
      role,
    };

    cookies.set('session', idToken, {
      httpOnly: true,
      secure: import.meta.env.PROD,
      sameSite: 'strict',
      maxAge: 60 * 60 * 2,
      path: '/',
    });

    return new Response(JSON.stringify({ success: true, user }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (e: unknown) {
    console.error("JWT verification failed:", e);
    return new Response(JSON.stringify({ 
      error: 'Invalid token', 
      details: e instanceof Error ? e.message : String(e) 
    }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const DELETE: APIRoute = async ({ cookies }) => {
  cookies.delete('session', { path: '/' });
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
