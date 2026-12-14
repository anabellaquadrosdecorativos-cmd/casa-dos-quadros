import { useEffect, useState } from 'react';
import { Check, ImagePlus, MessageCircle, Ruler, X } from 'lucide-react';
import {
  ArtworkItem,
  buildWhatsAppUrl,
  CLASSIC_FRAME_OPTIONS,
  CollectionConfig,
  FRAME_FINISHES,
  FrameFinish,
  LARGE_FORMAT_OPTIONS,
  ORDER_CHECKOUT_NOTICE,
} from '../data/collections';
import { INITIAL_PET_ARTWORKS } from '../data/catalogRegistry';
import { CATALOG_UPDATED_EVENT, loadCatalogFromStorage } from '../utils/catalogStorage';

interface ArtworkGalleryProps {
  collection: CollectionConfig;
  selectedSubtheme: string;
  onSelectSubtheme: (subtheme: string) => void;
}

interface OrderChoice {
  id: string;
  label: string;
  lineLabel: string;
  priceFormatted: string;
  detailNote: string;
}

const ALL_ORDER_CHOICES: OrderChoice[] = [
  ...LARGE_FORMAT_OPTIONS.map((item) => ({
    id: item.id,
    label: item.dimensions,
    lineLabel: 'Linha Grande Formato — Borda Infinita (Sem Moldura)',
    priceFormatted: item.priceFormatted,
    detailNote: 'Sem moldura, pronto para pendurar',
  })),
  ...CLASSIC_FRAME_OPTIONS.flatMap((item) => {
    const base: OrderChoice = {
      id: item.id,
      label: item.dimensions,
      lineLabel: 'Linha Clássica — Com Moldura + Acetato',
      priceFormatted: item.priceFormatted,
      detailNote: 'Moldura em madeira + proteção em acetato',
    };
    if (item.kitPriceFormatted) {
      return [
        base,
        {
          id: `${item.id}-kit`,
          label: `Kit 3 peças (${item.dimensions})`,
          lineLabel: 'Linha Clássica — Com Moldura + Acetato',
          priceFormatted: item.kitPriceFormatted,
          detailNote: 'Conjunto com 3 quadros emoldurados',
        },
      ];
    }
    return [base];
  }),
];

function CollectionMotifSvg({
  slug,
  accent,
  secondary,
  isDark,
}: {
  slug: string;
  accent: string;
  secondary: string;
  isDark: boolean;
}) {
  const strokeColor = isDark ? '#E4E4E7' : '#2D2D2D';

  switch (slug) {
    case 'motores':
      return (
        <svg viewBox="0 0 120 80" className="h-16 w-24 opacity-80" fill="none" aria-hidden="true">
          <path
            d="M14 54 H106 M22 54 C26 38 42 30 62 30 C78 30 92 38 98 54"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="34" cy="54" r="9" stroke={accent} strokeWidth="2.2" />
          <circle cx="86" cy="54" r="9" stroke={accent} strokeWidth="2.2" />
          <path d="M44 33 L58 22 H78 L88 33" stroke={secondary} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'zen':
      return (
        <svg viewBox="0 0 100 100" className="h-16 w-16 opacity-80" fill="none" aria-hidden="true">
          <circle cx="50" cy="50" r="32" stroke={accent} strokeWidth="1.6" />
          <circle cx="50" cy="50" r="18" stroke={secondary} strokeWidth="1.4" strokeDasharray="3 3" />
          <path
            d="M50 20 C58 34 58 46 50 56 C42 46 42 34 50 20 Z"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <path
            d="M28 56 C38 48 46 52 50 62 C54 52 62 48 72 56"
            stroke={accent}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'fe':
      return (
        <svg viewBox="0 0 100 100" className="h-16 w-16 opacity-85" fill="none" aria-hidden="true">
          <path d="M50 18 V82 M32 38 H68" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="50" cy="38" r="22" stroke={secondary} strokeWidth="1.2" strokeDasharray="2 4" />
        </svg>
      );
    case 'poprock':
      return (
        <svg viewBox="0 0 100 100" className="h-16 w-16 opacity-85" fill="none" aria-hidden="true">
          <polygon points="50,14 62,38 88,42 68,60 73,86 50,74 27,86 32,60 12,42 38,38" stroke={accent} strokeWidth="2" />
          <circle cx="50" cy="52" r="10" stroke={secondary} strokeWidth="2" />
        </svg>
      );
    case 'pet':
      return (
        <svg viewBox="0 0 100 100" className="h-16 w-16 opacity-80" fill="none" aria-hidden="true">
          <ellipse cx="50" cy="60" rx="18" ry="14" stroke={accent} strokeWidth="1.8" />
          <circle cx="30" cy="38" r="6" stroke={secondary} strokeWidth="1.8" />
          <circle cx="44" cy="28" r="6" stroke={secondary} strokeWidth="1.8" />
          <circle cx="58" cy="28" r="6" stroke={secondary} strokeWidth="1.8" />
          <circle cx="72" cy="38" r="6" stroke={secondary} strokeWidth="1.8" />
        </svg>
      );
    case 'personalizados':
      return (
        <svg viewBox="0 0 100 100" className="h-16 w-16 opacity-80" fill="none" aria-hidden="true">
          <rect x="24" y="20" width="52" height="60" rx="2" stroke={accent} strokeWidth="1.8" />
          <path d="M32 66 L44 50 L54 60 L62 52 L70 66" stroke={secondary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="40" cy="36" r="5" stroke={accent} strokeWidth="1.6" />
        </svg>
      );
    case 'empresas':
      return (
        <svg viewBox="0 0 100 100" className="h-16 w-16 opacity-80" fill="none" aria-hidden="true">
          <rect x="20" y="20" width="26" height="60" stroke={accent} strokeWidth="1.8" />
          <rect x="54" y="34" width="26" height="46" stroke={secondary} strokeWidth="1.8" />
          <line x1="20" y1="42" x2="80" y2="42" stroke={strokeColor} strokeWidth="1.2" opacity="0.4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 100 100" className="h-16 w-16 opacity-80" fill="none" aria-hidden="true">
          <path d="M24 72 C34 48 48 32 72 24" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="42" cy="48" rx="9" ry="16" transform="rotate(-25 42 48)" stroke={accent} strokeWidth="1.6" />
          <circle cx="64" cy="64" r="14" stroke={secondary} strokeWidth="1.6" />
        </svg>
      );
  }
}

function SizePickerModal({
  artwork,
  collection,
  activeFrame,
  onClose,
}: {
  artwork: ArtworkItem;
  collection: CollectionConfig;
  activeFrame: FrameFinish;
  onClose: () => void;
}) {
  const [selectedChoice, setSelectedChoice] = useState<OrderChoice>(ALL_ORDER_CHOICES[0]);
  const { theme } = collection;

  const isLargeFormat = selectedChoice.lineLabel.includes('Borda Infinita');
  const finishText = isLargeFormat
    ? 'Borda Infinita (Sem Moldura)'
    : `Moldura ${activeFrame} + Acetato`;

  const whatsappMessage = `Olá! Gostaria de encomendar a arte "${artwork.title}" (Código ${artwork.slotCode}) da ${collection.title}, medida ${selectedChoice.label} (${selectedChoice.priceFormatted}) — acabamento: ${finishText}.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Escolher tamanho para ${artwork.title}`}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl shadow-2xl"
        style={{
          backgroundColor: theme.cardBg,
          color: theme.textPrimary,
          border: `1px solid ${theme.borderSubtle}`,
        }}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between gap-4 px-5 py-4"
          style={{ borderBottom: `1px solid ${theme.borderSubtle}` }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: theme.accentHex }}>
              {artwork.subtheme} · {artwork.slotCode}
            </p>
            <h3 className="mt-0.5 font-display text-xl font-semibold">
              {artwork.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar seleção de tamanho"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg cursor-pointer transition-opacity hover:opacity-75"
            style={{ backgroundColor: theme.surfaceBg, color: theme.textPrimary }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Opções de medidas */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: theme.accentHex }}>
              Linha Grande Formato — Borda Infinita (Sem Moldura)
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ALL_ORDER_CHOICES.filter((c) => c.lineLabel.includes('Borda Infinita')).map((choice) => {
                const active = selectedChoice.id === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => setSelectedChoice(choice)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-3 text-left transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? theme.surfaceBg : 'transparent',
                      border: `1.5px solid ${active ? theme.accentHex : theme.borderSubtle}`,
                    }}
                  >
                    <div>
                      <span className="block text-sm font-semibold tabular-nums">{choice.label}</span>
                      <span className="block text-[11px]" style={{ color: theme.textMuted }}>
                        {choice.detailNote}
                      </span>
                    </div>
                    <span className="text-sm font-bold tabular-nums">{choice.priceFormatted}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: theme.accentHex }}>
              Linha Clássica — Com Moldura ({activeFrame}) + Acetato
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2">
              {ALL_ORDER_CHOICES.filter((c) => c.lineLabel.includes('Clássica')).map((choice) => {
                const active = selectedChoice.id === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => setSelectedChoice(choice)}
                    className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? theme.surfaceBg : 'transparent',
                      border: `1.5px solid ${active ? theme.accentHex : theme.borderSubtle}`,
                    }}
                  >
                    <div>
                      <span className="block text-sm font-semibold tabular-nums">{choice.label}</span>
                      <span className="block text-[11px]" style={{ color: theme.textMuted }}>
                        {choice.detailNote}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-sm font-bold tabular-nums">{choice.priceFormatted}</span>
                      {active && (
                        <Check className="h-4 w-4" style={{ color: theme.accentHex }} aria-hidden="true" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Rodapé do Modal com botão de compra + aviso discreto abaixo */}
        <div
          className="px-5 py-4 space-y-3"
          style={{
            backgroundColor: theme.surfaceBg,
            borderTop: `1px solid ${theme.borderSubtle}`,
          }}
        >
          <div className="flex items-center justify-between text-sm">
            <span style={{ color: theme.textMuted }}>
              Selecionado: <strong style={{ color: theme.textPrimary }}>{selectedChoice.label}</strong>
            </span>
            <span className="text-lg font-bold tabular-nums">{selectedChoice.priceFormatted}</span>
          </div>

          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold whitespace-nowrap transition-transform duration-150 active:scale-[0.98]"
            style={{
              backgroundColor: theme.buttonBg,
              color: theme.buttonText,
            }}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Encomendar no WhatsApp</span>
          </a>

          <p className="text-[11px] leading-relaxed" style={{ color: theme.textMuted }}>
            {ORDER_CHECKOUT_NOTICE}
          </p>
        </div>
      </div>
    </div>
  );
}

function ArtworkCard({
  artwork,
  collection,
  globalFrame,
  onSelectArtwork,
}: {
  artwork: ArtworkItem;
  collection: CollectionConfig;
  globalFrame: FrameFinish;
  onSelectArtwork: (artwork: ArtworkItem) => void;
}) {
  const { theme } = collection;
  const activeFrameObj =
    FRAME_FINISHES.find((f) => f.name === globalFrame) ?? FRAME_FINISHES[0];

  const isHorizontal = artwork.orientation === 'horizontal';

  return (
    <article
      className="group flex flex-col justify-between rounded-xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
      style={{
        backgroundColor: theme.cardBg,
        border: `1px solid ${theme.borderSubtle}`,
      }}
    >
      <div>
        <div
          className="relative flex aspect-[4/4.3] w-full items-center justify-center rounded-lg p-6"
          style={{ backgroundColor: theme.frameBackdrop }}
        >
          <div
            className={`relative flex items-center justify-center transition-all duration-200 shadow-lg ${
              isHorizontal ? 'aspect-[4/3] w-full' : 'aspect-[3/4] h-full max-h-[250px]'
            }`}
            style={{
              backgroundColor: activeFrameObj.frameHex,
              padding: '10px',
              boxShadow: theme.isDark
                ? '0 16px 32px -10px rgba(0, 0, 0, 0.75)'
                : '0 14px 28px -10px rgba(20, 20, 20, 0.22)',
            }}
          >
            <div
              className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-3"
              style={{
                backgroundColor: theme.isDark ? '#1A1B20' : '#FCFBF8',
                border: `1px solid ${activeFrameObj.innerBevelHex}`,
              }}
            >
              {artwork.imageUrl ? (
                <img
                  src={artwork.imageUrl}
                  alt={artwork.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-center px-2">
                  <CollectionMotifSvg
                    slug={collection.slug}
                    accent={theme.accentHex}
                    secondary={theme.accentSecondaryHex}
                    isDark={theme.isDark}
                  />
                  <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium" style={{ color: theme.textMuted }}>
                    <ImagePlus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Espaço para foto · {artwork.slotCode}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div
          className="mt-4 flex items-center gap-2 text-xs font-medium"
          style={{ color: theme.textMuted }}
        >
          <span>{artwork.subtheme}</span>
          <span aria-hidden="true">·</span>
          <span>{isHorizontal ? 'Horizontal' : 'Vertical'}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{artwork.slotCode}</span>
        </div>

        <h3
          className="mt-1.5 font-display text-lg font-semibold leading-snug"
          style={{ color: theme.textPrimary }}
        >
          {artwork.title}
        </h3>
      </div>

      <div className="mt-4 pt-4" style={{ borderTop: `1px solid ${theme.borderSubtle}` }}>
        <div className="mb-3 flex items-baseline justify-between text-xs">
          <span style={{ color: theme.textMuted }}>A partir de</span>
          <span className="text-base font-bold tabular-nums" style={{ color: theme.textPrimary }}>
            R$ 49,90
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectArtwork(artwork)}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold whitespace-nowrap cursor-pointer transition-transform duration-150 active:scale-[0.98]"
          style={{
            backgroundColor: theme.buttonBg,
            color: theme.buttonText,
          }}
        >
          <Ruler className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Escolher Tamanho e Encomendar</span>
        </button>
      </div>
    </article>
  );
}

export function ArtworkGallery({
  collection,
  selectedSubtheme,
  onSelectSubtheme,
}: ArtworkGalleryProps) {
  const [globalFrame, setGlobalFrame] = useState<FrameFinish>(
    collection.artworks[0]?.defaultFrame ?? 'Preta Fosca'
  );
  const [activeArtwork, setActiveArtwork] = useState<ArtworkItem | null>(null);
  const [curatedPetItems, setCuratedPetItems] = useState<ArtworkItem[] | null>(null);
  const { theme } = collection;

  useEffect(() => {
    if (collection.slug !== 'pet') {
      setCuratedPetItems(null);
      return;
    }
    let active = true;
    const petStorageKey = 'casa_dos_quadros_pet_v1';
    const syncPet = () => {
      void loadCatalogFromStorage(petStorageKey, INITIAL_PET_ARTWORKS).then((loaded) => {
        if (!active) return;
        const origById = new Map(collection.artworks.map((a) => [a.id, a]));
        const visible: ArtworkItem[] = loaded
          .filter((item) => !item.hidden)
          .map((item) => {
            const orig = origById.get(item.id);
            return {
              id: item.id,
              slotCode: item.code,
              title: item.title,
              subtheme: item.subtheme,
              orientation: orig?.orientation ?? 'vertical',
              defaultFrame: item.defaultFrame,
              imageUrl: item.imageUrl || orig?.imageUrl,
            };
          });
        setCuratedPetItems(visible);
      });
    };

    syncPet();
    const onUpdated = (ev: Event) => {
      const customEv = ev as CustomEvent<{ storageKey?: string }>;
      if (!customEv.detail?.storageKey || customEv.detail.storageKey === petStorageKey) {
        syncPet();
      }
    };
    window.addEventListener(CATALOG_UPDATED_EVENT, onUpdated);
    return () => {
      active = false;
      window.removeEventListener(CATALOG_UPDATED_EVENT, onUpdated);
    };
  }, [collection.slug, collection.artworks]);

  const baseArtworks =
    collection.slug === 'pet' && curatedPetItems ? curatedPetItems : collection.artworks;

  const filteredArtworks =
    selectedSubtheme === 'Todos'
      ? baseArtworks
      : baseArtworks.filter((item) => item.subtheme === selectedSubtheme);

  return (
    <section id="galeria" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase" style={{ color: theme.accentHex }}>
              Subcategorias em destaque
            </p>
            <h2
              className="mt-1.5 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: theme.textPrimary }}
            >
              Galeria de Quadros
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium mr-1" style={{ color: theme.textMuted }}>
              Simular moldura:
            </span>
            {FRAME_FINISHES.map((finish) => {
              const active = globalFrame === finish.name;
              return (
                <button
                  key={finish.name}
                  type="button"
                  onClick={() => setGlobalFrame(finish.name)}
                  className="inline-flex h-9 items-center gap-2 rounded-lg px-3 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                  style={{
                    backgroundColor: active ? theme.cardBg : 'transparent',
                    color: theme.textPrimary,
                    border: `1px solid ${active ? theme.accentHex : theme.borderSubtle}`,
                  }}
                >
                  <span
                    className="h-3 w-3 rounded-sm shrink-0 border border-black/20"
                    style={{ backgroundColor: finish.frameHex }}
                    aria-hidden="true"
                  />
                  <span>{finish.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="mt-6 flex flex-wrap items-center gap-2 pb-6"
          style={{ borderBottom: `1px solid ${theme.borderSubtle}` }}
          role="tablist"
          aria-label="Filtrar por subcategoria"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSubtheme === 'Todos'}
            onClick={() => onSelectSubtheme('Todos')}
            className="h-10 rounded-lg px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 sm:text-sm"
            style={{
              backgroundColor: selectedSubtheme === 'Todos' ? theme.pillActiveBg : theme.surfaceBg,
              color: selectedSubtheme === 'Todos' ? theme.pillActiveText : theme.textPrimary,
            }}
          >
            Todos ({baseArtworks.length})
          </button>

          {collection.subthemes.map((sub) => {
            const active = selectedSubtheme === sub;
            return (
              <button
                key={sub}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectSubtheme(sub)}
                className="h-10 rounded-lg px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 sm:text-sm"
                style={{
                  backgroundColor: active ? theme.pillActiveBg : theme.surfaceBg,
                  color: active ? theme.pillActiveText : theme.textPrimary,
                }}
              >
                {sub}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredArtworks.map((artwork) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              collection={collection}
              globalFrame={globalFrame}
              onSelectArtwork={setActiveArtwork}
            />
          ))}
        </div>
      </div>

      {activeArtwork && (
        <SizePickerModal
          artwork={activeArtwork}
          collection={collection}
          activeFrame={globalFrame}
          onClose={() => setActiveArtwork(null)}
        />
      )}
    </section>
  );
}
