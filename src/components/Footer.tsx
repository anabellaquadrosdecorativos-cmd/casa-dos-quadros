import { Link } from 'react-router-dom';
import { CreditCard, ShieldCheck } from 'lucide-react';
import { COLLECTIONS, CollectionTheme } from '../data/collections';

interface FooterProps {
  theme: CollectionTheme;
}

export function Footer({ theme }: FooterProps) {
  return (
    <footer
      className="py-12 sm:py-16"
      style={{
        backgroundColor: theme.surfaceBg,
        borderTop: `1px solid ${theme.borderSubtle}`,
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              to="/"
              className="font-display text-xl font-semibold tracking-tight"
              style={{ color: theme.textPrimary }}
            >
              Casa dos Quadros
            </Link>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: theme.textMuted }}>
              Impressão fotográfica de alta definição com linhas Borda Infinita e Clássica com moldura e acetato, produzida sob medida para o seu ambiente.
            </p>
          </div>

          <div className="md:col-span-5">
            <h3
              className="text-xs font-semibold tracking-wider uppercase"
              style={{ color: theme.textPrimary }}
            >
              Nossas 8 Coleções
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <li>
                <Link
                  to="/quadros-cristaos"
                  className="text-sm font-semibold transition-opacity hover:opacity-75"
                  style={{ color: theme.accentHex }}
                >
                  Quadros Cristãos
                </Link>
              </li>
              <li>
                <Link
                  to="/santa-ceia"
                  className="text-sm font-semibold transition-opacity hover:opacity-75"
                  style={{ color: theme.accentHex }}
                >
                  Santa Ceia
                </Link>
              </li>
              <li>
                <Link
                  to="/quadros-de-carros"
                  className="text-sm font-semibold transition-opacity hover:opacity-75"
                  style={{ color: theme.accentHex }}
                >
                  Quadros de Carros
                </Link>
              </li>
              <li>
                <Link
                  to="/quadros-abstratos"
                  className="text-sm font-semibold transition-opacity hover:opacity-75"
                  style={{ color: theme.accentHex }}
                >
                  Quadros Abstratos
                </Link>
              </li>
              <li>
                <Link
                  to="/quadros-zen"
                  className="text-sm font-semibold transition-opacity hover:opacity-75"
                  style={{ color: theme.accentHex }}
                >
                  Quadros Zen
                </Link>
              </li>
              <li>
                <Link
                  to="/familia-de-leoes"
                  className="text-sm font-semibold transition-opacity hover:opacity-75"
                  style={{ color: theme.accentHex }}
                >
                  Família de Leões
                </Link>
              </li>
              <li>
                <Link
                  to="/quadros-de-musica"
                  className="text-sm font-semibold transition-opacity hover:opacity-75"
                  style={{ color: theme.accentHex }}
                >
                  Quadros de Música
                </Link>
              </li>
              <li>
                <Link
                  to="/quadros-pop-art"
                  className="text-sm font-semibold transition-opacity hover:opacity-75"
                  style={{ color: theme.accentHex }}
                >
                  Quadros Pop Art
                </Link>
              </li>
              <li>
                <Link
                  to="/quadros-de-cozinha"
                  className="text-sm font-semibold transition-opacity hover:opacity-75"
                  style={{ color: theme.accentHex }}
                >
                  Quadros de Cozinha
                </Link>
              </li>
              <li>
                <Link
                  to="/quadros-de-flores"
                  className="text-sm font-semibold transition-opacity hover:opacity-75"
                  style={{ color: theme.accentHex }}
                >
                  Natureza & Flores
                </Link>
              </li>
              <li>
                <Link
                  to="/quadros-personalizados"
                  className="text-sm font-semibold transition-opacity hover:opacity-75"
                  style={{ color: theme.accentHex }}
                >
                  Quadros Personalizados
                </Link>
              </li>
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link
                    to={col.path}
                    className="text-sm transition-opacity hover:opacity-75"
                    style={{ color: theme.textMuted }}
                  >
                    {col.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-5">
            <div>
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 shrink-0" style={{ color: theme.accentHex }} aria-hidden="true" />
                <h3
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{ color: theme.textPrimary }}
                >
                  Atendimento e Pagamento
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: theme.textMuted }}>
                Condições combinadas diretamente no atendimento via Pix ou cartão em até 12x.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: theme.accentHex }} aria-hidden="true" />
                <h3
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{ color: theme.textPrimary }}
                >
                  Garantia Casa dos Quadros
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: theme.textMuted }}>
                Embalagem reforçada e reposição garantida em caso de qualquer avaria no transporte.
              </p>
            </div>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col items-start justify-between gap-4 pt-6 text-xs sm:flex-row sm:items-center"
          style={{
            borderTop: `1px solid ${theme.borderSubtle}`,
            color: theme.textMuted,
          }}
        >
          <p>© {new Date().getFullYear()} Casa dos Quadros. Todos os direitos reservados.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/" className="hover:underline">
              Página Inicial
            </Link>
            <span aria-hidden="true">·</span>
            <span>Atendimento via WhatsApp</span>
            <span aria-hidden="true">·</span>
            <Link to="/admin" className="hover:underline">
              Painel Administrativo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
