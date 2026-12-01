import { useMemo, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, Star, X } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import ProductCard from '@/components/ProductCard';
import { products, offers, type Category } from '@/data/products';
import { useApp } from '@/context/AppStateContext';

const allCats: (Category | 'All')[] = [
  'All',
  'Burgers',
  'Pizza',
  'Sandwiches',
  'Fries',
  'Chicken',
  'Drinks',
];

type SortKey = 'popular' | 'priceLow' | 'priceHigh' | 'rating';

export default function Menu() {
  const location = useLocation();
  const { wishlist, pushToast } = useApp();
  const initialCat = (location.state?.category as Category) ?? 'All';
  const focusWishlist = Boolean(location.state?.focusWishlist);

  const [active, setActive] = useState<Category | 'All'>(initialCat);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('popular');
  const [onlyWish, setOnlyWish] = useState(focusWishlist);
  const [showSort, setShowSort] = useState(false);

  useEffect(() => {
    if (location.state?.category) setActive(location.state.category);
    if (location.state?.focusWishlist) setOnlyWish(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  const filtered = useMemo(() => {
    let list = products.slice();
    if (active !== 'All') list = list.filter((p) => p.category === active);
    if (onlyWish) list = list.filter((p) => wishlist.includes(p.id));
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    switch (sort) {
      case 'priceLow':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'priceHigh':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => b.popularity - a.popularity);
    }
    return list;
  }, [active, query, sort, onlyWish, wishlist]);

  const sortLabels: Record<SortKey, string> = {
    popular: 'Most Popular',
    priceLow: 'Price: Low to High',
    priceHigh: 'Price: High to Low',
    rating: 'Top Rated',
  };

  return (
    <div className="pt-28">
      {/* HERO BANNER */}
      <section className="container-x section-pad pb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[2.5rem] bg-charcoal-900 px-6 py-14 text-center text-cream-50 sm:px-12"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-ember-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-flame-500/30 blur-3xl" />
          <div className="relative">
            <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest backdrop-blur">
              Full Menu
            </span>
            <h1 className="mt-4 font-display text-5xl sm:text-6xl">
              Pick your <span className="text-gradient">craving</span>
            </h1>
            <p className="mx-auto mt-3 max-w-md text-charcoal-300">
              {products.length} fresh dishes across 6 categories. Filter, search
              and sort to find your perfect meal.
            </p>
          </div>
        </motion.div>
      </section>

      {/* OFFERS STRIP */}
      <section className="container-x section-pad pb-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {offers.map((o) => (
            <div
              key={o.id}
              className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-ember-50 to-flame-50 p-5"
            >
              <img
                src={o.image}
                alt={o.title}
                className="h-20 w-20 shrink-0 rounded-2xl object-cover"
              />
              <div className="flex-1">
                <span className="rounded-full bg-ember-500 px-2.5 py-0.5 text-[11px] font-bold uppercase text-white">
                  {o.badge}
                </span>
                <h3 className="mt-1 font-display text-2xl text-charcoal-900">
                  {o.title}
                </h3>
                <p className="text-sm text-charcoal-500">{o.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTROLS */}
      <section className="container-x section-pad py-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search burgers, pizza, drinks…"
              className="input-base pl-11"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-700"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setOnlyWish((v) => !v);
                pushToast(
                  !onlyWish
                    ? 'Showing favorites only'
                    : 'Showing all items',
                  'info',
                );
              }}
              className={`chip border ${
                onlyWish
                  ? 'border-flame-500 bg-flame-500 text-white'
                  : 'border-charcoal-200 bg-white text-charcoal-600 hover:bg-cream-100'
              }`}
            >
              <Star className="h-4 w-4" /> Favorites
            </button>

            <div className="relative">
              <button
                onClick={() => setShowSort((v) => !v)}
                className="chip border border-charcoal-200 bg-white text-charcoal-600 hover:bg-cream-100"
              >
                <SlidersHorizontal className="h-4 w-4" /> {sortLabels[sort]}
              </button>
              <AnimatePresence>
                {showSort && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute right-0 z-30 mt-2 w-56 overflow-hidden rounded-2xl border border-charcoal-100 bg-white p-1 shadow-card"
                  >
                    {(Object.keys(sortLabels) as SortKey[]).map((k) => (
                      <button
                        key={k}
                        onClick={() => {
                          setSort(k);
                          setShowSort(false);
                        }}
                        className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${
                          sort === k
                            ? 'bg-ember-100 text-ember-700'
                            : 'text-charcoal-600 hover:bg-cream-100'
                        }`}
                      >
                        {sortLabels[k]}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Category chips */}
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
          {allCats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`chip shrink-0 border ${
                active === c
                  ? 'border-ember-500 bg-ember-500 text-white shadow-glow'
                  : 'border-charcoal-200 bg-white text-charcoal-600 hover:bg-cream-100'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* GRID */}
      <section className="container-x section-pad py-6">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-charcoal-500">
            Showing <span className="font-bold text-charcoal-900">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-charcoal-200 py-20 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-cream-100">
              <Search className="h-7 w-7 text-charcoal-300" />
            </div>
            <p className="font-display text-2xl">No dishes found</p>
            <p className="text-sm text-charcoal-500">
              Try adjusting your filters or search terms.
            </p>
            <button
              onClick={() => {
                setActive('All');
                setQuery('');
                setOnlyWish(false);
              }}
              className="btn-ghost mt-2"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </div>
  );
}
