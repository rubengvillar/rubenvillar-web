/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_FIREBASE_API_KEY: string;
  readonly PUBLIC_FIREBASE_AUTH_DOMAIN: string;
  readonly PUBLIC_FIREBASE_PROJECT_ID: string;
  readonly PUBLIC_FIREBASE_STORAGE_BUCKET: string;
  readonly PUBLIC_FIREBASE_MESSAGING_SENDER_ID: string;
  readonly PUBLIC_FIREBASE_APP_ID: string;
  readonly PUBLIC_USE_EMULATORS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Cloudflare KVNamespace type definition for TypeScript
// Used in worker context where KV bindings are available
interface KVNamespace {
  get(key: string, options?: { type?: 'json' | 'text' | 'blob' | 'arrayBuffer' }): Promise<any>;
  put(key: string, value: string | ArrayBuffer | Blob | null, options?: { expirationTtl?: number; expiration?: number }): Promise<void>;
  delete(key: string): Promise<void>;
  list(options?: { prefix?: string; limit?: number; cursor?: string }): Promise<{ keys: Array<{ name: string; metadata?: Record<string, unknown> }>; cursor?: string }>;
  getWithMetadata(key: string, options?: { type?: 'json' | 'text' | 'blob' | 'arrayBuffer' }): Promise<{ value: any; metadata: Record<string, unknown> | null } | null>;
}

declare namespace App {
  interface Locals {
    user: {
      uid: string;
      email: string;
      role: 'admin' | 'client';
    } | undefined;
    runtime: {
      env: {
        SESSION: KVNamespace;
        CACHE: KVNamespace;
      };
    };
  }
}
