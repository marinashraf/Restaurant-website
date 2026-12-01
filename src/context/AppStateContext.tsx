import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Product } from '@/data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface ToastMsg {
  id: number;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface AppState {
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  wishlist: string[];
  toasts: ToastMsg[];
  cartOpen: boolean;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isWished: (id: string) => boolean;
  openCart: () => void;
  closeCart: () => void;
  pushToast: (message: string, type?: ToastMsg['type']) => void;
  dismissToast: (id: number) => void;
}

const AppStateContext = createContext<AppState | null>(null);

let toastId = 0;

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [toasts, setToasts] = useState<ToastMsg[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const dismissToast = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, type: ToastMsg['type'] = 'success') => {
      const id = ++toastId;
      setToasts((t) => [...t, { id, message, type }]);
      window.setTimeout(() => dismissToast(id), 2600);
    },
    [dismissToast],
  );

  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + quantity }
              : i,
          );
        }
        return [...prev, { product, quantity }];
      });
      pushToast(`${product.name} added to cart`, 'success');
    },
    [pushToast],
  );

  const removeFromCart = useCallback(
    (id: string) => {
      setCart((prev) => prev.filter((i) => i.product.id !== id));
      pushToast('Item removed from cart', 'info');
    },
    [pushToast],
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.product.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.id === id ? { ...i, quantity } : i)),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        if (prev.includes(product.id)) {
          pushToast(`${product.name} removed from favorites`, 'info');
          return prev.filter((x) => x !== product.id);
        }
        pushToast(`${product.name} added to favorites`, 'success');
        return [...prev, product.id];
      });
    },
    [pushToast],
  );

  const isWished = useCallback(
    (id: string) => wishlist.includes(id),
    [wishlist],
  );

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const cartCount = useMemo(
    () => cart.reduce((sum, i) => sum + i.quantity, 0),
    [cart],
  );
  const cartTotal = useMemo(
    () => cart.reduce((sum, i) => sum + i.quantity * i.product.price, 0),
    [cart],
  );

  const value: AppState = {
    cart,
    cartCount,
    cartTotal,
    wishlist,
    toasts,
    cartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isWished,
    openCart,
    closeCart,
    pushToast,
    dismissToast,
  };

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useApp must be used within AppStateProvider');
  return ctx;
}
