import { ArrowDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, getCollectionBySlug, HOME_THEME } from '../data/collections';
import { Navbar } from '../components/Navbar';
import { FlowersGallerySection } from '../components/FlowersGallerySection';
import { DifferentialsSection } from '../components/DifferentialsSection';
import { PricingSection } from '../components/PricingSection';
import { Footer } from '../components/Footer';

export function FlowersPage() {
  const theme = getCollectionBySlug('casa')?.theme ?? HOME_THEME;

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200"
      style={{ backgroundColor: theme.pageBg, color: theme.textPrimary }}
    >
      <Navbar theme={theme} collectionTitle="Natureza & Flores" />

      <main className="flex-1">
        {/* Banner Hero da Categoria Natureza & Flores */}
        <section
          className="py-10 sm:py-14 lg:py-16"
          style={{ borderBottom: `1px solid ${theme.borderSubtle}` }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{ color: theme.accentHex }}
                >
                  Flores & Arranjos 3D · Árvores da Vida · Girassóis · Paisagens
                </p>

                <h1
                  className="mt-3 font-display text-3xl font-semibold tracking-tight leading-[1.12] sm:text-4xl lg:text-5xl"
                  style={{ color: theme.textPrimary, textWrap: 'balance' }}
                >
                  Quadros de Natureza e Flores com leveza, relevo e elegância
                </h1>

                <p
                  className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg"
                  style={{ color: theme.textMuted }}
                >
                  Composições florais em alto-relevo 3D, Árvores da Vida douradas, girassóis vibrantes e paisagens naturais em alta definição, com Borda Infinita ou Linha Clássica com moldura e acetato.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={buildWhatsAppUrl(
                      'Olá! Estou vendo a categoria Natureza & Flores na Casa dos Quadros e gostaria de atendimento.'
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
                    <span>Encomendar pelo WhatsApp</span>
                  </a>

                  <a
                    href="#quadros-de-flores"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap transition-colors"
                    style={{
                      color: theme.textPrimary,
                      border: `1px solid ${theme.borderSubtle}`,
                      backgroundColor: theme.surfaceBg,
                    }}
                  >
                    <span>Explorar Quadros</span>
                    <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div
                  className="h-full min-h-[240px] overflow-hidden rounded-2xl sm:min-h-[320px] flex items-center justify-center p-3"
                  style={{
                    backgroundColor: theme.surfaceBg,
                    border: `1px solid ${theme.borderSubtle}`,
                  }}
                >
                  <img
                    src="/assets/aistudio/flores__1__66bde460.jpeg"
                    alt="Quadro decorativo Flores Brancas e Douradas em Fundo Preto na sala"
                    referrerPolicy="no-referrer"
                    className="max-h-[340px] w-full rounded-xl object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <FlowersGallerySection theme={theme} />

        <PricingSection
          theme={theme}
          collectionTitle="Categoria Natureza & Flores"
          showOrderNotice={true}
        />

        <DifferentialsSection theme={theme} />
      </main>

      <Footer theme={theme} />
    </div>
  );
}
