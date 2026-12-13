import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  COLLECTIONS,
  HOME_HERO_IMAGE,
  HOME_THEME,
} from '../data/collections';
import { Navbar } from '../components/Navbar';
import { ChristianGallerySection } from '../components/ChristianGallerySection';
import { CarsGallerySection } from '../components/CarsGallerySection';
import { AbstractGallerySection } from '../components/AbstractGallerySection';
import { ZenGallerySection } from '../components/ZenGallerySection';
import { LionsGallerySection } from '../components/LionsGallerySection';
import { PersonalizedGallerySection } from '../components/PersonalizedGallerySection';
import { MusicGallerySection } from '../components/MusicGallerySection';
import { PopArtGallerySection } from '../components/PopArtGallerySection';
import { KitchenGallerySection } from '../components/KitchenGallerySection';
import { FlowersGallerySection } from '../components/FlowersGallerySection';
import { SantaCeiaGallerySection } from '../components/SantaCeiaGallerySection';
import { DifferentialsSection } from '../components/DifferentialsSection';
import { PricingSection } from '../components/PricingSection';
import { Footer } from '../components/Footer';

type VitrineTab =
  | 'cristaos'
  | 'santaceia'
  | 'carros'
  | 'abstratos'
  | 'zen'
  | 'leoes'
  | 'musica'
  | 'popart'
  | 'cozinha'
  | 'flores'
  | 'personalizados'
  | 'colecoes';

export function HomePage() {
  const theme = HOME_THEME;
  const [vitrineTab, setVitrineTab] = useState<VitrineTab>('cristaos');

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: theme.pageBg, color: theme.textPrimary }}
    >
      <Navbar theme={theme} />

      <main className="flex-1">
        {/* Hero Principal */}
        <section
          className="py-10 sm:py-16 lg:py-20"
          style={{ borderBottom: `1px solid ${theme.borderSubtle}` }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{ color: theme.accentHex }}
                >
                  Casa dos Quadros · Galeria Online
                </p>

                <h1
                  className="mt-3 font-display text-3xl font-semibold tracking-tight leading-[1.12] sm:text-4xl lg:text-5xl"
                  style={{ color: theme.textPrimary, textWrap: 'balance' }}
                >
                  Impressão fotográfica de alta definição com acabamento premium
                </h1>

                <p
                  className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg"
                  style={{ color: theme.textMuted }}
                >
                  Escolha entre quadros Borda Infinita em grandes formatos ou a Linha Clássica com moldura e proteção frontal em acetato.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={buildWhatsAppUrl(
                      'Olá! Estou na página inicial da Casa dos Quadros e gostaria de ajuda para escolher meus quadros.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold whitespace-nowrap transition-transform duration-150 active:scale-[0.98]"
                    style={{
                      backgroundColor: theme.buttonBg,
                      color: theme.buttonText,
                    }}
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Encomendar no WhatsApp</span>
                  </a>

                  <a
                    href="#vitrine"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap transition-colors"
                    style={{
                      color: theme.textPrimary,
                      border: `1px solid ${theme.borderSubtle}`,
                      backgroundColor: theme.surfaceBg,
                    }}
                  >
                    <span>Explorar Vitrine</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div
                  className="h-full min-h-[260px] overflow-hidden rounded-2xl sm:min-h-[340px]"
                  style={{ border: `1px solid ${theme.borderSubtle}` }}
                >
                  <img
                    src={HOME_HERO_IMAGE}
                    alt="Sala de estar elegante com trio de quadros decorativos da Casa dos Quadros em moldura preta e dourada"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Barra de Abas da Vitrine */}
        <section
          id="vitrine"
          className="pt-10 sm:pt-12"
          style={{ borderBottom: `1px solid ${theme.borderSubtle}` }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{ color: theme.accentHex }}
                >
                  Vitrine da Loja
                </p>
                <h2
                  className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
                  style={{ color: theme.textPrimary }}
                >
                  Escolha por categoria ou coleção
                </h2>
              </div>

              <div
                className="flex flex-wrap rounded-xl p-1 self-start gap-1"
                role="tablist"
                aria-label="Alternar vitrine da loja"
                style={{
                  backgroundColor: theme.surfaceBg,
                  border: `1px solid ${theme.borderSubtle}`,
                }}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={vitrineTab === 'cristaos'}
                  onClick={() => setVitrineTab('cristaos')}
                  className="h-9 sm:h-10 rounded-lg px-3 sm:px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:text-sm"
                  style={{
                    backgroundColor:
                      vitrineTab === 'cristaos' ? theme.pillActiveBg : 'transparent',
                    color:
                      vitrineTab === 'cristaos' ? theme.pillActiveText : theme.textPrimary,
                  }}
                >
                  Quadros Cristãos
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={vitrineTab === 'santaceia'}
                  onClick={() => setVitrineTab('santaceia')}
                  className="h-9 sm:h-10 rounded-lg px-3 sm:px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:text-sm"
                  style={{
                    backgroundColor:
                      vitrineTab === 'santaceia' ? theme.pillActiveBg : 'transparent',
                    color:
                      vitrineTab === 'santaceia' ? theme.pillActiveText : theme.textPrimary,
                  }}
                >
                  Santa Ceia
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={vitrineTab === 'carros'}
                  onClick={() => setVitrineTab('carros')}
                  className="h-9 sm:h-10 rounded-lg px-3 sm:px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:text-sm"
                  style={{
                    backgroundColor:
                      vitrineTab === 'carros' ? theme.pillActiveBg : 'transparent',
                    color:
                      vitrineTab === 'carros' ? theme.pillActiveText : theme.textPrimary,
                  }}
                >
                  Quadros de Carros
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={vitrineTab === 'abstratos'}
                  onClick={() => setVitrineTab('abstratos')}
                  className="h-9 sm:h-10 rounded-lg px-3 sm:px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:text-sm"
                  style={{
                    backgroundColor:
                      vitrineTab === 'abstratos' ? theme.pillActiveBg : 'transparent',
                    color:
                      vitrineTab === 'abstratos' ? theme.pillActiveText : theme.textPrimary,
                  }}
                >
                  Quadros Abstratos
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={vitrineTab === 'zen'}
                  onClick={() => setVitrineTab('zen')}
                  className="h-9 sm:h-10 rounded-lg px-3 sm:px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:text-sm"
                  style={{
                    backgroundColor:
                      vitrineTab === 'zen' ? theme.pillActiveBg : 'transparent',
                    color:
                      vitrineTab === 'zen' ? theme.pillActiveText : theme.textPrimary,
                  }}
                >
                  Quadros Zen
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={vitrineTab === 'leoes'}
                  onClick={() => setVitrineTab('leoes')}
                  className="h-9 sm:h-10 rounded-lg px-3 sm:px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:text-sm"
                  style={{
                    backgroundColor:
                      vitrineTab === 'leoes' ? theme.pillActiveBg : 'transparent',
                    color:
                      vitrineTab === 'leoes' ? theme.pillActiveText : theme.textPrimary,
                  }}
                >
                  Família de Leões
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={vitrineTab === 'musica'}
                  onClick={() => setVitrineTab('musica')}
                  className="h-9 sm:h-10 rounded-lg px-3 sm:px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:text-sm"
                  style={{
                    backgroundColor:
                      vitrineTab === 'musica' ? theme.pillActiveBg : 'transparent',
                    color:
                      vitrineTab === 'musica' ? theme.pillActiveText : theme.textPrimary,
                  }}
                >
                  Quadros de Música
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={vitrineTab === 'popart'}
                  onClick={() => setVitrineTab('popart')}
                  className="h-9 sm:h-10 rounded-lg px-3 sm:px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:text-sm"
                  style={{
                    backgroundColor:
                      vitrineTab === 'popart' ? theme.pillActiveBg : 'transparent',
                    color:
                      vitrineTab === 'popart' ? theme.pillActiveText : theme.textPrimary,
                  }}
                >
                  Quadros Pop Art
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={vitrineTab === 'cozinha'}
                  onClick={() => setVitrineTab('cozinha')}
                  className="h-9 sm:h-10 rounded-lg px-3 sm:px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:text-sm"
                  style={{
                    backgroundColor:
                      vitrineTab === 'cozinha' ? theme.pillActiveBg : 'transparent',
                    color:
                      vitrineTab === 'cozinha' ? theme.pillActiveText : theme.textPrimary,
                  }}
                >
                  Quadros de Cozinha
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={vitrineTab === 'flores'}
                  onClick={() => setVitrineTab('flores')}
                  className="h-9 sm:h-10 rounded-lg px-3 sm:px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:text-sm"
                  style={{
                    backgroundColor:
                      vitrineTab === 'flores' ? theme.pillActiveBg : 'transparent',
                    color:
                      vitrineTab === 'flores' ? theme.pillActiveText : theme.textPrimary,
                  }}
                >
                  Natureza & Flores
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={vitrineTab === 'personalizados'}
                  onClick={() => setVitrineTab('personalizados')}
                  className="h-9 sm:h-10 rounded-lg px-3 sm:px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:text-sm"
                  style={{
                    backgroundColor:
                      vitrineTab === 'personalizados' ? theme.pillActiveBg : 'transparent',
                    color:
                      vitrineTab === 'personalizados' ? theme.pillActiveText : theme.textPrimary,
                  }}
                >
                  Quadros Personalizados
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={vitrineTab === 'colecoes'}
                  onClick={() => setVitrineTab('colecoes')}
                  className="h-9 sm:h-10 rounded-lg px-3 sm:px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:text-sm"
                  style={{
                    backgroundColor:
                      vitrineTab === 'colecoes' ? theme.pillActiveBg : 'transparent',
                    color:
                      vitrineTab === 'colecoes' ? theme.pillActiveText : theme.textPrimary,
                  }}
                >
                  Todas as 8 Coleções
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Aba Ativa: Quadros Cristãos */}
        {vitrineTab === 'cristaos' && (
          <ChristianGallerySection theme={theme} compactHeader={true} />
        )}

        {/* Aba Ativa: Santa Ceia */}
        {vitrineTab === 'santaceia' && (
          <SantaCeiaGallerySection theme={theme} compactHeader={true} />
        )}

        {/* Aba Ativa: Quadros de Carros */}
        {vitrineTab === 'carros' && (
          <CarsGallerySection theme={theme} compactHeader={true} />
        )}

        {/* Aba Ativa: Quadros Abstratos */}
        {vitrineTab === 'abstratos' && (
          <AbstractGallerySection theme={theme} compactHeader={true} />
        )}

        {/* Aba Ativa: Quadros Zen */}
        {vitrineTab === 'zen' && (
          <ZenGallerySection theme={theme} compactHeader={true} />
        )}

        {/* Aba Ativa: Família de Leões */}
        {vitrineTab === 'leoes' && (
          <LionsGallerySection theme={theme} compactHeader={true} />
        )}

        {/* Aba Ativa: Quadros de Música */}
        {vitrineTab === 'musica' && (
          <MusicGallerySection theme={theme} compactHeader={true} />
        )}

        {/* Aba Ativa: Quadros Pop Art */}
        {vitrineTab === 'popart' && (
          <PopArtGallerySection theme={theme} compactHeader={true} />
        )}

        {/* Aba Ativa: Quadros de Cozinha */}
        {vitrineTab === 'cozinha' && (
          <KitchenGallerySection theme={theme} compactHeader={true} />
        )}

        {/* Aba Ativa: Natureza & Flores */}
        {vitrineTab === 'flores' && (
          <FlowersGallerySection theme={theme} compactHeader={true} />
        )}

        {/* Aba Ativa: Quadros Personalizados */}
        {vitrineTab === 'personalizados' && (
          <PersonalizedGallerySection theme={theme} compactHeader={true} />
        )}

        {/* Vitrine das 8 Coleções (sempre acessível pela aba ou logo abaixo como resumo elegante) */}
        <section
          id="colecoes"
          className="py-12 sm:py-16"
          style={
            vitrineTab !== 'colecoes'
              ? {
                  backgroundColor: theme.surfaceBg,
                  borderTop: `1px solid ${theme.borderSubtle}`,
                }
              : undefined
          }
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{ color: theme.accentHex }}
                >
                  Curadoria Exclusiva
                </p>
                <h2
                  className="mt-1.5 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
                  style={{ color: theme.textPrimary }}
                >
                  Explore nossas 8 coleções temáticas
                </h2>
              </div>
              <p className="text-sm max-w-md" style={{ color: theme.textMuted }}>
                Toque em qualquer coleção para conferir artes exclusivas, tamanhos disponíveis e atendimento direto no WhatsApp.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {COLLECTIONS.map((col, idx) => (
                <Link
                  key={col.slug}
                  to={col.path}
                  className="group flex flex-col justify-between rounded-xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: theme.cardBg,
                    border: `1px solid ${theme.borderSubtle}`,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="text-xs font-semibold tabular-nums"
                        style={{ color: theme.accentHex }}
                      >
                        0{idx + 1}
                      </span>
                      <div className="flex items-center gap-1" aria-hidden="true">
                        {col.swatchColors.map((hex) => (
                          <span
                            key={hex}
                            className="h-3.5 w-3.5 rounded-sm border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <h3
                      className="mt-4 font-display text-lg font-semibold leading-snug group-hover:underline"
                      style={{ color: theme.textPrimary }}
                    >
                      {col.title}
                    </h3>

                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: theme.textMuted }}
                    >
                      {col.tagline}
                    </p>

                    <p
                      className="mt-4 text-xs leading-relaxed"
                      style={{ color: theme.textMuted }}
                    >
                      {col.subthemes.join(' · ')}
                    </p>
                  </div>

                  <div
                    className="mt-5 flex items-center justify-between pt-4 text-xs font-semibold"
                    style={{
                      borderTop: `1px solid ${theme.borderSubtle}`,
                      color: theme.textPrimary,
                    }}
                  >
                    <span>Ver coleção</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <DifferentialsSection theme={theme} />
        <PricingSection theme={theme} showOrderNotice={false} />
      </main>

      <Footer theme={theme} />
    </div>
  );
}
