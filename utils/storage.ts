// Safe local storage utility with memory-fallback
// Prevents SecurityError crashes when browser settings or extensions block localStorage access

const inMemoryStore: Record<string, string> = {};

export const safeStorage = {
  getItem(key: string): string | null {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(key);
      }
    } catch (e) {
      console.warn(`localStorage read access blocked for key "${key}". Falling back to in-memory store.`, e);
    }
    return inMemoryStore[key] || null;
  },

  setItem(key: string, value: string): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, value);
        return;
      }
    } catch (e) {
      console.warn(`localStorage write access blocked for key "${key}". Falling back to in-memory store.`, e);
    }
    inMemoryStore[key] = value;
  },

  removeItem(key: string): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
        return;
      }
    } catch (e) {
      console.warn(`localStorage delete access blocked for key "${key}". Falling back to in-memory store.`, e);
    }
    delete inMemoryStore[key];
  },

  clear(): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.clear();
        return;
      }
    } catch (e) {
      console.warn('localStorage clear access blocked. Falling back to in-memory store.', e);
    }
    for (const key in inMemoryStore) {
      delete inMemoryStore[key];
    }
  }
};

export default safeStorage;
