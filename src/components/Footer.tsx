import { Link } from 'react-router-dom';
import { Flame, Instagram, Facebook, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-charcoal-950 text-cream-100">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-[100%] bg-ember-600/20 blur-3xl" />
      <div className="container-x section-pad relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-ember-500 to-flame-500 text-white">
              <Flame className="h-5 w-5" />
            </span>
            <span className="font-display text-2xl tracking-wide">
              EMBER <span className="text-ember-400">&amp;</span> OIL
            </span>
          </div>
          <p className="mt-4 text-sm text-charcoal-300">
            Fire-grilled burgers, wood-fired pizza and crispy chicken made fresh
            every day. Tasty fast food with a craft kitchen soul.
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-10 w-10 place-items-center rounded-full bg-charcoal-800 text-cream-100 transition-all duration-300 hover:-translate-y-1 hover:bg-ember-500"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-xl tracking-wide text-cream-50">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-charcoal-300">
            {[
              { label: 'Home', path: '/' },
              { label: 'Full Menu', path: '/menu' },
              { label: 'Reviews', path: '/reviews' },
              { label: 'Contact Us', path: '/contact' },
            ].map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="transition-colors hover:text-ember-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl tracking-wide text-cream-50">Categories</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-charcoal-300">
            {['Burgers', 'Pizza', 'Sandwiches', 'Fries', 'Chicken', 'Drinks'].map(
              (c) => (
                <li key={c}>
                  <Link
                    to="/menu"
                    state={{ category: c }}
                    className="transition-colors hover:text-ember-400"
                  >
                    {c}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl tracking-wide text-cream-50">Visit Us</h4>
          <ul className="mt-4 space-y-3 text-sm text-charcoal-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember-400" />
              42 Firestone Lane, Downtown, NY 10013
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-ember-400" />
              (212) 555-0192
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-ember-400" />
              hello@emberandoil.com
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-charcoal-800">
        <div className="container-x section-pad flex flex-col items-center justify-between gap-3 py-6 text-xs text-charcoal-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Ember &amp; Oil. Crafted with fire.</p>
          <p className="flex gap-4">
            <a href="#" className="hover:text-ember-400">Privacy</a>
            <a href="#" className="hover:text-ember-400">Terms</a>
            <a href="#" className="hover:text-ember-400">Careers</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
