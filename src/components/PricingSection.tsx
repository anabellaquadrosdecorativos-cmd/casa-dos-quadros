import { MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLASSIC_FRAME_OPTIONS,
  CollectionTheme,
  LARGE_FORMAT_OPTIONS,
  ORDER_CHECKOUT_NOTICE,
} from '../data/collections';

interface PricingSectionProps {
  theme: CollectionTheme;
  collectionTitle?: string;
  showOrderNotice?: boolean;
}

export function PricingSection({
  theme,
  collectionTitle,
  showOrderNotice = false,
}: PricingSectionProps) {
  const contextName = collectionTitle ?? 'Casa dos Quadros';

  return (
    <section id="tamanhos-precos" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p
            className="text-xs font-semibold tracking-wider uppercase"
            style={{ color: theme.accentHex }}
          >
            Tabela de Tamanhos e Preços
          </p>
          <h2
            className="mt-1.5 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: theme.textPrimary }}
          >
            Escolha o formato ideal para o seu ambiente
          </h2>
          <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: theme.textMuted }}>
            Trabalhamos com duas linhas de acabamento premium: Borda Infinita em grandes formatos e Linha Clássica com moldura e proteção em acetato.
          </p>
        </div>

        {/* LINHA 1: GRANDE FORMATO — BORDA INFINITA */}
        <div className="mt-10">
          <div>
            <h3 className="font-display text-xl font-semibold" style={{ color: theme.textPrimary }}>
              Linha Grande Formato — Borda Infinita
            </h3>
            <p className="mt-1 text-sm" style={{ color: theme.textMuted }}>
              Sem moldura, estética contemporânea contínua nas laterais, pronto para pendurar.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LARGE_FORMAT_OPTIONS.map((item) => {
              const isBestSeller = Boolean(item.badge);
              const msg = `Olá! Quero encomendar um quadro da ${contextName} na medida ${item.dimensions} — Linha Grande Formato (Borda Infinita) por ${item.priceFormatted}.`;

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl p-5"
                  style={{
                    backgroundColor: theme.cardBg,
                    border: `1.5px solid ${isBestSeller ? theme.accentHex : theme.borderSubtle}`,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-display text-2xl font-semibold tabular-nums"
                        style={{ color: theme.textPrimary }}
                      >
                        {item.dimensions}
                      </span>
                      {item.badge && (
                        <span className="text-xs font-semibold" style={{ color: theme.accentHex }}>
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs" style={{ color: theme.textMuted }}>
                      {item.lineLabel}
                    </p>

                    <div className="mt-5">
                      <span
                        className="text-3xl font-bold tracking-tight tabular-nums"
                        style={{ color: theme.textPrimary }}
                      >
                        {item.priceFormatted}
                      </span>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-3.5 text-sm font-semibold whitespace-nowrap transition-transform duration-150 active:scale-[0.98]"
                    style={{
                      backgroundColor: isBestSeller ? theme.buttonBg : theme.surfaceBg,
                      color: isBestSeller ? theme.buttonText : theme.textPrimary,
                      border: isBestSeller ? 'none' : `1px solid ${theme.borderSubtle}`,
                    }}
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Encomendar no WhatsApp</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* LINHA 2: CLÁSSICA — COM MOLDURA + ACETATO */}
        <div className="mt-12">
          <div>
            <h3 className="font-display text-xl font-semibold" style={{ color: theme.textPrimary }}>
              Linha Clássica — Com Moldura + Proteção Frontal em Acetato
            </h3>
            <p className="mt-1 text-sm" style={{ color: theme.textMuted }}>
              Moldura em madeira de reflorestamento com película protetora frontal cristalina em acetato.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CLASSIC_FRAME_OPTIONS.map((item) => {
              const unitMsg = `Olá! Quero encomendar um quadro da ${contextName} na medida ${item.dimensions} — Linha Clássica (Com Moldura + Acetato) por ${item.priceFormatted}.`;
              const kitMsg = item.kitPriceFormatted
                ? `Olá! Quero encomendar o Kit com 3 peças (${item.dimensions}) da ${contextName} — Linha Clássica (Com Moldura + Acetato) por ${item.kitPriceFormatted}.`
                : '';

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl p-6"
                  style={{
                    backgroundColor: theme.cardBg,
                    border: `1px solid ${theme.borderSubtle}`,
                  }}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="font-display text-2xl font-semibold tabular-nums"
                        style={{ color: theme.textPrimary }}
                      >
                        {item.dimensions}
                      </span>
                      <span className="text-xs font-medium" style={{ color: theme.textMuted }}>
                        1 unidade
                      </span>
                    </div>

                    <div className="mt-3">
                      <span
                        className="text-3xl font-bold tracking-tight tabular-nums"
                        style={{ color: theme.textPrimary }}
                      >
                        {item.priceFormatted}
                      </span>
                    </div>

                    {item.kitNote && (
                      <p
                        className="mt-3 text-sm font-medium leading-relaxed"
                        style={{ color: theme.accentHex }}
                      >
                        {item.kitNote}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 space-y-2.5">
                    {item.kitPriceFormatted && (
                      <a
                        href={buildWhatsAppUrl(kitMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold whitespace-nowrap transition-transform duration-150 active:scale-[0.98]"
                        style={{
                          backgroundColor: theme.buttonBg,
                          color: theme.buttonText,
                        }}
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Kit 3 peças no WhatsApp</span>
                      </a>
                    )}

                    <a
                      href={buildWhatsAppUrl(unitMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold whitespace-nowrap transition-transform duration-150 active:scale-[0.98]"
                      style={{
                        backgroundColor: item.kitPriceFormatted ? theme.surfaceBg : theme.buttonBg,
                        color: item.kitPriceFormatted ? theme.textPrimary : theme.buttonText,
                        border: item.kitPriceFormatted ? `1px solid ${theme.borderSubtle}` : 'none',
                      }}
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Encomendar no WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {showOrderNotice && (
          <p
            className="mt-6 text-xs leading-relaxed"
            style={{ color: theme.textMuted }}
          >
            {ORDER_CHECKOUT_NOTICE}
          </p>
        )}
      </div>
    </section>
  );
}
