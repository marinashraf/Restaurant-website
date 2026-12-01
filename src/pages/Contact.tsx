import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Instagram,
  Facebook,
  Twitter,
  MessageCircle,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { useApp } from '@/context/AppStateContext';

const info = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['42 Firestone Lane', 'Downtown, NY 10013'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['(212) 555-0192', 'Mon–Sun, 10am–11pm'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['hello@emberandoil.com', 'catering@emberandoil.com'],
  },
];

const hours = [
  { day: 'Monday', time: '10:00 AM – 11:00 PM' },
  { day: 'Tuesday', time: '10:00 AM – 11:00 PM' },
  { day: 'Wednesday', time: '10:00 AM – 11:00 PM' },
  { day: 'Thursday', time: '10:00 AM – 12:00 AM' },
  { day: 'Friday', time: '10:00 AM – 1:00 AM' },
  { day: 'Saturday', time: '11:00 AM – 1:00 AM' },
  { day: 'Sunday', time: '11:00 AM – 10:00 PM' },
];

const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;

export default function Contact() {
  const { pushToast } = useApp();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) return;
    setForm({ name: '', email: '', subject: '', message: '' });
    pushToast('Message sent! We will reply within 24 hours.', 'success');
  };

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
              Get in touch
            </span>
            <h1 className="mt-4 font-display text-5xl sm:text-6xl">
              Let's <span className="text-gradient">talk</span> tasty
            </h1>
            <p className="mx-auto mt-3 max-w-md text-charcoal-300">
              Questions, catering or just want to say hi? We are always happy to
              hear from fellow food lovers.
            </p>
          </div>
        </motion.div>
      </section>

      {/* INFO CARDS */}
      <section className="container-x section-pad py-12">
        <div className="grid gap-5 sm:grid-cols-3">
          {info.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group rounded-3xl border border-charcoal-100 bg-white p-6 shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-card"
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-ember-100 to-flame-100 text-ember-600 transition group-hover:from-ember-500 group-hover:to-flame-500 group-hover:text-white">
                <c.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-2xl text-charcoal-900">
                {c.title}
              </h3>
              {c.lines.map((l) => (
                <p key={l} className="text-sm text-charcoal-500">
                  {l}
                </p>
              ))}
            </motion.div>
          ))}
        </div>
      </section>

      {/* FORM + HOURS */}
      <section className="container-x section-pad py-6">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-charcoal-100 bg-white p-7 shadow-card sm:p-9"
          >
            <h3 className="font-display text-3xl text-charcoal-900">
              Send us a message
            </h3>
            <p className="mt-1 text-sm text-charcoal-500">
              Fill out the form and we will get back to you within 24 hours.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-charcoal-700">
                  Name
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
            <div className="mt-4">
              <label className="mb-1.5 block text-sm font-semibold text-charcoal-700">
                Subject
              </label>
              <input
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Catering for 30 people"
                className="input-base"
              />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-sm font-semibold text-charcoal-700">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us how we can help…"
                className="input-base resize-none"
              />
            </div>
            <button type="submit" className="btn-primary mt-5 w-full">
              <Send className="h-4 w-4" /> Send Message
            </button>
          </motion.form>

          {/* HOURS + SOCIALS */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6"
          >
            <div className="rounded-[2rem] bg-charcoal-900 p-7 text-cream-50 shadow-card">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-ember-400" />
                <h3 className="font-display text-2xl">Opening Hours</h3>
              </div>
              <ul className="mt-5 space-y-2.5">
                {hours.map((h, i) => (
                  <li
                    key={h.day}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm ${
                      i === todayIndex
                        ? 'bg-ember-500/20 font-semibold text-ember-300'
                        : 'text-charcoal-300'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {i === todayIndex && (
                        <span className="h-2 w-2 rounded-full bg-ember-400" />
                      )}
                      {h.day}
                    </span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-charcoal-100 bg-white p-7 shadow-card">
              <div className="flex items-center gap-2.5">
                <MessageCircle className="h-5 w-5 text-ember-500" />
                <h3 className="font-display text-2xl text-charcoal-900">
                  Follow the flavor
                </h3>
              </div>
              <p className="mt-2 text-sm text-charcoal-500">
                Daily specials, behind-the-scenes and secret menu drops. Come say hi.
              </p>
              <div className="mt-5 flex gap-3">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social link"
                    className="grid h-11 w-11 place-items-center rounded-full bg-cream-100 text-charcoal-700 transition-all hover:-translate-y-1 hover:bg-ember-500 hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MAP */}
      <section className="container-x section-pad py-12">
        <SectionHeading
          eyebrow="Find us"
          title="Come say"
          highlight="hello"
          subtitle="We are right in the heart of Downtown. Free parking after 6pm."
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[2rem] border border-charcoal-100 shadow-card"
        >
          <div className="relative h-[24rem] w-full bg-charcoal-100">
            <iframe
              title="Restaurant location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-74.01%2C40.71%2C-74.0%2C40.72&layer=mapnik&marker=40.715%2C-74.005"
              className="h-full w-full grayscale-[0.2] contrast-[1.1]"
              loading="lazy"
            />
            <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 shadow-soft backdrop-blur">
              <MapPin className="h-4 w-4 text-ember-500" />
              <span className="text-sm font-semibold text-charcoal-800">
                42 Firestone Lane, NY
              </span>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
