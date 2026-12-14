import { ChangeEvent, DragEvent, useEffect, useRef, useState } from 'react';
import {
  Check,
  CopyCheck,
  ImagePlus,
  Loader2,
  MessageCircle,
  Pencil,
  RotateCcw,
  ShoppingBag,
  Trash2,
  Upload,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CollectionTheme,
  FRAME_FINISHES,
  FrameFinish,
  ORDER_CHECKOUT_NOTICE,
} from '../data/collections';
import { CATALOG_SIZE_OPTIONS, CatalogArtwork } from '../data/catalogTypes';
import { useOrder } from '../context/OrderContext';
import {
  CATALOG_UPDATED_EVENT,
  clearCatalogFromStorage,
  loadCatalogFromStorage,
  saveCatalogToStorage,
} from '../utils/catalogStorage';
import {
  ACCEPTED_IMAGE_FORMATS,
  areImageSignaturesDuplicate,
  BulkUploadProgress,
  computeImageSignatureFromUrl,
  isValidImageFile,
  processBulkImageQueue,
  processUploadedImage,
} from '../utils/imageProcessor';

export interface CatalogGallerySectionProps<Subtheme extends string = string> {
  sectionId: string;
  storageKey: string;
  theme: CollectionTheme;
  initialArtworks: CatalogArtwork<Exclude<Subtheme, 'Todos'>>[];
  subthemes: readonly Subtheme[];
  eyebrow: string;
  heading: string;
  description: string;
  categoryLabel: string;
  codePrefix: string;
  whatsappItemNoun: string;
  defaultUploadedSubtheme: Exclude<Subtheme, 'Todos'>;
  defaultUploadedFrame: FrameFinish;
  defaultUploadedSizeId: string;
  uploadedTitlePrefix: string;
  titleEditPlaceholderLabel: string;
  compactHeader?: boolean;
}

interface DuplicateGroup<Subtheme extends string = string> {
  original: CatalogArtwork<Subtheme>;
  duplicates: CatalogArtwork<Subtheme>[];
}

function formatCountNoun(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

async function computeMissingSignatures<Subtheme extends string>(
  items: CatalogArtwork<Subtheme>[]
): Promise<CatalogArtwork<Subtheme>[]> {
  const missingIndices: number[] = [];
  for (let i = 0; i < items.length; i++) {
    if (!items[i].signature) {
      missingIndices.push(i);
    }
  }
  if (missingIndices.length === 0) return items;

  const updated = [...items];
  const batchSize = 8;
  for (let start = 0; start < missingIndices.length; start += batchSize) {
    const chunk = missingIndices.slice(start, start + batchSize);
    await Promise.all(
      chunk.map(async (idx) => {
        const sig = await computeImageSignatureFromUrl(updated[idx].imageUrl);
        if (sig) {
          updated[idx] = { ...updated[idx], signature: sig };
        }
      })
    );
  }
  return updated;
}

function findDuplicateGroups<Subtheme extends string>(
  items: CatalogArtwork<Subtheme>[]
): DuplicateGroup<Subtheme>[] {
  // Prioriza manter primeiro itens do catálogo original e uploads mais antigos
  const orderedForKeep = [...items].sort((a, b) => {
    const aCustom = a.isCustomUpload ? 1 : 0;
    const bCustom = b.isCustomUpload ? 1 : 0;
    return aCustom - bCustom;
  });

  const groups: DuplicateGroup<Subtheme>[] = [];

  for (const item of orderedForKeep) {
    let matchedGroup: DuplicateGroup<Subtheme> | undefined;
    for (const group of groups) {
      const sameUrl = group.original.imageUrl === item.imageUrl;
      const sameVisual = areImageSignaturesDuplicate(group.original.signature, item.signature);
      if (sameUrl || sameVisual) {
        matchedGroup = group;
        break;
      }
    }

    if (matchedGroup) {
      matchedGroup.duplicates.push(item);
    } else {
      groups.push({ original: item, duplicates: [] });
    }
  }

  return groups.filter((g) => g.duplicates.length > 0);
}

function DuplicateCleanupModal<Subtheme extends string>({
  groups,
  categoryLabel,
  theme,
  onConfirmRemoveAll,
  onClose,
}: {
  groups: DuplicateGroup<Subtheme>[];
  categoryLabel: string;
  theme: CollectionTheme;
  onConfirmRemoveAll: (duplicateIds: string[]) => void;
  onClose: () => void;
}) {
  const allDuplicateIds = groups.flatMap((g) => g.duplicates.map((d) => d.id));
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set(allDuplicateIds));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const toggleDuplicateId = (id: string) => {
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Revisão de imagens repetidas em ${categoryLabel}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-2xl"
        style={{
          backgroundColor: theme.cardBg,
          color: theme.textPrimary,
          border: `1px solid ${theme.borderSubtle}`,
        }}
      >
        <div
          className="flex items-start justify-between gap-4 px-5 py-4 sm:px-6"
          style={{ borderBottom: `1px solid ${theme.borderSubtle}` }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: theme.accentHex }}>
              Limpeza de Galeria · {categoryLabel}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold sm:text-xl">
              {groups.length > 0
                ? `${formatCountNoun(allDuplicateIds.length, 'imagem repetida encontrada', 'imagens repetidas encontradas')}`
                : 'Nenhuma imagem repetida encontrada'}
            </h3>
            <p className="mt-1 text-xs sm:text-sm" style={{ color: theme.textMuted }}>
              {groups.length > 0
                ? 'Compare lado a lado a foto original que será mantida e as cópias extras identificadas para remoção.'
                : 'Todas as artes desta categoria são únicas e não possuem cópias duplicadas.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de limpeza"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg cursor-pointer transition-opacity hover:opacity-75"
            style={{
              backgroundColor: theme.surfaceBg,
              color: theme.textPrimary,
              border: `1px solid ${theme.borderSubtle}`,
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5 sm:p-6">
          {groups.length === 0 ? (
            <div
              className="rounded-xl p-6 text-center"
              style={{
                backgroundColor: theme.surfaceBg,
                border: `1px solid ${theme.borderSubtle}`,
              }}
            >
              <CopyCheck
                className="mx-auto h-9 w-9"
                style={{ color: theme.accentHex }}
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-semibold">Catálogo limpo e sem duplicidades</p>
              <p className="mt-1 text-xs" style={{ color: theme.textMuted }}>
                Novos envios também passam por verificação automática para impedir fotos repetidas.
              </p>
            </div>
          ) : (
            groups.map((group, groupIdx) => (
              <div
                key={group.original.id}
                className="rounded-xl p-4"
                style={{
                  backgroundColor: theme.surfaceBg,
                  border: `1px solid ${theme.borderSubtle}`,
                }}
              >
                <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: theme.textMuted }}>
                  Grupo {groupIdx + 1} · {formatCountNoun(group.duplicates.length, 'cópia extra', 'cópias extras')}
                </p>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
                  {/* Original mantida */}
                  <div
                    className="md:col-span-5 rounded-lg p-3 flex gap-3 items-center"
                    style={{
                      backgroundColor: theme.cardBg,
                      border: `1.5px solid ${theme.accentHex}`,
                    }}
                  >
                    <div
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-md p-1 flex items-center justify-center"
                      style={{ backgroundColor: '#F6F5F1' }}
                    >
                      <img
                        src={group.original.imageUrl}
                        alt={group.original.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span
                        className="inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                        style={{
                          backgroundColor: theme.accentHex,
                          color: '#FFFFFF',
                        }}
                      >
                        Original · Mantida
                      </span>
                      <p className="mt-1 text-xs font-semibold line-clamp-2">{group.original.title}</p>
                      <p className="mt-0.5 text-[11px] tabular-nums" style={{ color: theme.textMuted }}>
                        {group.original.code} · {group.original.subtheme}
                      </p>
                    </div>
                  </div>

                  {/* Cópias repetidas */}
                  <div className="md:col-span-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {group.duplicates.map((dup) => {
                      const isChecked = selectedIds.has(dup.id);
                      return (
                        <label
                          key={dup.id}
                          className="flex gap-3 items-center rounded-lg p-3 cursor-pointer transition-opacity"
                          style={{
                            backgroundColor: theme.cardBg,
                            border: `1px solid ${
                              isChecked ? 'rgba(220, 38, 38, 0.5)' : theme.borderSubtle
                            }`,
                            opacity: isChecked ? 1 : 0.65,
                          }}
                        >
                          <div
                            className="h-16 w-16 shrink-0 overflow-hidden rounded-md p-1 flex items-center justify-center"
                            style={{ backgroundColor: '#F6F5F1' }}
                          >
                            <img
                              src={dup.imageUrl}
                              alt={dup.title}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span
                              className="inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                              style={{
                                backgroundColor: isChecked
                                  ? 'rgba(220, 38, 38, 0.14)'
                                  : theme.surfaceBg,
                                color: isChecked ? '#DC2626' : theme.textMuted,
                              }}
                            >
                              {isChecked ? 'Repetida · Remover' : 'Manter'}
                            </span>
                            <p className="mt-1 text-xs font-medium line-clamp-1">{dup.title}</p>
                            <p className="mt-0.5 text-[11px] tabular-nums" style={{ color: theme.textMuted }}>
                              {dup.code}
                            </p>
                          </div>
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleDuplicateId(dup.id)}
                            aria-label={`Selecionar cópia ${dup.title} para remoção`}
                            className="h-4 w-4 shrink-0 accent-red-600 cursor-pointer"
                          />
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div
          className="flex flex-wrap items-center justify-end gap-2.5 px-5 py-4 sm:px-6"
          style={{ borderTop: `1px solid ${theme.borderSubtle}` }}
        >
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center rounded-lg px-4 text-xs font-semibold cursor-pointer sm:text-sm"
            style={{
              backgroundColor: theme.surfaceBg,
              color: theme.textPrimary,
              border: `1px solid ${theme.borderSubtle}`,
            }}
          >
            {groups.length === 0 ? 'Fechar' : 'Cancelar'}
          </button>

          {groups.length > 0 && (
            <button
              type="button"
              disabled={selectedIds.size === 0}
              onClick={() => onConfirmRemoveAll(Array.from(selectedIds))}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-xs font-semibold text-white cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed sm:text-sm"
              style={{
                backgroundColor: '#DC2626',
              }}
            >
              <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Remover {formatCountNoun(selectedIds.size, 'Repetida', 'Repetidas')}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function LightboxModal({
  artwork,
  selectedSizeId,
  selectedFrame,
  whatsappItemNoun,
  theme,
  onClose,
  onAddToOrder,
}: {
  artwork: CatalogArtwork;
  selectedSizeId: string;
  selectedFrame: FrameFinish;
  whatsappItemNoun: string;
  theme: CollectionTheme;
  onClose: () => void;
  onAddToOrder: () => void;
}) {
  const sizeObj =
    CATALOG_SIZE_OPTIONS.find((s) => s.id === selectedSizeId) ?? CATALOG_SIZE_OPTIONS[1];
  const finishText = sizeObj.requiresFrame
    ? `Moldura ${selectedFrame} + Acetato`
    : 'Borda Infinita (Sem Moldura)';

  const whatsappMessage = `Olá! Gostaria de encomendar o ${whatsappItemNoun} "${artwork.title}" (${artwork.code}), tamanho ${sizeObj.shortLabel} (${sizeObj.priceFormatted}) — acabamento: ${finishText}.`;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Visualização ampliada de ${artwork.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-2xl lg:grid lg:grid-cols-12"
        style={{
          backgroundColor: theme.cardBg,
          color: theme.textPrimary,
          border: `1px solid ${theme.borderSubtle}`,
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização ampliada"
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full shadow-md cursor-pointer transition-transform hover:scale-105"
          style={{
            backgroundColor: theme.cardBg,
            color: theme.textPrimary,
            border: `1px solid ${theme.borderSubtle}`,
          }}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Imagem ampliada mantendo 100% da proporção */}
        <div
          className="flex items-center justify-center p-4 sm:p-6 lg:col-span-7"
          style={{ backgroundColor: '#F5F4F0' }}
        >
          <img
            src={artwork.imageUrl}
            alt={artwork.title}
            referrerPolicy="no-referrer"
            className="max-h-[48vh] w-auto max-w-full object-contain lg:max-h-[78vh]"
          />
        </div>

        {/* Detalhes & Compra com aviso discreto apenas internamente */}
        <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5 overflow-y-auto">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: theme.accentHex }}>
              {artwork.subtheme} · {artwork.code}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug sm:text-2xl">
              {artwork.title}
            </h3>

            <div
              className="mt-5 space-y-2 rounded-xl p-3.5 text-xs"
              style={{
                backgroundColor: theme.surfaceBg,
                border: `1px solid ${theme.borderSubtle}`,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: theme.textMuted }}>Tamanho selecionado:</span>
                <span className="font-semibold text-right">{sizeObj.shortLabel}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: theme.textMuted }}>Acabamento:</span>
                <span className="font-semibold text-right">{finishText}</span>
              </div>
              <div
                className="flex items-baseline justify-between gap-2 pt-2"
                style={{ borderTop: `1px solid ${theme.borderSubtle}` }}
              >
                <span style={{ color: theme.textMuted }}>Valor:</span>
                <span className="text-xl font-bold tabular-nums">{sizeObj.priceFormatted}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                onAddToOrder();
                onClose();
              }}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold whitespace-nowrap cursor-pointer transition-transform duration-150 active:scale-[0.98]"
              style={{
                backgroundColor: theme.buttonBg,
                color: theme.buttonText,
              }}
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Adicionar ao Pedido</span>
            </button>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
              style={{
                backgroundColor: theme.surfaceBg,
                color: theme.textPrimary,
                border: `1px solid ${theme.borderSubtle}`,
              }}
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Comprar pelo WhatsApp</span>
            </a>

            <p className="pt-1 text-[11px] leading-relaxed" style={{ color: theme.textMuted }}>
              {ORDER_CHECKOUT_NOTICE}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CatalogProductCard({
  artwork,
  theme,
  titleEditPlaceholderLabel,
  onUpdateTitle,
  onReplaceImage,
  onDeleteCustom,
  onZoom,
}: {
  artwork: CatalogArtwork;
  theme: CollectionTheme;
  titleEditPlaceholderLabel: string;
  onUpdateTitle: (id: string, newTitle: string) => void;
  onReplaceImage: (id: string, file: File) => void;
  onDeleteCustom: (id: string) => void;
  onZoom: (artwork: CatalogArtwork, sizeId: string, frame: FrameFinish) => void;
}) {
  const { addItem, openDrawer } = useOrder();
  const [selectedSizeId, setSelectedSizeId] = useState<string>(artwork.defaultSizeId);
  const [selectedFrame, setSelectedFrame] = useState<FrameFinish>(artwork.defaultFrame);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [draftTitle, setDraftTitle] = useState(artwork.title);
  const [justAdded, setJustAdded] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraftTitle(artwork.title);
  }, [artwork.title]);

  const currentSize =
    CATALOG_SIZE_OPTIONS.find((s) => s.id === selectedSizeId) ?? CATALOG_SIZE_OPTIONS[1];

  const handleSaveTitle = () => {
    const trimmed = draftTitle.trim();
    if (trimmed) {
      onUpdateTitle(artwork.id, trimmed);
    } else {
      setDraftTitle(artwork.title);
    }
    setIsEditingTitle(false);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onReplaceImage(artwork.id, file);
    }
    e.target.value = '';
  };

  const handleAddToOrder = () => {
    addItem({
      artworkId: artwork.id,
      code: artwork.code,
      title: artwork.title,
      imageUrl: artwork.imageUrl,
      sizeId: currentSize.id,
      sizeLabel: currentSize.shortLabel,
      frameColor: currentSize.requiresFrame ? selectedFrame : 'Borda Infinita',
      unitPrice: currentSize.priceNumber,
      unitPriceFormatted: currentSize.priceFormatted,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <article
      className="catalog-card-lazy group flex flex-col justify-between rounded-xl p-2.5 sm:p-4 transition-transform duration-200 hover:-translate-y-0.5"
      style={{
        backgroundColor: theme.cardBg,
        border: `1px solid ${theme.borderSubtle}`,
      }}
    >
      <div>
        {/* Container da foto aceitando proporções vertical, horizontal e quadrada sem cortes ou distorções */}
        <div
          className="relative aspect-square w-full overflow-hidden rounded-lg"
          style={{
            backgroundColor: theme.isDark ? '#F3F2EE' : '#F6F5F1',
            border: `1px solid ${theme.borderSubtle}`,
          }}
        >
          <button
            type="button"
            onClick={() => onZoom(artwork, selectedSizeId, selectedFrame)}
            aria-label={`Ampliar imagem de ${artwork.title}`}
            className="flex h-full w-full items-center justify-center p-1.5 sm:p-2.5 cursor-zoom-in focus-visible:outline-2"
          >
            <img
              src={artwork.imageUrl}
              alt={artwork.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </button>

          {/* Ações discretas na imagem: Trocar Foto e Ampliar */}
          <div className="pointer-events-none absolute inset-x-1.5 bottom-1.5 flex items-center justify-between gap-1">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Enviar nova foto (JPG, PNG, WEBP, HEIC)"
              aria-label={`Trocar foto de ${artwork.title}`}
              className="pointer-events-auto inline-flex h-7 items-center gap-1 rounded-md px-2 text-[10px] font-semibold shadow-sm backdrop-blur-sm cursor-pointer transition-opacity sm:opacity-90 sm:group-hover:opacity-100"
              style={{
                backgroundColor: 'rgba(255,255,255,0.92)',
                color: '#1C1917',
                border: '1px solid rgba(0,0,0,0.1)',
              }}
            >
              <Upload className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Trocar foto</span>
            </button>

            <button
              type="button"
              onClick={() => onZoom(artwork, selectedSizeId, selectedFrame)}
              title="Ampliar quadro"
              aria-label={`Ver em tela cheia: ${artwork.title}`}
              className="pointer-events-auto inline-flex h-7 w-7 items-center justify-center rounded-md shadow-sm backdrop-blur-sm cursor-pointer"
              style={{
                backgroundColor: 'rgba(255,255,255,0.92)',
                color: '#1C1917',
                border: '1px solid rgba(0,0,0,0.1)',
              }}
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept={ACCEPTED_IMAGE_FORMATS}
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/* Subtema, código e remover se for upload do usuário */}
        <div
          className="mt-2.5 flex items-center justify-between gap-1 text-[10px] sm:text-[11px] font-medium"
          style={{ color: theme.textMuted }}
        >
          <span className="truncate">
            {artwork.subtheme} · <span className="tabular-nums">{artwork.code}</span>
          </span>
          {artwork.isCustomUpload && (
            <button
              type="button"
              onClick={() => onDeleteCustom(artwork.id)}
              title="Remover quadro enviado"
              aria-label={`Remover ${artwork.title}`}
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded opacity-70 hover:opacity-100 cursor-pointer"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Título editável */}
        <div className="mt-1">
          {isEditingTitle ? (
            <div className="flex items-center gap-1">
              <input
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSaveTitle();
                  if (e.key === 'Escape') {
                    setDraftTitle(artwork.title);
                    setIsEditingTitle(false);
                  }
                }}
                autoFocus
                aria-label={titleEditPlaceholderLabel}
                className="h-8 w-full min-w-0 rounded-md px-2 text-xs font-medium outline-none sm:text-sm"
                style={{
                  backgroundColor: theme.surfaceBg,
                  color: theme.textPrimary,
                  border: `1.5px solid ${theme.accentHex}`,
                }}
              />
              <button
                type="button"
                onClick={handleSaveTitle}
                aria-label="Salvar título"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md cursor-pointer"
                style={{
                  backgroundColor: theme.buttonBg,
                  color: theme.buttonText,
                }}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="flex items-start justify-between gap-1.5">
              <h3
                className="font-display text-sm font-semibold leading-snug line-clamp-2 sm:text-base"
                style={{ color: theme.textPrimary }}
              >
                {artwork.title}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingTitle(true)}
                title={titleEditPlaceholderLabel}
                aria-label={`Editar título de ${artwork.title}`}
                className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded opacity-55 transition-opacity hover:opacity-100 cursor-pointer"
                style={{ color: theme.textMuted }}
              >
                <Pencil className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Seletores de Tamanho / Medida e Cor da Moldura */}
        <div className="mt-2.5 space-y-2">
          <div>
            <label
              htmlFor={`size-${artwork.id}`}
              className="block text-[10px] font-semibold uppercase tracking-wide sm:text-[11px]"
              style={{ color: theme.textMuted }}
            >
              Medida
            </label>
            <select
              id={`size-${artwork.id}`}
              value={selectedSizeId}
              onChange={(e) => setSelectedSizeId(e.target.value)}
              className="mt-1 h-8 w-full rounded-lg px-2 text-[11px] font-medium outline-none cursor-pointer sm:h-9 sm:text-xs"
              style={{
                backgroundColor: theme.surfaceBg,
                color: theme.textPrimary,
                border: `1px solid ${theme.borderSubtle}`,
              }}
            >
              {CATALOG_SIZE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.shortLabel} — {opt.priceFormatted}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between gap-1 text-[10px] sm:text-[11px]">
              <span className="font-semibold uppercase tracking-wide" style={{ color: theme.textMuted }}>
                Moldura
              </span>
              <span className="truncate font-medium" style={{ color: theme.textPrimary }}>
                {currentSize.requiresFrame ? selectedFrame : 'Borda Infinita'}
              </span>
            </div>

            <div className="mt-1 flex items-center gap-1.5">
              {FRAME_FINISHES.map((finish) => {
                const isSelected = selectedFrame === finish.name;
                return (
                  <button
                    key={finish.name}
                    type="button"
                    onClick={() => {
                      setSelectedFrame(finish.name);
                      if (!currentSize.requiresFrame) {
                        setSelectedSizeId('cl-40x30');
                      }
                    }}
                    title={`Moldura ${finish.name}`}
                    aria-label={`Selecionar moldura ${finish.name}`}
                    aria-pressed={currentSize.requiresFrame && isSelected}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-md transition-transform cursor-pointer sm:h-7 sm:w-7"
                    style={{
                      backgroundColor: finish.frameHex,
                      border:
                        currentSize.requiresFrame && isSelected
                          ? `2px solid ${theme.accentHex}`
                          : theme.isDark
                          ? '1px solid rgba(255,255,255,0.28)'
                          : '1px solid rgba(0,0,0,0.22)',
                      boxShadow:
                        currentSize.requiresFrame && isSelected
                          ? `0 0 0 2px ${theme.cardBg}`
                          : 'none',
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Preço + CTA Adicionar ao Pedido */}
      <div className="mt-3 pt-2.5" style={{ borderTop: `1px solid ${theme.borderSubtle}` }}>
        <div className="mb-2 flex items-baseline justify-between gap-1">
          <span className="text-[11px] font-medium" style={{ color: theme.textMuted }}>
            Valor
          </span>
          <span
            className="text-sm font-bold tabular-nums sm:text-lg"
            style={{ color: theme.textPrimary }}
          >
            {currentSize.priceFormatted}
          </span>
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={handleAddToOrder}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg px-2 text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-transform duration-150 active:scale-[0.98] sm:h-10 sm:px-3 sm:text-xs"
            style={{
              backgroundColor: justAdded ? '#1F7A4D' : theme.buttonBg,
              color: '#FFFFFF',
            }}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Adicionado</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Adicionar ao Pedido</span>
              </>
            )}
          </button>

          {justAdded && (
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex h-9 items-center justify-center rounded-lg px-2.5 text-[11px] font-semibold whitespace-nowrap cursor-pointer sm:h-10"
              style={{
                backgroundColor: theme.surfaceBg,
                color: theme.textPrimary,
                border: `1px solid ${theme.borderSubtle}`,
              }}
            >
              Ver
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function CatalogGalleryInner<Subtheme extends string>({
  sectionId,
  storageKey,
  theme,
  initialArtworks,
  subthemes,
  eyebrow,
  heading,
  description,
  categoryLabel,
  codePrefix,
  whatsappItemNoun,
  defaultUploadedSubtheme,
  defaultUploadedFrame,
  defaultUploadedSizeId,
  uploadedTitlePrefix,
  titleEditPlaceholderLabel,
  compactHeader = false,
}: CatalogGallerySectionProps<Subtheme>) {
  const { totalCount, openDrawer, addItem } = useOrder();
  const [artworks, setArtworks] =
    useState<CatalogArtwork<Exclude<Subtheme, 'Todos'>>[]>(initialArtworks);
  const [isHydrated, setIsHydrated] = useState(false);

  const [selectedSubtheme, setSelectedSubtheme] = useState<Subtheme>(subthemes[0]);
  const [uploadStatus, setUploadStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [uploadProgress, setUploadProgress] = useState<BulkUploadProgress | null>(null);
  const [isScanningDuplicates, setIsScanningDuplicates] = useState(false);
  const [duplicateGroups, setDuplicateGroups] = useState<
    DuplicateGroup<Exclude<Subtheme, 'Todos'>>[] | null
  >(null);
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);
  const [zoomState, setZoomState] = useState<{
    artwork: CatalogArtwork;
    sizeId: string;
    frame: FrameFinish;
  } | null>(null);

  const newUploadInputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const dragDepthRef = useRef(0);

  // Carrega catálogo persistido no IndexedDB (sem limite de quantidade ou 5MB)
  useEffect(() => {
    let active = true;
    loadCatalogFromStorage(storageKey, initialArtworks).then((loaded) => {
      if (!active) return;
      setArtworks(loaded);
      setIsHydrated(true);
    });

    const handleCatalogUpdated = (ev: Event) => {
      const customEv = ev as CustomEvent<{ storageKey?: string }>;
      if (customEv.detail?.storageKey && customEv.detail.storageKey !== storageKey) {
        return;
      }
      void loadCatalogFromStorage(storageKey, initialArtworks).then((loaded) => {
        if (!active) return;
        setArtworks(loaded);
      });
    };

    window.addEventListener(CATALOG_UPDATED_EVENT, handleCatalogUpdated);
    return () => {
      active = false;
      window.removeEventListener(CATALOG_UPDATED_EVENT, handleCatalogUpdated);
    };
  }, [storageKey, initialArtworks]);

  // Salva alterações no IndexedDB de forma assíncrona com debounce leve
  useEffect(() => {
    if (!isHydrated) return;
    const timer = window.setTimeout(() => {
      void saveCatalogToStorage(storageKey, artworks);
    }, 220);
    return () => window.clearTimeout(timer);
  }, [artworks, storageKey, isHydrated]);

  // Cancela fila se o usuário sair da página
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleUpdateTitle = (id: string, newTitle: string) => {
    setArtworks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, title: newTitle } : item))
    );
  };

  const handleReplaceImage = async (id: string, file: File) => {
    if (!isValidImageFile(file)) {
      setUploadStatus({
        type: 'error',
        message: 'Formato não suportado. Envie uma imagem JPG, PNG, WEBP ou HEIC.',
      });
      return;
    }

    try {
      const dataUrl = await processUploadedImage(file);
      const signature = await computeImageSignatureFromUrl(dataUrl);
      const otherItems = await computeMissingSignatures(
        artworks.filter((item) => item.id !== id)
      );

      const isDup = otherItems.some(
        (other) =>
          other.imageUrl === dataUrl ||
          areImageSignaturesDuplicate(other.signature, signature)
      );

      if (isDup) {
        setUploadStatus({
          type: 'error',
          message: `Esta foto já existe na categoria ${categoryLabel} e foi ignorada para evitar duplicidade.`,
        });
        return;
      }

      setArtworks((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, imageUrl: dataUrl, signature } : item
        )
      );
      setUploadStatus({
        type: 'success',
        message: 'Foto do quadro atualizada com sucesso.',
      });
    } catch (err) {
      setUploadStatus({
        type: 'error',
        message: err instanceof Error ? err.message : 'Erro ao carregar a imagem.',
      });
    }
  };

  const startBulkQueueUpload = async (rawFiles: File[]) => {
    const validFiles = rawFiles.filter(isValidImageFile);
    const ignoredCount = rawFiles.length - validFiles.length;

    if (validFiles.length === 0) {
      setUploadStatus({
        type: 'error',
        message: 'Selecione apenas arquivos nos formatos JPG, PNG, WEBP ou HEIC/HEIF.',
      });
      return;
    }

    // Se já houver outra fila em andamento, cancela antes de iniciar a nova
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const targetSubtheme = (
      selectedSubtheme === 'Todos' ? defaultUploadedSubtheme : selectedSubtheme
    ) as Exclude<Subtheme, 'Todos'>;

    setUploadStatus(null);
    setUploadProgress({
      processed: 0,
      total: validFiles.length,
      succeeded: 0,
      failed: 0,
      duplicatesSkipped: 0,
      currentFileName: validFiles[0].name,
    });

    // Garante assinatura visual de todos os itens já existentes nesta categoria
    const artworksWithSignatures = await computeMissingSignatures(artworks);
    if (controller.signal.aborted) {
      setUploadProgress(null);
      return;
    }
    if (artworksWithSignatures.some((item, idx) => item.signature !== artworks[idx]?.signature)) {
      setArtworks(artworksWithSignatures);
    }

    const existingSignatures = artworksWithSignatures
      .map((item) => item.signature ?? '')
      .filter(Boolean);
    const existingUrls = artworksWithSignatures.map((item) => item.imageUrl);

    const baseCodeNumber = artworksWithSignatures.length;
    const sessionBatchId = Date.now();
    let insertedInSession = 0;

    const result = await processBulkImageQueue({
      files: validFiles,
      batchSize: 4,
      signal: controller.signal,
      existingSignatures,
      existingUrls,
      onProgress: (progress) => {
        setUploadProgress(progress);
      },
      onBatchComplete: (batchItems) => {
        const newArtworks: CatalogArtwork<Exclude<Subtheme, 'Todos'>>[] = batchItems.map(
          ({ file, dataUrl, signature, originalIndex }) => {
            const cleanFileName = file.name
              .replace(/\.[^.]+$/, '')
              .replace(/[_-]+/g, ' ')
              .trim();
            const codeNum = baseCodeNumber + originalIndex + 1;
            return {
              id: `custom-${codePrefix.toLowerCase()}-${sessionBatchId}-${originalIndex}`,
              code: `${codePrefix}-${String(codeNum).padStart(2, '0')}`,
              title: cleanFileName || `${uploadedTitlePrefix} ${codeNum}`,
              subtheme: targetSubtheme,
              imageUrl: dataUrl,
              defaultFrame: defaultUploadedFrame,
              defaultSizeId: defaultUploadedSizeId,
              isCustomUpload: true,
              signature,
            };
          }
        );

        const insertionOffset = insertedInSession;
        insertedInSession += newArtworks.length;

        // Exibe os lotes imediatamente no topo mantendo a ordem exata da seleção
        setArtworks((prev) => [
          ...prev.slice(0, insertionOffset),
          ...newArtworks,
          ...prev.slice(insertionOffset),
        ]);
      },
    });

    if (abortControllerRef.current === controller) {
      abortControllerRef.current = null;
    }
    setUploadProgress(null);

    const dupInfo =
      result.duplicatesSkipped > 0
        ? `, ${formatCountNoun(
            result.duplicatesSkipped,
            'repetida ignorada',
            'repetidas ignoradas'
          )}`
        : '';
    const extraErrorInfo =
      result.failed + ignoredCount > 0
        ? ` (${result.failed + ignoredCount} arquivo(s) incompatível(is) ignorado(s)).`
        : '';

    if (result.cancelled) {
      setUploadStatus({
        type: 'success',
        message:
          result.succeeded > 0
            ? `Envio interrompido: ${formatCountNoun(
                result.succeeded,
                'nova imagem adicionada',
                'novas imagens adicionadas'
              )}${dupInfo}.`
            : `Envio cancelado${dupInfo}.`,
      });
      return;
    }

    if (result.succeeded === 0 && result.duplicatesSkipped > 0) {
      setUploadStatus({
        type: 'success',
        message: `Nenhuma nova imagem adicionada — ${formatCountNoun(
          result.duplicatesSkipped,
          'foto repetida foi identificada e ignorada',
          'fotos repetidas foram identificadas e ignoradas'
        )} automaticamente na categoria ${categoryLabel}.${extraErrorInfo}`,
      });
      return;
    }

    setUploadStatus({
      type: result.succeeded > 0 ? 'success' : 'error',
      message:
        result.succeeded > 0
          ? `${formatCountNoun(
              result.succeeded,
              'nova imagem adicionada',
              'novas imagens adicionadas'
            )}${dupInfo} na categoria ${categoryLabel}.${extraErrorInfo}`
          : `Nenhuma imagem válida pôde ser processada.${extraErrorInfo}`,
    });
  };

  const handleOpenDuplicateScanner = async () => {
    setIsScanningDuplicates(true);
    try {
      const enriched = await computeMissingSignatures(artworks);
      if (enriched.some((item, idx) => item.signature !== artworks[idx]?.signature)) {
        setArtworks(enriched);
      }
      const found = findDuplicateGroups(enriched);
      setDuplicateGroups(found);
    } finally {
      setIsScanningDuplicates(false);
    }
  };

  const handleRemoveDuplicateIds = (duplicateIds: string[]) => {
    if (duplicateIds.length === 0) {
      setDuplicateGroups(null);
      return;
    }
    const idSet = new Set(duplicateIds);
    setArtworks((prev) => prev.filter((item) => !idSet.has(item.id)));
    setDuplicateGroups(null);
    setUploadStatus({
      type: 'success',
      message: `${formatCountNoun(
        duplicateIds.length,
        'imagem repetida removida',
        'imagens repetidas removidas'
      )} da categoria ${categoryLabel}. As fotos originais foram mantidas.`,
    });
  };

  const handleNewProductUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;
    void startBulkQueueUpload(files);
  };

  const handleDragEnter = (e: DragEvent<HTMLElement>) => {
    if (!e.dataTransfer?.types?.includes('Files')) return;
    e.preventDefault();
    dragDepthRef.current += 1;
    setIsDraggingFiles(true);
  };

  const handleDragOver = (e: DragEvent<HTMLElement>) => {
    if (!e.dataTransfer?.types?.includes('Files')) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleDragLeave = (e: DragEvent<HTMLElement>) => {
    if (!e.dataTransfer?.types?.includes('Files')) return;
    e.preventDefault();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) {
      setIsDraggingFiles(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    dragDepthRef.current = 0;
    setIsDraggingFiles(false);
    const files = Array.from(e.dataTransfer.files ?? []);
    if (files.length > 0) {
      void startBulkQueueUpload(files);
    }
  };

  const handleCancelQueue = () => {
    abortControllerRef.current?.abort();
  };

  const handleDeleteCustom = (id: string) => {
    setArtworks((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetDefaults = () => {
    abortControllerRef.current?.abort();
    setUploadProgress(null);
    setArtworks(initialArtworks);
    setSelectedSubtheme(subthemes[0]);
    setUploadStatus(null);
    void clearCatalogFromStorage(storageKey);
  };

  const visibleArtworks = artworks.filter((item) => !item.hidden);

  const filteredArtworks =
    selectedSubtheme === 'Todos'
      ? visibleArtworks
      : visibleArtworks.filter((item) => item.subtheme === selectedSubtheme);

  const hasModifications =
    artworks.length !== initialArtworks.length ||
    artworks.some(
      (item, idx) =>
        item.id !== initialArtworks[idx]?.id ||
        item.title !== initialArtworks[idx]?.title ||
        item.imageUrl !== initialArtworks[idx]?.imageUrl ||
        Boolean(item.hidden) ||
        Boolean(item.featured)
    );

  const progressPercentage =
    uploadProgress && uploadProgress.total > 0
      ? Math.round((uploadProgress.processed / uploadProgress.total) * 100)
      : 0;

  return (
    <section
      id={sectionId}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative ${compactHeader ? 'py-8 sm:py-12' : 'py-12 sm:py-16'}`}
    >
      {/* Indicação visual ao arrastar dezenas/centenas de fotos para a galeria */}
      {isDraggingFiles && (
        <div
          className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-6 backdrop-blur-xs"
          aria-hidden="true"
        >
          <div
            className="max-w-md rounded-2xl border-2 border-dashed p-8 text-center shadow-2xl"
            style={{
              backgroundColor: theme.cardBg,
              color: theme.textPrimary,
              borderColor: theme.accentHex,
            }}
          >
            <ImagePlus
              className="mx-auto h-10 w-10"
              style={{ color: theme.accentHex }}
            />
            <p className="mt-3 font-display text-lg font-semibold">
              Solte suas fotos aqui para enviar em massa
            </p>
            <p className="mt-1 text-xs" style={{ color: theme.textMuted }}>
              Filtro automático contra repetidas · JPG, PNG, WEBP e HEIC (iPhone)
            </p>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Categoria + Upload Direto Sem Limites + Limpeza de Repetidas */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p
              className="text-xs font-semibold tracking-wider uppercase"
              style={{ color: theme.accentHex }}
            >
              {eyebrow}
            </p>
            <h2
              className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: theme.textPrimary }}
            >
              {heading}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm" style={{ color: theme.textMuted }}>
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => newUploadInputRef.current?.click()}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-xs font-semibold whitespace-nowrap cursor-pointer transition-transform duration-150 active:scale-[0.98] sm:text-sm"
              style={{
                backgroundColor: theme.buttonBg,
                color: theme.buttonText,
              }}
            >
              <ImagePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Enviar Fotos (JPG, PNG, WEBP, HEIC)</span>
            </button>

            <input
              ref={newUploadInputRef}
              type="file"
              multiple
              accept={ACCEPTED_IMAGE_FORMATS}
              onChange={handleNewProductUpload}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => void handleOpenDuplicateScanner()}
              disabled={isScanningDuplicates || Boolean(uploadProgress)}
              title="Escanear imagens já enviadas nesta categoria e remover cópias repetidas"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed sm:text-sm"
              style={{
                backgroundColor: theme.surfaceBg,
                color: theme.textPrimary,
                border: `1px solid ${theme.borderSubtle}`,
              }}
            >
              {isScanningDuplicates ? (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
              ) : (
                <CopyCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isScanningDuplicates
                  ? 'Analisando...'
                  : 'Verificar e Remover Repetidas'}
              </span>
            </button>

            {totalCount > 0 && (
              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap cursor-pointer sm:text-sm"
                style={{
                  backgroundColor: theme.surfaceBg,
                  color: theme.textPrimary,
                  border: `1px solid ${theme.borderSubtle}`,
                }}
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Meu Pedido ({totalCount})</span>
              </button>
            )}

            {hasModifications && (
              <button
                type="button"
                onClick={handleResetDefaults}
                title="Restaurar títulos e fotos originais"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-medium whitespace-nowrap cursor-pointer opacity-80 hover:opacity-100"
                style={{
                  color: theme.textMuted,
                  border: `1px solid ${theme.borderSubtle}`,
                }}
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Restaurar</span>
              </button>
            )}
          </div>
        </div>

        {/* Barra de Progresso em Tempo Real da Fila Sequencial (Anti-Travamento) */}
        {uploadProgress && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 rounded-xl p-4 shadow-xs"
            style={{
              backgroundColor: theme.surfaceBg,
              border: `1px solid ${theme.borderSubtle}`,
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Loader2
                  className="h-4 w-4 shrink-0 animate-spin"
                  style={{ color: theme.accentHex }}
                  aria-hidden="true"
                />
                <p
                  className="text-xs font-semibold tabular-nums sm:text-sm"
                  style={{ color: theme.textPrimary }}
                >
                  {uploadProgress.processed > 0
                    ? `Enviando foto ${uploadProgress.processed} de ${uploadProgress.total}...`
                    : `Analisando e iniciando fila de ${uploadProgress.total} fotos...`}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span
                  className="text-xs font-bold tabular-nums"
                  style={{ color: theme.accentHex }}
                >
                  {progressPercentage}%
                </span>
                <button
                  type="button"
                  onClick={handleCancelQueue}
                  className="inline-flex h-7 items-center rounded-md px-2.5 text-[11px] font-semibold cursor-pointer transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: theme.cardBg,
                    color: theme.textPrimary,
                    border: `1px solid ${theme.borderSubtle}`,
                  }}
                >
                  Cancelar
                </button>
              </div>
            </div>

            <div
              className="mt-2.5 h-2 w-full overflow-hidden rounded-full"
              style={{
                backgroundColor: theme.isDark
                  ? 'rgba(255,255,255,0.12)'
                  : 'rgba(0,0,0,0.08)',
              }}
            >
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{
                  width: `${progressPercentage}%`,
                  backgroundColor: theme.accentHex,
                }}
              />
            </div>

            <div
              className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px]"
              style={{ color: theme.textMuted }}
            >
              <span className="truncate max-w-xs sm:max-w-md">
                Lotes de 4 fotos com compressão e filtro anti-duplicatas: {uploadProgress.currentFileName}
              </span>
              <div className="flex items-center gap-3 tabular-nums">
                {uploadProgress.duplicatesSkipped > 0 && (
                  <span>
                    {formatCountNoun(
                      uploadProgress.duplicatesSkipped,
                      'repetida ignorada',
                      'repetidas ignoradas'
                    )}
                  </span>
                )}
                {uploadProgress.failed > 0 && (
                  <span>{uploadProgress.failed} incompatível(is)</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Feedback final do upload */}
        {uploadStatus && (
          <div
            role="status"
            className="mt-4 flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-xs font-medium sm:text-sm"
            style={{
              backgroundColor:
                uploadStatus.type === 'error'
                  ? theme.isDark
                    ? 'rgba(220, 38, 38, 0.18)'
                    : 'rgba(220, 38, 38, 0.1)'
                  : theme.isDark
                  ? 'rgba(31, 122, 77, 0.22)'
                  : 'rgba(31, 122, 77, 0.1)',
              color:
                uploadStatus.type === 'error'
                  ? theme.isDark
                    ? '#FCA5A5'
                    : '#B91C1C'
                  : theme.isDark
                  ? '#86EFAC'
                  : '#166534',
              border: `1px solid ${
                uploadStatus.type === 'error'
                  ? 'rgba(220, 38, 38, 0.3)'
                  : 'rgba(31, 122, 77, 0.3)'
              }`,
            }}
          >
            <span>{uploadStatus.message}</span>
            <button
              type="button"
              onClick={() => setUploadStatus(null)}
              aria-label="Fechar aviso"
              className="cursor-pointer opacity-75 hover:opacity-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Abas de Subtemas */}
        <div
          className="mt-6 flex flex-wrap items-center gap-2 pb-5"
          style={{ borderBottom: `1px solid ${theme.borderSubtle}` }}
          role="tablist"
          aria-label={`Filtrar ${categoryLabel}`}
        >
          {subthemes.map((sub) => {
            const active = selectedSubtheme === sub;
            const count =
              sub === 'Todos'
                ? visibleArtworks.length
                : visibleArtworks.filter((a) => a.subtheme === sub).length;

            return (
              <button
                key={sub}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSubtheme(sub)}
                className="h-9 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 sm:h-10 sm:px-4 sm:text-sm"
                style={{
                  backgroundColor: active ? theme.pillActiveBg : theme.surfaceBg,
                  color: active ? theme.pillActiveText : theme.textPrimary,
                }}
              >
                {sub} ({count})
              </button>
            );
          })}
        </div>

        {/* Grade Responsiva: 2 colunas no celular, 3 a 4 colunas no computador */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {filteredArtworks.map((artwork) => (
            <CatalogProductCard
              key={artwork.id}
              artwork={artwork}
              theme={theme}
              titleEditPlaceholderLabel={titleEditPlaceholderLabel}
              onUpdateTitle={handleUpdateTitle}
              onReplaceImage={handleReplaceImage}
              onDeleteCustom={handleDeleteCustom}
              onZoom={(art, sizeId, frame) =>
                setZoomState({ artwork: art, sizeId, frame })
              }
            />
          ))}
        </div>
      </div>

      {/* Modal de Revisão e Limpeza de Imagens Repetidas */}
      {duplicateGroups && (
        <DuplicateCleanupModal
          groups={duplicateGroups}
          categoryLabel={categoryLabel}
          theme={theme}
          onConfirmRemoveAll={handleRemoveDuplicateIds}
          onClose={() => setDuplicateGroups(null)}
        />
      )}

      {/* Lightbox / Visualização Ampliada */}
      {zoomState && (
        <LightboxModal
          artwork={zoomState.artwork}
          selectedSizeId={zoomState.sizeId}
          selectedFrame={zoomState.frame}
          whatsappItemNoun={whatsappItemNoun}
          theme={theme}
          onClose={() => setZoomState(null)}
          onAddToOrder={() => {
            const sizeObj =
              CATALOG_SIZE_OPTIONS.find((s) => s.id === zoomState.sizeId) ??
              CATALOG_SIZE_OPTIONS[1];
            addItem({
              artworkId: zoomState.artwork.id,
              code: zoomState.artwork.code,
              title: zoomState.artwork.title,
              imageUrl: zoomState.artwork.imageUrl,
              sizeId: sizeObj.id,
              sizeLabel: sizeObj.shortLabel,
              frameColor: sizeObj.requiresFrame
                ? zoomState.frame
                : 'Borda Infinita',
              unitPrice: sizeObj.priceNumber,
              unitPriceFormatted: sizeObj.priceFormatted,
            });
            openDrawer();
          }}
        />
      )}
    </section>
  );
}

export function CatalogGallerySection<Subtheme extends string>(
  props: CatalogGallerySectionProps<Subtheme>
) {
  return <CatalogGalleryInner key={props.storageKey} {...props} />;
}
