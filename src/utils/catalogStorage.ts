import { CatalogArtwork } from '../data/catalogTypes';

const DB_NAME = 'casa_dos_quadros_db';
const DB_VERSION = 1;
const STORE_NAME = 'catalogs';

function openCatalogDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB indisponível'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Erro ao abrir banco local'));
  });
}

export async function loadCatalogFromStorage<Subtheme extends string>(
  storageKey: string,
  fallbackItems: CatalogArtwork<Subtheme>[]
): Promise<CatalogArtwork<Subtheme>[]> {
  try {
    const db = await openCatalogDb();
    const stored = await new Promise<CatalogArtwork<Subtheme>[] | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(storageKey);
      req.onsuccess = () => resolve(req.result as CatalogArtwork<Subtheme>[] | undefined);
      req.onerror = () => reject(req.error);
    });
    db.close();

    if (Array.isArray(stored) && stored.length > 0) {
      return stored;
    }
  } catch {
    // Segue para migração ou fallback caso IndexedDB não esteja disponível
  }

  // Migração transparente de dados antigos que possam existir no localStorage
  try {
    const legacy = localStorage.getItem(storageKey);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (Array.isArray(parsed) && parsed.length > 0) {
        await saveCatalogToStorage(storageKey, parsed);
        localStorage.removeItem(storageKey);
        return parsed as CatalogArtwork<Subtheme>[];
      }
    }
  } catch {
    // Ignora caso localStorage esteja indisponível ou corrompido
  }

  return fallbackItems;
}

export const CATALOG_UPDATED_EVENT = 'casa_dos_quadros_catalog_updated';

function emitCatalogUpdated(storageKey: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CATALOG_UPDATED_EVENT, { detail: { storageKey } }));
  }
}

export async function saveCatalogToStorage<Subtheme extends string>(
  storageKey: string,
  items: CatalogArtwork<Subtheme>[]
): Promise<void> {
  try {
    const db = await openCatalogDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(items, storageKey);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Fallback silencioso apenas se IndexedDB falhar
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      // Mantém em memória sem travar a aplicação
    }
  }
  emitCatalogUpdated(storageKey);
}

export async function clearCatalogFromStorage(storageKey: string): Promise<void> {
  try {
    localStorage.removeItem(storageKey);
  } catch {
    // Ignora
  }

  try {
    const db = await openCatalogDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(storageKey);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Ignora
  }
  emitCatalogUpdated(storageKey);
}
