import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  EyeOff,
  LayoutGrid,
  LogOut,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { ADMIN_CATALOG_CATEGORIES } from '../data/catalogRegistry';
import { CatalogArtwork } from '../data/catalogTypes';
import { HOME_THEME } from '../data/collections';
import { useAdmin } from '../context/AdminContext';
import {
  CATALOG_UPDATED_EVENT,
  loadCatalogFromStorage,
} from '../utils/catalogStorage';
import { CatalogSieveWorkspace } from '../components/CatalogSieveWorkspace';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

interface CategoryStats {
  total: number;
  visible: number;
  featured: number;
  hidden: number;
}

export function AdminPage() {
  const theme = HOME_THEME;
  const navigate = useNavigate();
  const { activateAdmin, deactivateAdmin } = useAdmin();

  const [isSieveModeActive, setIsSieveModeActive] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    ADMIN_CATALOG_CATEGORIES[0].id
  );
  const [statsByCat, setStatsByCat] = useState<Record<string, CategoryStats>>({});

  useEffect(() => {
    activateAdmin();
  }, [activateAdmin]);

  const computeStats = useCallback(async () => {
    const entries = await Promise.all(
      ADMIN_CATALOG_CATEGORIES.map(async (cat) => {
        const items: CatalogArtwork[] = await loadCatalogFromStorage(
          cat.storageKey,
          cat.initialArtworks
        );
        const hidden = items.filter((i) => i.hidden).length;
        const featured = items.filter((i) => i.featured && !i.hidden).length;
        return [
          cat.id,
          {
            total: items.length,
            visible: items.length - hidden,
            featured,
            hidden,
          },
        ] as const;
      })
    );
    const map: Record<string, CategoryStats> = {};
    for (const [id, st] of entries) {
      map[id] = st;
    }
    setStatsByCat(map);
  }, []);

  useEffect(() => {
    void computeStats();
  }, [computeStats]);

  useEffect(() => {
    const onUpdated = () => {
      void computeStats();
    };
    window.addEventListener(CATALOG_UPDATED_EVENT, onUpdated);
    return () => window.removeEventListener(CATALOG_UPDATED_EVENT, onUpdated);
  }, [computeStats]);

  const totals = Object.values(statsByCat).reduce(
    (acc, item) => ({
      total: acc.total + item.total,
      visible: acc.visible + item.visible,
      featured: acc.featured + item.featured,
      hidden: acc.hidden + item.hidden,
    }),
    { total: 0, visible: 0, featured: 0, hidden: 0 }
  );

  const handleOpenSieveFor = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setIsSieveModeActive(true);
  };

  const handleExitAdmin = () => {
    deactivateAdmin();
    navigate('/');
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: theme.pageBg, color: theme.textPrimary }}
    >
      <Navbar theme={theme} collectionTitle="Painel Administrativo" />

      <main className="flex-1">
        {/* Cabeçalho do Painel Administrativo */}
        <section
          className="py-8 sm:py-10"
          style={{
            backgroundColor: theme.surfaceBg,
            borderBottom: `1px solid ${theme.borderSubtle}`,
          }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                    style={{ color: theme.accentHex }}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Voltar para a Loja</span>
                  </Link>
                  <span style={{ color: theme.textMuted }} aria-hidden="true">
                    ·
                  </span>
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: theme.textMuted }}
                  >
                    Área Administrativa
                  </span>
                </div>

                <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  Painel Administrativo · Curadoria de Catálogo
                </h1>
                <p className="mt-1.5 max-w-2xl text-sm" style={{ color: theme.textMuted }}>
                  Gerencie as fotos de todas as categorias, destaque os melhores quadros no topo da vitrine, oculte itens temporariamente ou faça limpeza rápida em lote.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsSieveModeActive((prev) => !prev)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 active:scale-[0.98]"
                  style={{
                    backgroundColor: theme.buttonBg,
                    color: theme.buttonText,
                  }}
                >
                  <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isSieveModeActive
                      ? 'Voltar ao Resumo do Painel'
                      : 'Modo Peneira / Gerenciar Catálogo'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleExitAdmin}
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-80 sm:text-sm"
                  style={{
                    backgroundColor: theme.cardBg,
                    color: theme.textPrimary,
                    border: `1px solid ${theme.borderSubtle}`,
                  }}
                >
                  <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Sair do Admin</span>
                </button>
              </div>
            </div>

            {/* Resumo numérico em 4 colunas */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div
                className="rounded-xl p-4"
                style={{
                  backgroundColor: theme.cardBg,
                  border: `1px solid ${theme.borderSubtle}`,
                }}
              >
                <p className="text-xs font-medium" style={{ color: theme.textMuted }}>
                  Total de quadros
                </p>
                <p className="mt-1 text-2xl font-bold tabular-nums">{totals.total}</p>
              </div>

              <div
                className="rounded-xl p-4"
                style={{
                  backgroundColor: theme.cardBg,
                  border: `1px solid ${theme.borderSubtle}`,
                }}
              >
                <p className="text-xs font-medium" style={{ color: theme.textMuted }}>
                  Visíveis na vitrine
                </p>
                <p className="mt-1 text-2xl font-bold tabular-nums">{totals.visible}</p>
              </div>

              <div
                className="rounded-xl p-4"
                style={{
                  backgroundColor: theme.cardBg,
                  border: `1px solid ${theme.borderSubtle}`,
                }}
              >
                <p className="text-xs font-medium" style={{ color: theme.textMuted }}>
                  Destacados no topo
                </p>
                <p className="mt-1 text-2xl font-bold tabular-nums text-amber-600">
                  {totals.featured}
                </p>
              </div>

              <div
                className="rounded-xl p-4"
                style={{
                  backgroundColor: theme.cardBg,
                  border: `1px solid ${theme.borderSubtle}`,
                }}
              >
                <p className="text-xs font-medium" style={{ color: theme.textMuted }}>
                  Ocultos da vitrine
                </p>
                <p className="mt-1 text-2xl font-bold tabular-nums">{totals.hidden}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Área Principal: Modo Peneira ativo ou Visão Geral das Categorias */}
        {isSieveModeActive ? (
          <CatalogSieveWorkspace
            theme={theme}
            initialCategoryId={selectedCategoryId}
            onClose={() => setIsSieveModeActive(false)}
          />
        ) : (
          <section className="py-8 sm:py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-xl font-semibold sm:text-2xl">
                    Categorias do Catálogo
                  </h2>
                  <p className="mt-1 text-sm" style={{ color: theme.textMuted }}>
                    Clique em uma categoria para abrir diretamente no Modo Peneira / Gerenciar Catálogo.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ADMIN_CATALOG_CATEGORIES.map((cat) => {
                  const st = statsByCat[cat.id] ?? {
                    total: cat.initialArtworks.length,
                    visible: cat.initialArtworks.length,
                    featured: 0,
                    hidden: 0,
                  };
                  return (
                    <div
                      key={cat.id}
                      className="flex flex-col justify-between rounded-xl p-5"
                      style={{
                        backgroundColor: theme.cardBg,
                        border: `1px solid ${theme.borderSubtle}`,
                      }}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display text-lg font-semibold">
                            {cat.label}
                          </h3>
                          <span
                            className="text-xs font-semibold tabular-nums"
                            style={{ color: theme.accentHex }}
                          >
                            {st.total} fotos
                          </span>
                        </div>

                        <div
                          className="mt-2.5 flex flex-wrap items-center gap-3 text-xs tabular-nums"
                          style={{ color: theme.textMuted }}
                        >
                          <span>{st.visible} na vitrine</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Sparkles className="h-3 w-3 text-amber-600" aria-hidden="true" />
                            {st.featured} destaques
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <EyeOff className="h-3 w-3" aria-hidden="true" />
                            {st.hidden} ocultos
                          </span>
                        </div>
                      </div>

                      <div
                        className="mt-4 flex items-center justify-between gap-2 pt-4"
                        style={{ borderTop: `1px solid ${theme.borderSubtle}` }}
                      >
                        <button
                          type="button"
                          onClick={() => handleOpenSieveFor(cat.id)}
                          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap cursor-pointer transition-opacity hover:opacity-90"
                          style={{
                            backgroundColor: theme.buttonBg,
                            color: theme.buttonText,
                          }}
                        >
                          <LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Abrir no Modo Peneira</span>
                        </button>

                        <Link
                          to={cat.route}
                          title={`Abrir página pública de ${cat.label}`}
                          aria-label={`Ver ${cat.label} na vitrine`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-opacity hover:opacity-80"
                          style={{
                            backgroundColor: theme.surfaceBg,
                            color: theme.textPrimary,
                            border: `1px solid ${theme.borderSubtle}`,
                          }}
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer theme={theme} />
    </div>
  );
}
