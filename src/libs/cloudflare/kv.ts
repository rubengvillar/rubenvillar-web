// src/libs/cloudflare/kv.ts

export interface KVService {
  get: <T>(key: string) => Promise<T | null>;
  set: <T>(key: string, value: T, ttlSeconds?: number) => Promise<void>;
  delete: (key: string) => Promise<void>;
}

/**
 * Crea un servicio para interactuar con un KV Namespace específico.
 * @param binding El binding de Cloudflare KV (ej. context.locals.runtime.env.SESSION)
 */
export const createKVService = (binding: KVNamespace): KVService => {
  return {
    get: async <T>(key: string): Promise<T | null> => {
      try {
        const data = await binding.get(key, { type: 'json' });
        return data as T | null;
      } catch (error) {
        console.error(`Error reading from KV: ${key}`, error);
        return null;
      }
    },
    set: async <T>(key: string, value: T, ttlSeconds?: number): Promise<void> => {
      try {
        const options = ttlSeconds ? { expirationTtl: ttlSeconds } : undefined;
        await binding.put(key, JSON.stringify(value), options);
      } catch (error) {
        console.error(`Error writing to KV: ${key}`, error);
      }
    },
    delete: async (key: string): Promise<void> => {
      try {
        await binding.delete(key);
      } catch (error) {
        console.error(`Error deleting from KV: ${key}`, error);
      }
    }
  };
};
