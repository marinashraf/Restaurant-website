import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Flame,
  Clock,
  Leaf,
  Truck,
  Star,
  Quote,
  ChevronRight,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import ProductCard from '@/components/ProductCard';
import { products, categories, testimonials, offers } from '@/data/products';
import { useState } from 'react';
import { useApp } from '@/context/AppStateContext';

const heroImg =
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=auto&w=1100&auto=format&fit=crop';
const floatB =
  'https://images.unsplash.com/photo-1554866585-cd94860890b7?q=auto&w=260&auto=format&fit=crop';

const whyUs = [
  {
    icon: Flame,
    title: 'Fire-Grilled',
    text: 'Every burger kissed by open flame for that signature smoky char.',
  },
  {
    icon: Clock,
    title: 'Fast & Fresh',
    text: 'Made to order in under 12 minutes. Never sitting under a heat lamp.',
  },
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    text: 'Locally sourced produce, baked buns daily and never frozen beef.',
  },
  {
    icon: Truck,
    title: 'Free Delivery',
    text: 'Free, contactless delivery on every order over $20 in the city.',
  },
];

export default function Home() {
  const featured = products.filter((p) => p.bestseller).slice(0, 4);
  const { pushToast } = useApp();
  const [email, setEmail] = useState('');

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    pushToast('Subscribed! Check your inbox for a welcome treat.', 'success');
    setEmail('');
  };

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen pt-28">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cream-100 via-cream-50 to-cream-50" />
        <div className="bg-grid absolute inset-0 -z-10 opacity-60" />

        {/* floating food */}
        
        <motion.img
          src={floatB}
          alt=""
          aria-hidden
          className="pointer-events-none absolute right-[8%] top-[18%] hidden h-28 w-28 rounded-3xl object-cover shadow-card lg:block"
          animate={{ y: [0, -14, 0], rotate: [3, -3, 3] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="container-x section-pad grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-ember-100 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-ember-700">
              <Flame className="h-3.5 w-3.5" /> Fire-Grilled Since 2014
            </span>
            <h1 className="mt-5 font-display text-6xl leading-[0.95] text-charcoal-900 sm:text-7xl lg:text-8xl">
              Big Flavor.
              <br />
              <span className="text-gradient">Fast Fire.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-charcoal-600">
              Flame-grilled burgers, wood-fired pizza and crispy chicken crafted
              fresh every day. Tasty fast food that actually tastes like
              something.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/menu" className="btn-primary">
                Order Now <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#featured" className="btn-ghost">
                Explore Menu
              </a>
            </div>
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[47, 12, 32, 8].map((n) => (
                  <img
                    key={n}
                    src={`https://i.pravatar.cc/60?img=${n}`}
                    alt="Customer"
                    className="h-11 w-11 rounded-full border-2 border-cream-50 object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-ember-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-ember-500" />
                  ))}
                </div>
                <p className="text-sm text-charcoal-500">
                  <span className="font-bold text-charcoal-900">12,400+</span>{' '}
                  happy foodies
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-ember-300 to-flame-400 opacity-40 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-card">
              <img
                src={heroImg}
                alt="Signature flame-grilled burger"
                className="aspect-[4/5] w-full object-cover"
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-3xl bg-white/85 p-4 backdrop-blur"
              >
                <div>
                  <p className="font-display text-2xl text-charcoal-900">
                    Smash Double
                  </p>
                  <p className="text-sm text-charcoal-500">Today's signature</p>
                </div>
                <div className="rounded-full bg-ember-500 px-4 py-2 font-bold text-white shadow-glow">
                  $9.49
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="border-y border-charcoal-100 bg-charcoal-900 py-4 overflow-hidden">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex gap-12">
              {[
                'FLAME-GRILLED',
                'WOOD-FIRED',
                'NEVER FROZEN',
                'MADE TO ORDER',
                'LOCALLY SOURCED',
                'FAST & FRESH',
              ].map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-3 font-display text-2xl tracking-widest text-cream-100"
                >
                  <Flame className="h-5 w-5 text-ember-500" /> {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* FEATURED */}
      <section id="featured" className="container-x section-pad py-20">
        <SectionHeading
          eyebrow="Crowd Favorites"
          title="Best-selling"
          highlight="meals"
          subtitle="The dishes our regulars can't stop ordering. Tried, tested and devoured."
        />
        <div className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/menu" className="btn-ghost">
            View Full Menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* OFFERS */}
      <section className="container-x section-pad py-10">
        <div className="grid gap-6 lg:grid-cols-2">
          {offers.map((o, i) => (
            <motion.div
              key={o.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-[2rem] shadow-card"
            >
              <img
                src={o.image}
                alt={o.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-tr ${o.accent} opacity-90 mix-blend-multiply`}
              />
              <div className="relative flex flex-col justify-end p-8 min-h-[20rem] text-white">
                <span className="mb-3 w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur">
                  {o.badge}
                </span>
                <p className="text-sm font-semibold uppercase tracking-widest opacity-90">
                  {o.subtitle}
                </p>
                <h3 className="mt-1 font-display text-5xl">{o.title}</h3>
                <p className="mt-2 max-w-xs text-sm text-white/90">{o.description}</p>
                <Link
                  to="/menu"
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-charcoal-900 transition hover:bg-charcoal-900 hover:text-white"
                >
                  Grab it now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="container-x section-pad py-20">
        <SectionHeading
          eyebrow="Why Ember & Oil"
          title="Craft fast food,"
          highlight="done right"
          subtitle="We obsess over the details so every bite is better than the last."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-3xl border border-charcoal-100 bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow"
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-ember-100 to-flame-100 text-ember-600 transition group-hover:from-ember-500 group-hover:to-flame-500 group-hover:text-white">
                <w.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 font-display text-2xl text-charcoal-900">
                {w.title}
              </h3>
              <p className="mt-2 text-sm text-charcoal-500">{w.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x section-pad py-10">
        <SectionHeading
          eyebrow="Browse the kitchen"
          title="Popular"
          highlight="categories"
          subtitle="From stacked burgers to ice-cold drinks — find your craving."
        />
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <Link
                to="/menu"
                state={{ category: c.name }}
                className="group relative block aspect-[3/4] overflow-hidden rounded-3xl shadow-soft"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-charcoal-950/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-display text-2xl">{c.name}</h3>
                  <p className="flex items-center text-xs text-white/80 opacity-0 transition group-hover:opacity-100">
                    {c.description} <ChevronRight className="h-3 w-3" />
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS PREVIEW */}
      <section className="container-x section-pad py-20">
        <SectionHeading
          eyebrow="Loved by foodies"
          title="What people are"
          highlight="saying"
          subtitle="Real words from real customers who keep coming back for more."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-3xl bg-white p-7 shadow-card"
            >
              <Quote className="h-8 w-8 text-ember-200" />
              <p className="mt-3 text-charcoal-700">"{t.comment}"</p>
              <div className="mt-5 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-charcoal-900">{t.name}</p>
                  <div className="flex items-center gap-0.5 text-ember-500">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        className={`h-3.5 w-3.5 ${j < t.rating ? 'fill-ember-500' : 'fill-charcoal-200 text-charcoal-200'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.blockquote>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/reviews" className="btn-ghost">
            Read all reviews <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="container-x section-pad pb-10">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-charcoal-900 px-6 py-14 text-center text-cream-50 sm:px-12">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-ember-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-flame-500/30 blur-3xl" />
          <div className="relative mx-auto max-w-xl">
            <Flame className="mx-auto h-10 w-10 text-ember-400" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">
              Get a free side on your next order
            </h2>
            <p className="mt-3 text-charcoal-300">
              Join the Ember Club for weekly drops, secret menu items and members-only
              deals. No spam, just tasty stuff.
            </p>
            <form
              onSubmit={subscribe}
              className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full rounded-full border border-charcoal-700 bg-charcoal-800 px-5 py-3.5 text-sm text-cream-50 outline-none transition focus:border-ember-400 focus:ring-4 focus:ring-ember-500/20 placeholder:text-charcoal-400"
              />
              <button type="submit" className="btn-primary shrink-0">
                Subscribe <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
