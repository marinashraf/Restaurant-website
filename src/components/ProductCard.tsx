import { Star, Plus, Heart, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '@/data/products';
import { useApp } from '@/context/AppStateContext';

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const { addToCart, toggleWishlist, isWished } = useApp();
  const wished = isWished(product.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group card-base relative flex flex-col overflow-hidden hover:-translate-y-1.5 hover:shadow-glow"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.bestseller && (
            <span className="rounded-full bg-flame-500 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-soft">
              Bestseller
            </span>
          )}
          {product.oldPrice && (
            <span className="rounded-full bg-ember-500 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-soft">
              Sale
            </span>
          )}
        </div>

        <button
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle favorite"
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition-all duration-300 ${
            wished
              ? 'bg-flame-500 text-white scale-110'
              : 'bg-white/80 text-charcoal-700 hover:bg-white hover:scale-110'
          }`}
        >
          {wished ? <Check className="h-4 w-4" /> : <Heart className="h-4 w-4" />}
        </button>

        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-3 left-3 right-3 flex translate-y-4 items-center justify-center gap-2 rounded-full bg-charcoal-900 py-2.5 text-sm font-semibold text-cream-50 opacity-0 shadow-card transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-ember-500"
        >
          <Plus className="h-4 w-4" /> Add to Cart
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl leading-tight text-charcoal-900">
            {product.name}
          </h3>
          <div className="flex shrink-0 items-center gap-1 rounded-full bg-ember-50 px-2 py-1 text-xs font-bold text-ember-700">
            <Star className="h-3.5 w-3.5 fill-ember-500 text-ember-500" />
            {product.rating}
          </div>
        </div>

        <p className="line-clamp-2 text-sm text-charcoal-500">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-ember-600">
              ${product.price.toFixed(2)}
            </span>
            {product.oldPrice && (
              <span className="text-sm text-charcoal-400 line-through">
                ${product.oldPrice.toFixed(2)}
              </span>
            )}
          </div>
          <span className="text-xs text-charcoal-400">
            {product.reviews} reviews
          </span>
        </div>
      </div>
    </motion.article>
  );
}
