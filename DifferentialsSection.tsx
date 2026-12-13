import { Layers, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { CollectionTheme } from '../data/collections';

interface DifferentialsSectionProps {
  theme: CollectionTheme;
}

const DIFFERENTIALS = [
  {
    icon: Sparkles,
    title: 'Impressão Fotográfica HD',
    description:
      'Alta definição com tintas duráveis e cores fiéis, valorizando cada traço e fotografia.',
  },
  {
    icon: Layers,
    title: 'Borda Infinita ou Moldura + Acetato',
    description:
      'Grandes formatos sem moldura prontos para pendurar ou linha clássica com madeira e acetato protetor.',
  },
  {
    icon: MessageCircle,
    title: 'Atendimento Personalizado',
    description:
      'Nossa equipe orienta você na escolha de medidas, molduras e composições sob medida pelo WhatsApp.',
  },
  {
    icon: ShieldCheck,
    title: 'Acabamento e Garantia',
    description:
      'Produção artesanal cuidadosa com envio protegido e reposição garantida contra avarias.',
  },
];

export function DifferentialsSection({ theme }: DifferentialsSectionProps) {
  return (
    <section
      className="py-12 sm:py-16"
      style={{
        backgroundColor: theme.surfaceBg,
        borderTop: `1px solid ${theme.borderSubtle}`,
        borderBottom: `1px solid ${theme.borderSubtle}`,
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider uppercase" style={{ color: theme.accentHex }}>
            Diferenciais Casa dos Quadros
          </p>
          <h2
            className="mt-1.5 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: theme.textPrimary }}
          >
            Qualidade de estúdio em cada detalhe
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl p-6"
                style={{
                  backgroundColor: theme.cardBg,
                  border: `1px solid ${theme.borderSubtle}`,
                }}
              >
                <div
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: theme.surfaceBg,
                    color: theme.accentHex,
                  }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3
                  className="mt-4 text-base font-semibold"
                  style={{ color: theme.textPrimary }}
                >
                  {item.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: theme.textMuted }}
                >
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
