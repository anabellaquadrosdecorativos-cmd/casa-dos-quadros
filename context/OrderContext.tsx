import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { FrameFinish } from '../data/collections';

export interface OrderCartItem {
  cartKey: string;
  artworkId: string;
  code: string;
  title: string;
  imageUrl: string;
  sizeId: string;
  sizeLabel: string;
  frameColor: FrameFinish | 'Borda Infinita';
  unitPrice: number;
  unitPriceFormatted: string;
  quantity: number;
}

interface OrderContextValue {
  items: OrderCartItem[];
  isDrawerOpen: boolean;
  totalCount: number;
  totalPrice: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<OrderCartItem, 'cartKey' | 'quantity'>) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeItem: (cartKey: string) => void;
  clearOrder: () => void;
}

const STORAGE_KEY = 'casa_dos_quadros_pedido_v1';

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<OrderCartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignora erro caso localStorage esteja indisponível
    }
  }, [items]);

  const addItem = (newItem: Omit<OrderCartItem, 'cartKey' | 'quantity'>) => {
    const cartKey = `${newItem.artworkId}__${newItem.sizeId}__${newItem.frameColor}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...newItem, cartKey, quantity: 1 }];
    });
  };

  const updateQuantity = (cartKey: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (cartKey: string) => {
    setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const clearOrder = () => {
    setItems([]);
  };

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = items.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0
  );

  return (
    <OrderContext.Provider
      value={{
        items,
        isDrawerOpen,
        totalCount,
        totalPrice,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error('useOrder precisa estar dentro de OrderProvider');
  }
  return ctx;
}
