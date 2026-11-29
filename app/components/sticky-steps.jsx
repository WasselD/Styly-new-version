'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Tell Us Your Style',
    subtitle: 'Step 1 of 3 · Personal Taste DNA',
    tag: 'Profile Setup',
    gradient: 'from-[#ff4f76] to-[#ff6b57]',
    accentColor: '#ff4f76',
    copy: 'Share what you love, what you already own, and the styles you feel most confident wearing. In less than two minutes, Styly maps your personal silhouette, fit preferences, and aesthetic tone.',
    features: [
      'Body silhouette & color tone mapping',
      'Favorite vibes: Minimal, Streetwear, Chic & Casual',
      'Upload or tap pieces from your current wardrobe',
    ],
    metric: '2 min',
    metricLabel: 'Quick calibration',
  },
  {
    num: '02',
    title: 'Build Your Digital Wardrobe',
    subtitle: 'Step 2 of 3 · Smart Closet Organization',
    tag: 'Digital Closet',
    gradient: 'from-[#ff6b57] to-[#ff8438]',
    accentColor: '#ff8438',
    copy: 'Add your clothes once with smart tagging. Turn what you already have into an organized catalog you can mix, match, and re-imagine without buying new clothes every week.',
    features: [
      'Instant AI categorization for shirts, pants & shoes',
      'Color theory pairing & weather-smart filters',
      'Fresh remix combos you never thought to try',
    ],
    metric: '100%',
    metricLabel: 'Your actual closet',
  },
  {
    num: '03',
    title: 'Get Dressed With Zero Stress',
    subtitle: 'Step 3 of 3 · Daily Outfit Engine',
    tag: 'Daily Looks',
    gradient: 'from-[#ff8438] to-[#ff4f76]',
    accentColor: '#ff4f76',
    copy: 'Open Styly in the morning and get complete, ready-to-wear outfit suggestions tailored to today’s agenda, weather, and mood. Walk out the door feeling 100% like you.',
    features: [
      'One-tap daily look generator',
      'Local brand pieces to complete any outfit',
      'Save, favorite, and share looks with the community',
    ],
    metric: '15 sec',
    metricLabel: 'Ready out the door',
  },
];

function StackingCard({ step, index, total, containerProgress }) {
  // Sticky top offset so each subsequent card rests below the previous card's header,
  // allowing all 3 cards to be visible stacked together!
  const topOffset = 110 + index * 52;

  return (
    <div
      style={{
        position: 'sticky',
        top: `${topOffset}px`,
        zIndex: index + 10,
      }}
      className="mb-8 last:mb-0"
    >
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-[#141012] p-8 shadow-[0_25px_70px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-12"
      >
        {/* Subtle ambient gradient aura */}
        <div
          className={`pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-gradient-to-br ${step.gradient} opacity-20 blur-3xl`}
        />

        {/* Card Header without harsh squares */}
        <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3.5">
            <span className="text-xs font-bold uppercase tracking-wider text-white/50">
              {step.subtitle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-display text-4xl font-extrabold text-white/30 sm:text-5xl">
              {step.num}
            </span>
            <span className="text-xs font-bold text-white/30">/ 0{total}</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="relative mt-7 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h3 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {step.title}
            </h3>
            <p className="mt-4 text-base font-medium leading-relaxed text-white/70 sm:text-lg">
              {step.copy}
            </p>

            <ul className="mt-6 space-y-3">
              {step.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 text-sm font-semibold text-white/90"
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/10 text-xs text-[#ff4f76]">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <div className="inline-block rounded-3xl border border-white/10 bg-white/[0.05] p-6 text-left sm:p-7">
              <p className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                {step.metric}
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-white/50">
                {step.metricLabel}
              </p>
              <div className="mt-5 h-1.5 w-36 overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${step.gradient}`}
                  style={{ width: `${((index + 1) / total) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function StickySteps() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      ref={containerRef}
      className="bg-dot-dark relative overflow-x-clip bg-[#0d0b0c] py-28 text-white sm:py-36"
    >
      <div className="pointer-events-none absolute -left-32 top-10 size-[32rem] rounded-full bg-[#ff4f76]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 size-[32rem] rounded-full bg-[#ff8438]/15 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8438]">
              Effortless Routine
            </p>
            <h2 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
              Three steps ·{' '}
              <span className="text-gradient">all cards stack into view.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-white/65">
              Scroll down to watch each phase dock into place until the complete
              style workflow is revealed together.
            </p>
          </div>

          <Link
            href="/create-account"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#ff4f76] to-[#ff8438] px-7 py-4 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-xl shadow-[#ff4f76]/25 transition hover:-translate-y-0.5"
          >
            Start your style profile <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Stacking sticky cards container */}
        <div className="relative pb-24">
          {steps.map((step, idx) => (
            <StackingCard
              key={step.num}
              step={step}
              index={idx}
              total={steps.length}
              containerProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
