import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { ADMIN_CATALOG_CATEGORIES } from '../data/catalogRegistry';

const ADMIN_STORAGE_KEY = 'casa_dos_quadros_admin_mode_v1';

interface AdminContextValue {
  isAdmin: boolean;
  isSieveOpen: boolean;
  activeSieveCategoryId: string;
  activateAdmin: () => void;
  deactivateAdmin: () => void;
  openSieve: (categoryId?: string) => void;
  closeSieve: () => void;
  setActiveSieveCategoryId: (categoryId: string) => void;
}

const AdminContext = createContext<AdminContextValue | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ADMIN_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [isSieveOpen, setIsSieveOpen] = useState(false);
  const [activeSieveCategoryId, setActiveSieveCategoryId] = useState<string>(
    ADMIN_CATALOG_CATEGORIES[0].id
  );

  useEffect(() => {
    try {
      if (isAdmin) {
        localStorage.setItem(ADMIN_STORAGE_KEY, 'true');
      } else {
        localStorage.removeItem(ADMIN_STORAGE_KEY);
      }
    } catch {
      // Ignora caso localStorage esteja indisponível
    }
  }, [isAdmin]);

  const activateAdmin = () => setIsAdmin(true);

  const deactivateAdmin = () => {
    setIsSieveOpen(false);
    setIsAdmin(false);
  };

  const openSieve = (categoryId?: string) => {
    if (categoryId) {
      setActiveSieveCategoryId(categoryId);
    }
    setIsSieveOpen(true);
  };

  const closeSieve = () => setIsSieveOpen(false);

  return (
    <AdminContext.Provider
      value={{
        isAdmin,
        isSieveOpen,
        activeSieveCategoryId,
        activateAdmin,
        deactivateAdmin,
        openSieve,
        closeSieve,
        setActiveSieveCategoryId,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin precisa estar dentro de AdminProvider');
  }
  return ctx;
}
