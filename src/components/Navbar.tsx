import { Link, useLocation } from 'react-router-dom';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { buildWhatsAppUrl, CollectionTheme } from '../data/collections';
import { useOrder } from '../context/OrderContext';

interface NavbarProps {
  theme: CollectionTheme;
  isHeaderDark?: boolean;
  collectionTitle?: string;
}

export function Navbar({ theme, isHeaderDark, collectionTitle }: NavbarProps) {
  const { pathname } = useLocation();
  const { totalCount, openDrawer } = useOrder();

  const darkHeader = isHeaderDark ?? theme.isDark;
  const textColor = darkHeader ? '#F9FAFB' : theme.textPrimary;
  const borderColor = darkHeader ? 'rgba(255, 255, 255, 0.12)' : theme.borderSubtle;
  const subtleBtnBorder = darkHeader ? 'rgba(255, 255, 255, 0.22)' : theme.borderSubtle;

  const isChristianRoute = pathname === '/quadros-cristaos';
  const isSantaCeiaRoute = pathname === '/santa-ceia';
  const isCarsRoute = pathname === '/quadros-de-carros' || pathname === '/motores';
  const isAbstractRoute = pathname === '/quadros-abstratos';
  const isZenRoute = pathname === '/quadros-zen' || pathname === '/zen';
  const isLionsRoute = pathname === '/familia-de-leoes';
  const isPersonalizedRoute =
    pathname === '/quadros-personalizados' || pathname === '/personalizados';
  const isMusicRoute = pathname === '/quadros-de-musica';
  const isPopArtRoute = pathname === '/quadros-pop-art' || pathname === '/poprock';
  const isKitchenRoute = pathname === '/quadros-de-cozinha';
  const isFlowersRoute = pathname === '/quadros-de-flores';

  const whatsappMessage = collectionTitle
    ? `Olá! Estou vendo a ${collectionTitle} na Casa dos Quadros e gostaria de atendimento.`
    : 'Olá! Gostaria de conhecer os quadros da Casa dos Quadros.';

  return (
    <header
      className="sticky top-0 z-40 w-full backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: theme.headerBg,
        borderBottom: `1px solid ${borderColor}`,
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-1.5 sm:gap-3 lg:gap-4 px-2.5 sm:px-6 lg:px-8">
        {/* Zona 1: Marca */}
        <Link
          to="/"
          className="font-display text-[13px] font-semibold tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 sm:text-lg lg:text-xl"
          style={{ color: textColor }}
        >
          Casa dos Quadros
        </Link>

        {/* Zona 2: Links de navegação em linha única */}
        <nav
          aria-label="Menu principal"
          className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 xl:gap-4 text-[10.5px] font-medium sm:text-xs xl:text-sm min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <Link
            to="/quadros-cristaos"
            className={`whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 ${
              isChristianRoute ? 'underline underline-offset-4 font-semibold' : ''
            }`}
            style={{ color: isChristianRoute ? theme.accentHex : textColor }}
          >
            Cristãos
          </Link>

          <Link
            to="/santa-ceia"
            className={`whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 ${
              isSantaCeiaRoute ? 'underline underline-offset-4 font-semibold' : ''
            }`}
            style={{ color: isSantaCeiaRoute ? theme.accentHex : textColor }}
          >
            Santa Ceia
          </Link>

          <Link
            to="/quadros-de-carros"
            className={`whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 ${
              isCarsRoute ? 'underline underline-offset-4 font-semibold' : ''
            }`}
            style={{ color: isCarsRoute ? theme.accentHex : textColor }}
          >
            Carros
          </Link>

          <Link
            to="/quadros-abstratos"
            className={`whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 ${
              isAbstractRoute ? 'underline underline-offset-4 font-semibold' : ''
            }`}
            style={{ color: isAbstractRoute ? theme.accentHex : textColor }}
          >
            Abstratos
          </Link>

          <Link
            to="/quadros-zen"
            className={`whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 ${
              isZenRoute ? 'underline underline-offset-4 font-semibold' : ''
            }`}
            style={{ color: isZenRoute ? theme.accentHex : textColor }}
          >
            Zen
          </Link>

          <Link
            to="/familia-de-leoes"
            className={`whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 ${
              isLionsRoute ? 'underline underline-offset-4 font-semibold' : ''
            }`}
            style={{ color: isLionsRoute ? theme.accentHex : textColor }}
          >
            Leões
          </Link>

          <Link
            to="/quadros-de-musica"
            className={`whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 ${
              isMusicRoute ? 'underline underline-offset-4 font-semibold' : ''
            }`}
            style={{ color: isMusicRoute ? theme.accentHex : textColor }}
          >
            Música
          </Link>

          <Link
            to="/quadros-pop-art"
            className={`whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 ${
              isPopArtRoute ? 'underline underline-offset-4 font-semibold' : ''
            }`}
            style={{ color: isPopArtRoute ? theme.accentHex : textColor }}
          >
            Pop Art
          </Link>

          <Link
            to="/quadros-de-cozinha"
            className={`whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 ${
              isKitchenRoute ? 'underline underline-offset-4 font-semibold' : ''
            }`}
            style={{ color: isKitchenRoute ? theme.accentHex : textColor }}
          >
            Cozinha
          </Link>

          <Link
            to="/quadros-de-flores"
            className={`whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 ${
              isFlowersRoute ? 'underline underline-offset-4 font-semibold' : ''
            }`}
            style={{ color: isFlowersRoute ? theme.accentHex : textColor }}
          >
            Flores
          </Link>

          <Link
            to="/quadros-personalizados"
            className={`whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 ${
              isPersonalizedRoute ? 'underline underline-offset-4 font-semibold' : ''
            }`}
            style={{ color: isPersonalizedRoute ? theme.accentHex : textColor }}
          >
            Personalizados
          </Link>

          <Link
            to="/"
            className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
            style={{ color: textColor }}
          >
            Coleções
          </Link>
        </nav>

        {/* Zona 3: Pedido + Ação WhatsApp */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {totalCount > 0 && (
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Abrir Meu Pedido (${totalCount} itens)`}
              className="relative inline-flex h-8 sm:h-9 lg:h-10 items-center justify-center gap-1 rounded-lg px-1.5 sm:px-2.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-85"
              style={{
                color: textColor,
                border: `1px solid ${subtleBtnBorder}`,
              }}
            >
              <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{totalCount}</span>
            </button>
          )}

          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar no WhatsApp"
            className="inline-flex h-8 sm:h-9 lg:h-10 items-center justify-center gap-1.5 rounded-lg px-2 md:px-3.5 lg:px-4 text-xs font-semibold whitespace-nowrap shrink-0 transition-transform duration-150 active:scale-[0.98] sm:text-sm"
            style={{
              backgroundColor:
                darkHeader && theme.buttonBg === '#0F1E36' ? '#B59A5B' : theme.buttonBg,
              color:
                darkHeader && theme.buttonBg === '#0F1E36' ? '#0F1E36' : theme.buttonText,
            }}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
