import { useEffect } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CollectionTheme,
  ORDER_CHECKOUT_NOTICE,
} from '../data/collections';
import { formatCurrencyBRL } from '../data/christianCatalog';
import { useOrder } from '../context/OrderContext';

interface OrderDrawerProps {
  theme: CollectionTheme;
}

export function OrderDrawer({ theme }: OrderDrawerProps) {
  const {
    items,
    isDrawerOpen,
    totalCount,
    totalPrice,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearOrder,
  } = useOrder();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const summaryLines = items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.quantity}x "${item.title}" (${item.code}) — ${item.sizeLabel} | Acabamento: ${item.frameColor} — ${formatCurrencyBRL(item.unitPrice * item.quantity)}`
    )
    .join('\n');

  const whatsappMessage =
    items.length > 0
      ? `Olá! Gostaria de finalizar meu pedido na Casa dos Quadros:\n\n${summaryLines}\n\nTotal estimado: ${formatCurrencyBRL(totalPrice)}`
      : 'Olá! Gostaria de montar um pedido na Casa dos Quadros.';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Meu Pedido - Casa dos Quadros"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDrawer();
      }}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col shadow-2xl"
        style={{
          backgroundColor: theme.cardBg,
          color: theme.textPrimary,
          borderLeft: `1px solid ${theme.borderSubtle}`,
        }}
      >
        <div
          className="flex items-center justify-between gap-3 px-5 py-4"
          style={{ borderBottom: `1px solid ${theme.borderSubtle}` }}
        >
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 shrink-0" style={{ color: theme.accentHex }} aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-semibold leading-tight">
                Meu Pedido
              </h2>
              <p className="text-xs tabular-nums" style={{ color: theme.textMuted }}>
                {totalCount === 0
                  ? 'Nenhum quadro selecionado'
                  : `${totalCount} ${totalCount === 1 ? 'item selecionado' : 'itens selecionados'}`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Fechar resumo do pedido"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg cursor-pointer transition-opacity hover:opacity-75"
            style={{ backgroundColor: theme.surfaceBg, color: theme.textPrimary }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-10 w-10 opacity-30" aria-hidden="true" />
              <p className="mt-3 font-display text-base font-semibold">
                Seu pedido está vazio
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed" style={{ color: theme.textMuted }}>
                Escolha a medida e a cor da moldura nos quadros da loja e clique em “Adicionar ao Pedido”.
              </p>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {items.map((item) => (
                <li
                  key={item.cartKey}
                  className="flex gap-3 rounded-xl p-3"
                  style={{
                    backgroundColor: theme.surfaceBg,
                    border: `1px solid ${theme.borderSubtle}`,
                  }}
                >
                  <div
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-lg flex items-center justify-center p-1"
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: `1px solid ${theme.borderSubtle}`,
                    }}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold leading-snug truncate">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[11px] leading-snug" style={{ color: theme.textMuted }}>
                          {item.sizeLabel} · {item.frameColor}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.cartKey)}
                        aria-label={`Remover ${item.title}`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md opacity-70 hover:opacity-100 cursor-pointer"
                        style={{ color: theme.textMuted }}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div
                        className="inline-flex items-center rounded-lg"
                        style={{
                          backgroundColor: theme.cardBg,
                          border: `1px solid ${theme.borderSubtle}`,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, -1)}
                          aria-label="Diminuir quantidade"
                          className="inline-flex h-7 w-7 items-center justify-center cursor-pointer"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, 1)}
                          aria-label="Aumentar quantidade"
                          className="inline-flex h-7 w-7 items-center justify-center cursor-pointer"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm font-bold tabular-nums">
                        {formatCurrencyBRL(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div
            className="px-5 py-4 space-y-3"
            style={{
              backgroundColor: theme.surfaceBg,
              borderTop: `1px solid ${theme.borderSubtle}`,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium" style={{ color: theme.textMuted }}>
                Subtotal estimado
              </span>
              <span className="text-xl font-bold tabular-nums">
                {formatCurrencyBRL(totalPrice)}
              </span>
            </div>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold whitespace-nowrap transition-transform duration-150 active:scale-[0.98]"
              style={{
                backgroundColor: theme.buttonBg,
                color: theme.buttonText,
              }}
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Finalizar Pedido no WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={clearOrder}
              className="w-full text-center text-[11px] font-medium underline underline-offset-2 opacity-75 hover:opacity-100 cursor-pointer"
              style={{ color: theme.textMuted }}
            >
              Limpar itens do pedido
            </button>

            <p
              className="pt-1 text-[11px] leading-relaxed"
              style={{ color: theme.textMuted }}
            >
              {ORDER_CHECKOUT_NOTICE}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
