import { useEffect, useState } from 'react';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CollectionConfig } from '../data/collections';
import { Navbar } from '../components/Navbar';
import { ArtworkGallery } from '../components/ArtworkGallery';
import { ChristianGallerySection } from '../components/ChristianGallerySection';
import { CarsGallerySection } from '../components/CarsGallerySection';
import { PersonalizedGallerySection } from '../components/PersonalizedGallerySection';
import { PopArtGallerySection } from '../components/PopArtGallerySection';
import { ZenGallerySection } from '../components/ZenGallerySection';
import { DifferentialsSection } from '../components/DifferentialsSection';
import { PricingSection } from '../components/PricingSection';
import { Footer } from '../components/Footer';

interface CollectionPageProps {
  collection: CollectionConfig;
}

export function CollectionPage({ collection }: CollectionPageProps) {
  const [selectedSubtheme, setSelectedSubtheme] = useState<string>('Todos');
  const { theme } = collection;

  useEffect(() => {
    setSelectedSubtheme('Todos');
  }, [collection.slug]);

  const isEmpresas = collection.slug === 'empresas';

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200"
      style={{ backgroundColor: theme.pageBg, color: theme.textPrimary }}
    >
      <Navbar
        theme={theme}
        isHeaderDark={theme.isDark || isEmpresas}
        collectionTitle={collection.title}
      />

      <main className="flex-1">
        {/* Banner Principal (Hero) */}
        <section
          className="py-10 sm:py-16 lg:py-20"
          style={{
            backgroundColor: isEmpresas ? '#0F1E36' : theme.pageBg,
            borderBottom: `1px solid ${theme.borderSubtle}`,
          }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{
                    color: isEmpresas ? '#C8B074' : theme.accentHex,
                  }}
                >
                  {collection.subthemes.join(' · ')}
                </p>

                <h1
                  className="mt-3 font-display text-3xl font-semibold tracking-tight leading-[1.12] sm:text-4xl lg:text-5xl"
                  style={{
                    color: isEmpresas ? '#FFFFFF' : theme.textPrimary,
                    textWrap: 'balance',
                  }}
                >
                  {collection.title}
                </h1>

                <p
                  className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg"
                  style={{
                    color: isEmpresas ? '#CBD5E1' : theme.textMuted,
                  }}
                >
                  Impressão fotográfica de alta definição e acabamento premium — {collection.tagline.toLowerCase()}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={buildWhatsAppUrl(
                      `Olá! Tenho interesse na ${collection.title} da Casa dos Quadros. Gostaria de ver opções e fazer um pedido.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold whitespace-nowrap transition-transform duration-150 active:scale-[0.98]"
                    style={{
                      backgroundColor: isEmpresas ? '#C8B074' : theme.buttonBg,
                      color: isEmpresas ? '#0F1E36' : theme.buttonText,
                    }}
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Encomendar pelo WhatsApp</span>
                  </a>

                  <a
                    href="#galeria"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap transition-colors"
                    style={{
                      color: isEmpresas ? '#F8FAFC' : theme.textPrimary,
                      border: `1px solid ${
                        isEmpresas ? 'rgba(255,255,255,0.24)' : theme.borderSubtle
                      }`,
                      backgroundColor: isEmpresas ? 'rgba(255,255,255,0.06)' : theme.surfaceBg,
                    }}
                  >
                    <span>Ver Galeria</span>
                    <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div
                  className="h-full min-h-[250px] overflow-hidden rounded-2xl sm:min-h-[330px]"
                  style={{
                    border: `1px solid ${
                      isEmpresas ? 'rgba(255,255,255,0.16)' : theme.borderSubtle
                    }`,
                  }}
                >
                  <img
                    src={collection.heroImage}
                    alt={collection.heroImageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subcategorias + Galeria de Quadros */}
        {collection.slug === 'fe' ? (
          <div id="galeria">
            <ChristianGallerySection theme={theme} />
          </div>
        ) : collection.slug === 'motores' ? (
          <div id="galeria">
            <CarsGallerySection theme={theme} />
          </div>
        ) : collection.slug === 'personalizados' ? (
          <div id="galeria">
            <PersonalizedGallerySection theme={theme} />
          </div>
        ) : collection.slug === 'poprock' ? (
          <div id="galeria">
            <PopArtGallerySection theme={theme} />
          </div>
        ) : collection.slug === 'zen' ? (
          <div id="galeria">
            <ZenGallerySection theme={theme} />
          </div>
        ) : (
          <ArtworkGallery
            collection={collection}
            selectedSubtheme={selectedSubtheme}
            onSelectSubtheme={setSelectedSubtheme}
          />
        )}

        {/* Tabela de Tamanhos e Preços */}
        <PricingSection
          theme={theme}
          collectionTitle={collection.title}
          showOrderNotice={true}
        />

        {/* Diferenciais */}
        <DifferentialsSection theme={theme} />
      </main>

      <Footer theme={theme} />
    </div>
  );
}
