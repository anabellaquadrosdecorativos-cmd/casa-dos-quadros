import { Link, useLocation } from 'react-router-dom';
import { LogOut, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { getAdminCategoryByRoute } from '../data/catalogRegistry';
import { CollectionTheme, HOME_THEME } from '../data/collections';
import { CatalogSieveWorkspace } from './CatalogSieveWorkspace';

export function AdminQuickBar({ theme = HOME_THEME }: { theme?: CollectionTheme }) {
  const { pathname } = useLocation();
  const {
    isAdmin,
    isSieveOpen,
    activeSieveCategoryId,
    openSieve,
    closeSieve,
    deactivateAdmin,
  } = useAdmin();

  if (!isAdmin || pathname === '/admin') {
    return null;
  }

  const currentRouteCategory = getAdminCategoryByRoute(pathname);

  return (
    <>
      <div
        className="w-full px-3 py-2 text-xs"
        style={{
          backgroundColor: '#18181B',
          color: '#FAFAFA',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-1 sm:px-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
            <span className="font-semibold">Painel Administrativo Ativo</span>
            {currentRouteCategory && (
              <span className="hidden sm:inline text-zinc-400">
                · Editando {currentRouteCategory.label}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => openSieve(currentRouteCategory?.id)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-amber-500 px-3 text-xs font-semibold text-zinc-950 whitespace-nowrap shrink-0 cursor-pointer hover:bg-amber-400 transition-colors"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Modo Peneira / Gerenciar Catálogo</span>
            </button>

            <Link
              to="/admin"
              className="inline-flex h-8 items-center rounded-lg bg-white/10 px-3 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-white/20 transition-colors"
            >
              Ir para Painel Admin
            </Link>

            <button
              type="button"
              onClick={deactivateAdmin}
              title="Sair do modo administrativo"
              aria-label="Sair do modo administrativo"
              className="inline-flex h-8 items-center gap-1 rounded-lg bg-white/5 px-2.5 text-xs font-medium text-zinc-300 hover:bg-white/15 cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </div>

      {isSieveOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Modo Peneira - Curadoria e Limpeza Rápida"
          style={{ backgroundColor: theme.pageBg }}
        >
          <div className="sticky top-0 z-20 flex items-center justify-between bg-zinc-950 px-4 py-2 text-xs text-white sm:hidden">
            <span className="font-semibold">Modo Peneira / Gerenciar Catálogo</span>
            <button
              type="button"
              onClick={closeSieve}
              aria-label="Fechar"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <CatalogSieveWorkspace
            theme={theme}
            initialCategoryId={activeSieveCategoryId}
            onClose={closeSieve}
            isModal={true}
          />
        </div>
      )}
    </>
  );
}
