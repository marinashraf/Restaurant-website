import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X, Flame, Heart } from 'lucide-react';
import { useApp } from '@/context/AppStateContext';

const links = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const { cartCount, openCart, wishlist } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const go = (path: string) => {
    setMobileOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass border-b border-charcoal-100 shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x section-pad flex h-18 items-center justify-between py-4">
        <button
          onClick={() => go('/')}
          className="flex items-center gap-2.5"
        >
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-ember-500 to-flame-500 text-white shadow-glow">
            <Flame className="h-5 w-5" />
          </span>
          <span className="font-display text-2xl tracking-wide text-charcoal-900">
            EMBER <span className="text-ember-500">&amp;</span> OIL
          </span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = location.pathname === l.path;
            return (
              <li key={l.path}>
                <button
                  onClick={() => go(l.path)}
                  className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'text-ember-600'
                      : 'text-charcoal-600 hover:text-charcoal-900'
                  }`}
                >
                  {l.label}
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-ember-100"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            to="/menu"
            state={{ focusWishlist: true }}
            className="relative hidden h-11 w-11 place-items-center rounded-full bg-cream-100 text-charcoal-700 transition hover:bg-ember-100 hover:text-ember-600 sm:grid"
            aria-label="Favorites"
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-flame-500 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            onClick={openCart}
            className="relative grid h-11 w-11 place-items-center rounded-full bg-charcoal-900 text-cream-50 transition hover:bg-ember-500"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-5 w-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-flame-500 text-[10px] font-bold text-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full bg-cream-100 text-charcoal-700 md:hidden"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden md:hidden"
          >
            <ul className="container-x section-pad flex flex-col gap-1 pb-5">
              {links.map((l) => {
                const active = location.pathname === l.path;
                return (
                  <li key={l.path}>
                    <button
                      onClick={() => go(l.path)}
                      className={`w-full rounded-2xl px-5 py-3 text-left text-base font-semibold transition-colors ${
                        active
                          ? 'bg-ember-100 text-ember-700'
                          : 'text-charcoal-700 hover:bg-cream-100'
                      }`}
                    >
                      {l.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
