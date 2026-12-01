import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, MessageSquare, TrendingUp, Award, Users } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { testimonials as seedReviews, type Testimonial } from '@/data/products';
import { useApp } from '@/context/AppStateContext';

const stats = [
  { icon: Users, label: 'Happy Customers', value: '12.4K+' },
  { icon: Star, label: 'Average Rating', value: '4.8/5' },
  { icon: MessageSquare, label: 'Reviews Written', value: '3,219' },
  { icon: Award, label: 'Award-Winning', value: '7x' },
];

function StarRow({
  value,
  interactive = false,
  onChange,
  size = 'h-4 w-4',
}: {
  value: number;
  interactive?: boolean;
  onChange?: (v: number) => void;
  size?: string;
}) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <button
          key={i}
          type={interactive ? 'button' : undefined}
          disabled={!interactive}
          onClick={() => interactive && onChange?.(i + 1)}
          className={interactive ? 'transition hover:scale-110' : 'cursor-default'}
          aria-label={`${i + 1} star`}
        >
          <Star
            className={`${size} ${
              i < value
                ? 'fill-ember-500 text-ember-500'
                : 'fill-charcoal-200 text-charcoal-200'
            }`}
          />
        </button>
      ))}
    </div>
  );
}

export default function Reviews() {
  const { pushToast } = useApp();
  const [reviews, setReviews] = useState<Testimonial[]>(seedReviews);
  const [form, setForm] = useState({ name: '', email: '', comment: '' });
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.comment) return;
    const newReview: Testimonial = {
      id: `u${Date.now()}`,
      name: form.name,
      role: 'Verified Customer',
      avatar: `https://i.pravatar.cc/120?u=${encodeURIComponent(form.email)}`,
      rating,
      comment: form.comment,
      date: 'Just now',
    };
    setReviews((prev) => [newReview, ...prev]);
    setForm({ name: '', email: '', comment: '' });
    setRating(5);
    pushToast('Thanks for your review!', 'success');
  };

  const avg =
    reviews.reduce((s, r) => s + r.rating, 0) / Math.max(reviews.length, 1);

  return (
    <div className="pt-28">
      {/* HERO */}
      <section className="container-x section-pad">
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
              Customer Love
            </span>
            <h1 className="mt-4 font-display text-5xl sm:text-6xl">
              Reviews that make us <span className="text-gradient">smile</span>
            </h1>
            <p className="mx-auto mt-3 max-w-md text-charcoal-300">
              Real stories from the Ember & Oil community. We read every single one.
            </p>
          </div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="container-x section-pad py-12">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-3xl border border-charcoal-100 bg-white p-6 text-center shadow-soft"
            >
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-ember-100 text-ember-600">
                <s.icon className="h-6 w-6" />
              </div>
              <p className="mt-3 font-display text-3xl text-charcoal-900">
                {s.value}
              </p>
              <p className="text-xs uppercase tracking-wider text-charcoal-500">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SUBMISSION FORM */}
      <section className="container-x section-pad py-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-center"
          >
            <SectionHeading
              align="left"
              eyebrow="Share your experience"
              title="Leave a"
              highlight="review"
              subtitle="Loved your meal? Tell the world and help other foodies discover their next favorite dish."
            />
            <div className="flex items-center gap-4 rounded-3xl bg-gradient-to-br from-ember-50 to-flame-50 p-5">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-ember-600 shadow-soft">
                <TrendingUp className="h-7 w-7" />
              </div>
              <div>
                <p className="font-display text-3xl text-charcoal-900">
                  {avg.toFixed(1)} / 5
                </p>
                <StarRow value={Math.round(avg)} />
                <p className="text-xs text-charcoal-500">
                  Based on {reviews.length} reviews
                </p>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-charcoal-100 bg-white p-7 shadow-card"
          >
            <h3 className="font-display text-2xl text-charcoal-900">
              Write a review
            </h3>
            <div className="mt-5 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-charcoal-700">
                    Your name
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="input-base"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-charcoal-700">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@email.com"
                    className="input-base"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-charcoal-700">
                  Your rating
                </label>
                <div
                  className="flex items-center gap-1.5"
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onMouseEnter={() => setHoverRating(n)}
                      onClick={() => setRating(n)}
                      aria-label={`${n} star`}
                    >
                      <Star
                        className={`h-7 w-7 transition ${
                          n <= (hoverRating || rating)
                            ? 'fill-ember-500 text-ember-500 scale-110'
                            : 'fill-charcoal-200 text-charcoal-200'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm font-semibold text-charcoal-600">
                    {rating} / 5
                  </span>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-charcoal-700">
                  Your comment
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.comment}
                  onChange={(e) =>
                    setForm({ ...form, comment: e.target.value })
                  }
                  placeholder="Tell us about your experience…"
                  className="input-base resize-none"
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                <MessageSquare className="h-4 w-4" /> Submit Review
              </button>
            </div>
          </motion.form>
        </div>
      </section>

      {/* REVIEWS LIST */}
      <section className="container-x section-pad py-12">
        <SectionHeading
          eyebrow="Community voices"
          title="What our customers"
          highlight="say"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {reviews.map((t, i) => (
              <motion.blockquote
                key={t.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
                className="relative rounded-3xl bg-white p-7 shadow-card"
              >
                <Quote className="h-9 w-9 text-ember-200" />
                <p className="mt-3 text-charcoal-700">"{t.comment}"</p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-bold text-charcoal-900">{t.name}</p>
                      <p className="text-xs text-charcoal-500">{t.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <StarRow value={t.rating} />
                    <p className="mt-1 text-xs text-charcoal-400">{t.date}</p>
                  </div>
                </div>
              </motion.blockquote>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
