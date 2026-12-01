import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppStateContext';

export default function CartDrawer() {
  const {
    cartOpen,
    closeCart,
    cart,
    cartTotal,
    cartCount,
    updateQuantity,
    removeFromCart,
    clearCart,
    pushToast,
  } = useApp();

  const delivery = cart.length > 0 ? 2.99 : 0;
  const total = cartTotal + delivery;

  const checkout = () => {
    pushToast('Order placed! (demo only)', 'success');
    clearCart();
    closeCart();
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[90] bg-charcoal-950/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed right-0 top-0 z-[95] flex h-full w-full max-w-md flex-col bg-cream-50 shadow-card"
          >
            <div className="flex items-center justify-between border-b border-charcoal-100 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-ember-500" />
                <h3 className="font-display text-2xl">Your Cart</h3>
                <span className="rounded-full bg-ember-100 px-2.5 py-0.5 text-xs font-bold text-ember-700">
                  {cartCount}
                </span>
              </div>
              <button
                onClick={closeCart}
                className="grid h-9 w-9 place-items-center rounded-full bg-charcoal-100 text-charcoal-700 transition hover:bg-charcoal-900 hover:text-cream-50"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-cream-100">
                  <ShoppingBag className="h-9 w-9 text-charcoal-300" />
                </div>
                <p className="font-display text-2xl">Your cart is empty</p>
                <p className="text-sm text-charcoal-500">
                  Add some delicious items to get started.
                </p>
                <button onClick={closeCart} className="btn-primary mt-2">
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-3 rounded-2xl bg-white p-3 shadow-soft"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover"
                      />
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold leading-tight text-charcoal-900">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-charcoal-400 transition hover:text-flame-500"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-sm text-ember-600 font-semibold">
                          ${item.product.price.toFixed(2)}
                        </p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-full bg-cream-100 p-1">
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity - 1)
                              }
                              className="grid h-7 w-7 place-items-center rounded-full bg-white text-charcoal-700 shadow-soft transition hover:bg-ember-100"
                              aria-label="Decrease"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm font-bold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity + 1)
                              }
                              className="grid h-7 w-7 place-items-center rounded-full bg-white text-charcoal-700 shadow-soft transition hover:bg-ember-100"
                              aria-label="Increase"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-charcoal-900">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-charcoal-100 px-6 py-5">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-charcoal-500">
                      <span>Subtotal</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-charcoal-500">
                      <span>Delivery</span>
                      <span>${delivery.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t border-dashed border-charcoal-200 pt-2 text-base font-bold text-charcoal-900">
                      <span>Total</span>
                      <span className="text-ember-600">${total.toFixed(2)}</span>
                    </div>
                  </div>
                  <button onClick={checkout} className="btn-primary mt-4 w-full">
                    Checkout <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
