import { motion } from 'framer-motion';

interface Props {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'center',
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={`mb-10 ${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'text-left'}`}
    >
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full bg-ember-100 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-ember-700">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-4xl leading-tight text-charcoal-900 sm:text-5xl">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-charcoal-500">{subtitle}</p>
      )}
    </motion.div>
  );
}
