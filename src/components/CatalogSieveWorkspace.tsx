import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Image as ImageIcon,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { ADMIN_CATALOG_CATEGORIES } from '../data/catalogRegistry';
import { CatalogArtwork } from '../data/catalogTypes';
import { CollectionTheme, HOME_THEME } from '../data/collections';
import {
  CATALOG_UPDATED_EVENT,
  clearCatalogFromStorage,
  loadCatalogFromStorage,
  saveCatalogToStorage,
} from '../utils/catalogStorage';

type StatusFilter = 'all' | 'visible' | 'featured' | 'hidden';
type PendingBulkAction = 'delete' | 'hide' | null;

const ITEMS_PER_PAGE = 60;

interface CatalogSieveWorkspaceProps {
  theme?: CollectionTheme;
  initialCategoryId?: string;
  onClose?: () => void;
  isModal?: boolean;
}

export function CatalogSieveWorkspace({
  theme = HOME_THEME,
  initialCategoryId,
  onClose,
  isModal = false,
}: CatalogSieveWorkspaceProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    initialCategoryId || ADMIN_CATALOG_CATEGORIES[0].id
  );
  const [catalogMap, setCatalogMap] = useState<Record<string, CatalogArtwork[]>>(() => {
    const initial: Record<string, CatalogArtwork[]> = {};
    for (const cat of ADMIN_CATALOG_CATEGORIES) {
      initial[cat.id] = cat.initialArtworks;
    }
    return initial;
  });
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [pendingBulkAction, setPendingBulkAction] = useState<PendingBulkAction>(null);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);
  const [previewArtwork, setPreviewArtwork] = useState<CatalogArtwork | null>(null);

  useEffect(() => {
    if (initialCategoryId) {
      setActiveCategoryId(initialCategoryId);
    }
  }, [initialCategoryId]);

  const loadAllCategories = useCallback(async () => {
    const entries = await Promise.all(
      ADMIN_CATALOG_CATEGORIES.map(async (cat) => {
        const loaded = await loadCatalogFromStorage(cat.storageKey, cat.initialArtworks);
        return [cat.id, loaded] as const;
      })
    );
    const nextMap: Record<string, CatalogArtwork[]> = {};
    for (const [id, items] of entries) {
      nextMap[id] = items;
    }
    setCatalogMap(nextMap);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    void loadAllCategories();
  }, [loadAllCategories]);

  useEffect(() => {
    const handleExternalUpdate = (ev: Event) => {
      const customEv = ev as CustomEvent<{ storageKey?: string }>;
      const updatedKey = customEv.detail?.storageKey;
      if (!updatedKey) return;
      const cat = ADMIN_CATALOG_CATEGORIES.find((c) => c.storageKey === updatedKey);
      if (!cat) return;
      void loadCatalogFromStorage(cat.storageKey, cat.initialArtworks).then((loaded) => {
        setCatalogMap((prev) => ({ ...prev, [cat.id]: loaded }));
      });
    };
    window.addEventListener(CATALOG_UPDATED_EVENT, handleExternalUpdate);
    return () => window.removeEventListener(CATALOG_UPDATED_EVENT, handleExternalUpdate);
  }, []);

  useEffect(() => {
    setSelectedIds(new Set());
    setPendingBulkAction(null);
    setCurrentPage(1);
    setStatusFilter('all');
    setSearchQuery('');
  }, [activeCategoryId]);

  useEffect(() => {
    if (!feedbackToast) return;
    const timer = window.setTimeout(() => setFeedbackToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [feedbackToast]);

  useEffect(() => {
    if (!isModal && !previewArtwork) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (previewArtwork) {
          setPreviewArtwork(null);
        } else if (onClose) {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isModal, previewArtwork, onClose]);

  const activeCategory =
    ADMIN_CATALOG_CATEGORIES.find((c) => c.id === activeCategoryId) ??
    ADMIN_CATALOG_CATEGORIES[0];

  const activeItems = catalogMap[activeCategory.id] ?? [];

  const updateCategoryItems = (
    categoryId: string,
    updater: (prev: CatalogArtwork[]) => CatalogArtwork[]
  ) => {
    const targetCategory = ADMIN_CATALOG_CATEGORIES.find((c) => c.id === categoryId);
    if (!targetCategory) return;

    setCatalogMap((prev) => {
      const current = prev[categoryId] ?? [];
      const next = updater(current);
      void saveCatalogToStorage(targetCategory.storageKey, next);
      return { ...prev, [categoryId]: next };
    });
  };

  // Ação 1: Destacar (estrela) -> joga o quadro para o topo da categoria
  const handleToggleFeatured = (artwork: CatalogArtwork) => {
    const nextFeatured = !artwork.featured;
    updateCategoryItems(activeCategory.id, (items) => {
      if (nextFeatured) {
        const promoted: CatalogArtwork = { ...artwork, featured: true, hidden: false };
        const rest = items.filter((item) => item.id !== artwork.id);
        return [promoted, ...rest];
      }
      return items.map((item) =>
        item.id === artwork.id ? { ...item, featured: false } : item
      );
    });
    setFeedbackToast(
      nextFeatured
        ? `"${artwork.code}" destacado e movido para o topo de ${activeCategory.label}.`
        : `Destaque removido de "${artwork.code}".`
    );
  };

  // Ação 2: Ocultar / Reexibir (olho) -> tira da vitrine mantendo salvo
  const handleToggleHidden = (artwork: CatalogArtwork) => {
    const nextHidden = !artwork.hidden;
    updateCategoryItems(activeCategory.id, (items) =>
      items.map((item) =>
        item.id === artwork.id
          ? {
              ...item,
              hidden: nextHidden,
              featured: nextHidden ? false : item.featured,
            }
          : item
      )
    );
    setFeedbackToast(
      nextHidden
        ? `"${artwork.code}" ocultado da vitrine (mantido salvo no painel).`
        : `"${artwork.code}" visível novamente na vitrine.`
    );
  };

  // Ação 3: Excluir (lixeira) -> apaga definitivamente sem recarregar
  const handleDeleteOne = (artwork: CatalogArtwork) => {
    updateCategoryItems(activeCategory.id, (items) =>
      items.filter((item) => item.id !== artwork.id)
    );
    setSelectedIds((prev) => {
      if (!prev.has(artwork.id)) return prev;
      const next = new Set(prev);
      next.delete(artwork.id);
      return next;
    });
    setFeedbackToast(`"${artwork.code}" excluído definitivamente.`);
  };

  // Seleção em massa: checkbox individual
  const toggleSelectId = (id: string) => {
    setPendingBulkAction(null);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Confirmação simples das ações em massa
  const handleConfirmBulkAction = () => {
    if (!pendingBulkAction || selectedIds.size === 0) return;
    const count = selectedIds.size;
    const idSet = new Set(selectedIds);

    if (pendingBulkAction === 'delete') {
      updateCategoryItems(activeCategory.id, (items) =>
        items.filter((item) => !idSet.has(item.id))
      );
      setFeedbackToast(
        `${count} ${count === 1 ? 'quadro excluído' : 'quadros excluídos'} definitivamente.`
      );
    } else if (pendingBulkAction === 'hide') {
      updateCategoryItems(activeCategory.id, (items) =>
        items.map((item) =>
          idSet.has(item.id) ? { ...item, hidden: true, featured: false } : item
        )
      );
      setFeedbackToast(
        `${count} ${count === 1 ? 'quadro ocultado' : 'quadros ocultados'} da vitrine.`
      );
    }

    setSelectedIds(new Set());
    setPendingBulkAction(null);
  };

  const handleRestoreCategoryDefaults = async () => {
    await clearCatalogFromStorage(activeCategory.storageKey);
    setCatalogMap((prev) => ({
      ...prev,
      [activeCategory.id]: activeCategory.initialArtworks,
    }));
    setSelectedIds(new Set());
    setPendingBulkAction(null);
    setFeedbackToast(`Catálogo original de ${activeCategory.label} restaurado.`);
  };

  const counts = useMemo(() => {
    const total = activeItems.length;
    const hidden = activeItems.filter((i) => i.hidden).length;
    const featured = activeItems.filter((i) => i.featured && !i.hidden).length;
    const visible = total - hidden;
    return { total, visible, featured, hidden };
  }, [activeItems]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeItems.filter((item) => {
      if (statusFilter === 'visible' && item.hidden) return false;
      if (statusFilter === 'hidden' && !item.hidden) return false;
      if (statusFilter === 'featured' && (!item.featured || item.hidden)) return false;

      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.subtheme.toLowerCase().includes(q)
      );
    });
  }, [activeItems, statusFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredItems.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredItems, safePage]);

  const allPageSelected =
    paginatedItems.length > 0 && paginatedItems.every((item) => selectedIds.has(item.id));

  const handleToggleSelectPage = () => {
    setPendingBulkAction(null);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allPageSelected) {
        for (const item of paginatedItems) {
          next.delete(item.id);
        }
      } else {
        for (const item of paginatedItems) {
          next.add(item.id);
        }
      }
      return next;
    });
  };

  return (
    <div
      className="flex flex-col"
      style={{
        backgroundColor: theme.pageBg,
        color: theme.textPrimary,
      }}
    >
      {/* Cabeçalho do Modo Peneira */}
      <div
        className="px-4 py-4 sm:px-6"
        style={{
          backgroundColor: theme.surfaceBg,
          borderBottom: `1px solid ${theme.borderSubtle}`,
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div>
            <p
              className="text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: theme.accentHex }}
            >
              Curadoria e Limpeza Rápida · Modo Peneira
            </p>
            <h2 className="mt-0.5 font-display text-xl font-semibold sm:text-2xl">
              Gerenciar Catálogo por Categoria
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleRestoreCategoryDefaults()}
              title="Restaurar todos os quadros originais desta categoria"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-85"
              style={{
                backgroundColor: theme.cardBg,
                color: theme.textMuted,
                border: `1px solid ${theme.borderSubtle}`,
              }}
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Restaurar {activeCategory.label}</span>
            </button>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar Modo Peneira"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: theme.buttonBg,
                  color: theme.buttonText,
                }}
              >
                <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Fechar Peneira</span>
              </button>
            )}
          </div>
        </div>

        {/* Filtro por Categoria com contador total de fotos */}
        <div
          className="mx-auto mt-4 flex max-w-7xl flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filtrar categoria no Modo Peneira"
        >
          {ADMIN_CATALOG_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategory.id;
            const totalCount = (catalogMap[cat.id] ?? []).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategoryId(cat.id)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: isActive ? theme.pillActiveBg : theme.cardBg,
                  color: isActive ? theme.pillActiveText : theme.textPrimary,
                  border: `1px solid ${isActive ? theme.pillActiveBg : theme.borderSubtle}`,
                }}
              >
                <span>{cat.label}</span>
                <span
                  className="tabular-nums opacity-80"
                  aria-label={`${totalCount} fotos`}
                >
                  ({totalCount})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Barra de Status, Busca e Seleção da Página */}
      <div
        className="px-4 py-3 sm:px-6"
        style={{
          backgroundColor: theme.cardBg,
          borderBottom: `1px solid ${theme.borderSubtle}`,
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Filtro rápido de status */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `Todas (${counts.total})` },
                { id: 'visible', label: `Na vitrine (${counts.visible})` },
                { id: 'featured', label: `Destacadas (${counts.featured})` },
                { id: 'hidden', label: `Ocultas (${counts.hidden})` },
              ] as const
            ).map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setStatusFilter(tab.id);
                    setCurrentPage(1);
                  }}
                  className="h-8 rounded-lg px-2.5 text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? theme.surfaceBg : 'transparent',
                    color: active ? theme.textPrimary : theme.textMuted,
                    border: `1px solid ${active ? theme.accentHex : theme.borderSubtle}`,
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Busca + Selecionar página */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                style={{ color: theme.textMuted }}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Buscar código ou título..."
                aria-label="Buscar quadros por código ou título"
                className="h-8 w-full rounded-lg pl-8 pr-3 text-xs outline-none"
                style={{
                  backgroundColor: theme.surfaceBg,
                  color: theme.textPrimary,
                  border: `1px solid ${theme.borderSubtle}`,
                }}
              />
            </div>

            {paginatedItems.length > 0 && (
              <button
                type="button"
                onClick={handleToggleSelectPage}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: allPageSelected ? theme.pillActiveBg : theme.surfaceBg,
                  color: allPageSelected ? theme.pillActiveText : theme.textPrimary,
                  border: `1px solid ${theme.borderSubtle}`,
                }}
              >
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {allPageSelected
                    ? 'Desmarcar página'
                    : `Selecionar página (${paginatedItems.length})`}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Feedback imediato das ações */}
      {feedbackToast && (
        <div className="mx-auto mt-3 w-full max-w-7xl px-4 sm:px-6">
          <div
            role="status"
            aria-live="polite"
            className="flex items-center justify-between gap-2 rounded-lg px-3.5 py-2 text-xs font-medium"
            style={{
              backgroundColor: 'rgba(31, 122, 77, 0.12)',
              color: theme.isDark ? '#86EFAC' : '#166534',
              border: '1px solid rgba(31, 122, 77, 0.28)',
            }}
          >
            <span>{feedbackToast}</span>
            <button
              type="button"
              onClick={() => setFeedbackToast(null)}
              aria-label="Fechar aviso"
              className="cursor-pointer opacity-75 hover:opacity-100"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Grade Compacta do Modo Peneira */}
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 pb-28 sm:px-6">
        {isLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[3/4] animate-pulse rounded-xl"
                style={{ backgroundColor: theme.surfaceBg }}
              />
            ))}
          </div>
        ) : paginatedItems.length === 0 ? (
          <div
            className="rounded-xl p-10 text-center"
            style={{
              backgroundColor: theme.surfaceBg,
              border: `1px solid ${theme.borderSubtle}`,
            }}
          >
            <p className="text-sm font-semibold">
              Nenhum quadro encontrado neste filtro em {activeCategory.label}.
            </p>
            <p className="mt-1 text-xs" style={{ color: theme.textMuted }}>
              Altere o filtro acima ou limpe a busca para visualizar os demais quadros.
            </p>
          </div>
        ) : (
          <>
            {/* Paginação superior quando houver mais de 60 fotos */}
            {totalPages > 1 && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="tabular-nums" style={{ color: theme.textMuted }}>
                  Mostrando {(safePage - 1) * ITEMS_PER_PAGE + 1}–
                  {Math.min(safePage * ITEMS_PER_PAGE, filteredItems.length)} de{' '}
                  {filteredItems.length} quadros
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="inline-flex h-8 items-center gap-1 rounded-lg px-2.5 font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: theme.surfaceBg,
                      border: `1px solid ${theme.borderSubtle}`,
                    }}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Anterior</span>
                  </button>
                  <span className="px-2 font-semibold tabular-nums">
                    {safePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex h-8 items-center gap-1 rounded-lg px-2.5 font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: theme.surfaceBg,
                      border: `1px solid ${theme.borderSubtle}`,
                    }}
                  >
                    <span>Próxima</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {paginatedItems.map((artwork) => {
                const isSelected = selectedIds.has(artwork.id);
                const isFeatured = Boolean(artwork.featured);
                const isHidden = Boolean(artwork.hidden);

                return (
                  <article
                    key={artwork.id}
                    className="group relative flex flex-col justify-between rounded-xl p-2 transition-colors"
                    style={{
                      backgroundColor: theme.cardBg,
                      border: isSelected
                        ? `2px solid ${theme.accentHex}`
                        : isFeatured
                        ? `1.5px solid #D97706`
                        : `1px solid ${theme.borderSubtle}`,
                      opacity: isHidden ? 0.65 : 1,
                    }}
                  >
                    {/* Área da imagem + Checkbox no canto */}
                    <div>
                      <div
                        className="relative aspect-square w-full overflow-hidden rounded-lg"
                        style={{
                          backgroundColor: '#F6F5F1',
                          border: `1px solid ${theme.borderSubtle}`,
                        }}
                      >
                        {/* Caixinha de seleção no canto superior esquerdo */}
                        <label
                          className="absolute left-1.5 top-1.5 z-10 inline-flex h-7 w-7 items-center justify-center rounded-md shadow-sm cursor-pointer"
                          style={{
                            backgroundColor: isSelected
                              ? theme.accentHex
                              : 'rgba(255, 255, 255, 0.94)',
                            border: '1px solid rgba(0, 0, 0, 0.18)',
                          }}
                          title="Selecionar quadro"
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelectId(artwork.id)}
                            aria-label={`Selecionar ${artwork.title} (${artwork.code})`}
                            className="h-4 w-4 cursor-pointer accent-amber-600"
                          />
                        </label>

                        <button
                          type="button"
                          onClick={() => setPreviewArtwork(artwork)}
                          aria-label={`Ampliar ${artwork.title}`}
                          className="flex h-full w-full items-center justify-center p-1.5 cursor-zoom-in"
                        >
                          {artwork.imageUrl ? (
                            <img
                              src={artwork.imageUrl}
                              alt={artwork.title}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center text-center p-2 text-stone-500">
                              <ImageIcon className="h-6 w-6 opacity-60" aria-hidden="true" />
                              <span className="mt-1 text-[10px] font-medium tabular-nums">
                                {artwork.code}
                              </span>
                            </div>
                          )}
                        </button>
                      </div>

                      {/* Metadados limpos (sem pílulas) */}
                      <div
                        className="mt-2 flex items-center justify-between gap-1 text-[10px] font-medium"
                        style={{ color: theme.textMuted }}
                      >
                        <span className="truncate tabular-nums">
                          {artwork.code} · {artwork.subtheme}
                        </span>
                      </div>

                      {(isFeatured || isHidden) && (
                        <div className="mt-0.5 flex items-center gap-2 text-[10px] font-semibold">
                          {isFeatured && !isHidden && (
                            <span className="inline-flex items-center gap-1 text-amber-600">
                              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                              Topo da categoria
                            </span>
                          )}
                          {isHidden && (
                            <span className="inline-flex items-center gap-1 text-stone-500">
                              <EyeOff className="h-2.5 w-2.5" aria-hidden="true" />
                              Oculto da vitrine
                            </span>
                          )}
                        </div>
                      )}

                      <h3
                        className="mt-1 text-xs font-semibold leading-snug line-clamp-2"
                        style={{ color: theme.textPrimary }}
                        title={artwork.title}
                      >
                        {artwork.title}
                      </h3>
                    </div>

                    {/* 3 Botões Rápidos em 1 clique: Destacar, Ocultar, Excluir */}
                    <div
                      className="mt-2 grid grid-cols-3 gap-1 pt-2"
                      style={{ borderTop: `1px solid ${theme.borderSubtle}` }}
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(artwork)}
                        title={
                          isFeatured
                            ? 'Remover destaque'
                            : 'Destacar e jogar para o topo da categoria'
                        }
                        aria-label={
                          isFeatured
                            ? `Remover destaque de ${artwork.title}`
                            : `Destacar ${artwork.title}`
                        }
                        className="inline-flex h-8 flex-col items-center justify-center rounded-md px-1 text-[10px] font-semibold cursor-pointer transition-colors"
                        style={{
                          backgroundColor: isFeatured
                            ? 'rgba(217, 119, 6, 0.14)'
                            : theme.surfaceBg,
                          color: isFeatured ? '#B45309' : theme.textPrimary,
                        }}
                      >
                        <Star
                          className="h-3.5 w-3.5 shrink-0"
                          fill={isFeatured ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                        <span className="mt-0.5 leading-none">Destacar</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleHidden(artwork)}
                        title={
                          isHidden
                            ? 'Voltar quadro para a vitrine'
                            : 'Ocultar da vitrine (mantém salvo)'
                        }
                        aria-label={
                          isHidden
                            ? `Exibir ${artwork.title} na vitrine`
                            : `Ocultar ${artwork.title} da vitrine`
                        }
                        className="inline-flex h-8 flex-col items-center justify-center rounded-md px-1 text-[10px] font-semibold cursor-pointer transition-colors"
                        style={{
                          backgroundColor: isHidden
                            ? 'rgba(71, 85, 105, 0.16)'
                            : theme.surfaceBg,
                          color: theme.textPrimary,
                        }}
                      >
                        {isHidden ? (
                          <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span className="mt-0.5 leading-none">
                          {isHidden ? 'Exibir' : 'Ocultar'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteOne(artwork)}
                        title="Excluir definitivamente"
                        aria-label={`Excluir ${artwork.title} definitivamente`}
                        className="inline-flex h-8 flex-col items-center justify-center rounded-md px-1 text-[10px] font-semibold cursor-pointer transition-colors hover:bg-red-600/15"
                        style={{
                          backgroundColor: theme.surfaceBg,
                          color: '#DC2626',
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="mt-0.5 leading-none">Excluir</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Paginação inferior */}
            {totalPages > 1 && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex h-9 items-center gap-1 rounded-lg px-3 font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: theme.surfaceBg,
                    border: `1px solid ${theme.borderSubtle}`,
                  }}
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Anterior</span>
                </button>
                <span className="px-3 font-semibold tabular-nums">
                  Página {safePage} de {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex h-9 items-center gap-1 rounded-lg px-3 font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: theme.surfaceBg,
                    border: `1px solid ${theme.borderSubtle}`,
                  }}
                >
                  <span>Próxima</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Barra flutuante no rodapé para ações em massa */}
      {selectedIds.size > 0 && (
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
          <div
            role="region"
            aria-label="Ações em massa para quadros selecionados"
            className="pointer-events-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 shadow-2xl"
            style={{
              backgroundColor: '#18181B',
              color: '#FAFAFA',
              border: '1px solid rgba(255, 255, 255, 0.16)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold tabular-nums sm:text-sm">
                {selectedIds.size}{' '}
                {selectedIds.size === 1 ? 'foto selecionada' : 'fotos selecionadas'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedIds(new Set());
                  setPendingBulkAction(null);
                }}
                className="text-xs underline underline-offset-2 opacity-75 hover:opacity-100 cursor-pointer"
              >
                Limpar
              </button>
            </div>

            {pendingBulkAction ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-amber-300">
                  {pendingBulkAction === 'delete'
                    ? `Excluir definitivamente ${selectedIds.size} ${
                        selectedIds.size === 1 ? 'foto' : 'fotos'
                      }?`
                    : `Ocultar ${selectedIds.size} ${
                        selectedIds.size === 1 ? 'foto' : 'fotos'
                      } da vitrine?`}
                </span>
                <button
                  type="button"
                  onClick={handleConfirmBulkAction}
                  className="inline-flex h-9 items-center justify-center rounded-lg px-3.5 text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor:
                      pendingBulkAction === 'delete' ? '#DC2626' : '#B45309',
                  }}
                >
                  Confirmar
                </button>
                <button
                  type="button"
                  onClick={() => setPendingBulkAction(null)}
                  className="inline-flex h-9 items-center justify-center rounded-lg px-3 text-xs font-semibold bg-white/10 hover:bg-white/20 cursor-pointer whitespace-nowrap"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPendingBulkAction('hide')}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-white/12 px-3.5 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer whitespace-nowrap"
                >
                  <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Ocultar Selecionados</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPendingBulkAction('delete')}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: '#DC2626' }}
                >
                  <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Excluir Selecionados</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Visualização rápida ampliada ao clicar na foto */}
      {previewArtwork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Pré-visualização de ${previewArtwork.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewArtwork(null);
          }}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl p-4 shadow-2xl"
            style={{
              backgroundColor: theme.cardBg,
              color: theme.textPrimary,
              border: `1px solid ${theme.borderSubtle}`,
            }}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p
                  className="text-xs font-semibold uppercase tracking-wider tabular-nums"
                  style={{ color: theme.accentHex }}
                >
                  {previewArtwork.code} · {previewArtwork.subtheme}
                </p>
                <h3 className="truncate font-display text-base font-semibold">
                  {previewArtwork.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewArtwork(null)}
                aria-label="Fechar pré-visualização"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg cursor-pointer"
                style={{ backgroundColor: theme.surfaceBg }}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div
              className="flex max-h-[68vh] items-center justify-center rounded-xl p-3"
              style={{ backgroundColor: '#F6F5F1' }}
            >
              {previewArtwork.imageUrl ? (
                <img
                  src={previewArtwork.imageUrl}
                  alt={previewArtwork.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[62vh] w-auto max-w-full object-contain"
                />
              ) : (
                <div className="py-12 text-center text-xs text-stone-500">
                  Espaço reservado ({previewArtwork.code})
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
