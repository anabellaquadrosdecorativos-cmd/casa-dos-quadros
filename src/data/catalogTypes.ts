import { CLASSIC_FRAME_OPTIONS, FrameFinish, LARGE_FORMAT_OPTIONS } from './collections';

export interface CatalogSizeOption {
  id: string;
  label: string;
  shortLabel: string;
  line: 'grande-formato' | 'classica';
  lineDescription: string;
  priceNumber: number;
  priceFormatted: string;
  requiresFrame: boolean;
}

function parseBrPrice(formatted: string): number {
  const cleaned = formatted.replace('R$', '').trim().replace(/\./g, '').replace(',', '.');
  return Number.parseFloat(cleaned) || 0;
}

export const CATALOG_SIZE_OPTIONS: CatalogSizeOption[] = [
  ...CLASSIC_FRAME_OPTIONS.flatMap((opt) => {
    const unit: CatalogSizeOption = {
      id: opt.id,
      label: `${opt.dimensions} · Com Moldura + Acetato`,
      shortLabel: `${opt.dimensions} (Com Moldura)`,
      line: 'classica',
      lineDescription: 'Moldura + Proteção em Acetato',
      priceNumber: parseBrPrice(opt.priceFormatted),
      priceFormatted: opt.priceFormatted,
      requiresFrame: true,
    };

    if (opt.kitPriceFormatted) {
      return [
        unit,
        {
          id: `${opt.id}-kit`,
          label: `Kit 3 peças ${opt.dimensions} · Moldura + Acetato`,
          shortLabel: `Kit 3x ${opt.dimensions}`,
          line: 'classica' as const,
          lineDescription: 'Kit 3 quadros com moldura + acetato',
          priceNumber: parseBrPrice(opt.kitPriceFormatted),
          priceFormatted: opt.kitPriceFormatted,
          requiresFrame: true,
        },
      ];
    }
    return [unit];
  }),
  ...LARGE_FORMAT_OPTIONS.map((opt) => ({
    id: opt.id,
    label: `${opt.dimensions} · Borda Infinita (Sem Moldura)`,
    shortLabel: `${opt.dimensions} (Borda Infinita)`,
    line: 'grande-formato' as const,
    lineDescription: 'Borda Infinita · Sem moldura',
    priceNumber: parseBrPrice(opt.priceFormatted),
    priceFormatted: opt.priceFormatted,
    requiresFrame: false,
  })),
];

export interface CatalogArtwork<Subtheme extends string = string> {
  id: string;
  code: string;
  title: string;
  subtheme: Subtheme;
  imageUrl: string;
  defaultFrame: FrameFinish;
  defaultSizeId: string;
  isCustomUpload?: boolean;
  signature?: string;
  featured?: boolean;
  hidden?: boolean;
}

export function formatCurrencyBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  });
}
