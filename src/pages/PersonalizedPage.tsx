import { ArrowDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, getCollectionBySlug, HOME_THEME } from '../data/collections';
import { Navbar } from '../components/Navbar';
import { PersonalizedGallerySection } from '../components/PersonalizedGallerySection';
import { DifferentialsSection } from '../components/DifferentialsSection';
import { PricingSection } from '../components/PricingSection';
import { Footer } from '../components/Footer';

export function PersonalizedPage() {
  const theme = getCollectionBySlug('personalizados')?.theme ?? HOME_THEME;

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200"
      style={{ backgroundColor: theme.pageBg, color: theme.textPrimary }}
    >
      <Navbar theme={theme} collectionTitle="Quadros Personalizados" />

      <main className="flex-1">
        {/* Banner Hero da Categoria Quadros Personalizados */}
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
                  Família & Pets · Bebês & Crianças · Casais & Momentos · Retratos Artísticos
                </p>

                <h1
                  className="mt-3 font-display text-3xl font-semibold tracking-tight leading-[1.12] sm:text-4xl lg:text-5xl"
                  style={{ color: theme.textPrimary, textWrap: 'balance' }}
                >
                  Quadros Personalizados com suas fotos e memórias em alta definição
                </h1>

                <p
                  className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg"
                  style={{ color: theme.textMuted }}
                >
                  Eternize momentos de família, bebês, casais e pets com impressão fotográfica premium, acabamento Borda Infinita em grandes formatos e Linha Clássica com moldura e acetato.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={buildWhatsAppUrl(
                      'Olá! Estou vendo a categoria Quadros Personalizados na Casa dos Quadros e gostaria de enviar minha foto para orçamento.'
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
                    <span>Enviar Foto no WhatsApp</span>
                  </a>

                  <a
                    href="#quadros-personalizados"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap transition-colors"
                    style={{
                      color: theme.textPrimary,
                      border: `1px solid ${theme.borderSubtle}`,
                      backgroundColor: theme.surfaceBg,
                    }}
                  >
                    <span>Explorar Modelos</span>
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
                    src="/assets/aistudio/personalizadas__3__c6918ce5.webp"
                    alt="Quadro personalizado em estilo pop art com casal, gato, buldogue e husky"
                    referrerPolicy="no-referrer"
                    className="max-h-[340px] w-full rounded-xl object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <PersonalizedGallerySection theme={theme} />

        <PricingSection
          theme={theme}
          collectionTitle="Categoria Quadros Personalizados"
          showOrderNotice={true}
        />

        <DifferentialsSection theme={theme} />
      </main>

      <Footer theme={theme} />
    </div>
  );
}
