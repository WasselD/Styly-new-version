'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from '../components/reveal';
import StickySteps from '../components/sticky-steps';
import ReviewsMarquee from '../components/reviews-marquee';
import AppStoreButtons from '../components/app-store-buttons';

const bentoModes = [
  {
    id: 'everyday',
    label: 'Everyday',
    headline: 'Zero morning guesswork.',
    desc: 'Pick your mood and Styly automatically pairs complete looks from pieces you already own in your closet.',
    highlight: 'Instant morning outfits',
  },
  {
    id: 'creators',
    label: 'Creators',
    headline: 'Turn your style into reach.',
    desc: 'Publish your daily fits, tag independent boutiques and designers, and build a dedicated fashion community.',
    highlight: 'Unlimited lookbooks & tags',
  },
  {
    id: 'brands',
    label: 'Brands',
    headline: 'Meet shoppers ready to wear.',
    desc: 'Feature your new collections directly inside real community outfits and collaborate with local stylists.',
    highlight: 'Direct showroom discovery',
  },
];

const marqueeItems = [
  'Style that fits you',
  'Your wardrobe remixed',
  'Discover local labels',
  'Find your next look',
  'Closet to confidence',
];

export default function HomePage() {
  const [activeBentoIndex, setActiveBentoIndex] = useState(0);
  const currentBento = bentoModes[activeBentoIndex];

  return (
    <>
      {/* ============================================================== */}
      {/* HERO SECTION — Phone Left, Content Center, Phone Right        */}
      {/* ============================================================== */}
      <section className="bg-dot-light relative isolate overflow-hidden bg-[#fafafa] pb-14 pt-[115px] sm:pb-20 sm:pt-[130px] lg:pt-[140px]">
        {/* Soft Ambient Radial Lights */}
        <div className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#ff4f76]/18 via-[#ff8438]/14 to-transparent blur-[110px]" />
        <div className="pointer-events-none absolute -left-32 top-1/3 -z-10 size-[28rem] rounded-full bg-[#ff4f76]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-1/3 -z-10 size-[28rem] rounded-full bg-[#ff8438]/10 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* ========================================== */}
            {/* LEFT PHONE MOCKUP (Tilted inward to center) */}
            {/* ========================================== */}
            <div className="hidden lg:col-span-3 lg:flex lg:justify-end">
              <motion.div
                initial={{ opacity: 0, x: -40, rotate: -8 }}
                animate={{ opacity: 1, x: 0, rotate: -8 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ rotate: -2, scale: 1.03 }}
                className="relative"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <img
                    src="/assets/styly-phone.png"
                    alt="Styly digital closet view"
                    className="h-auto max-h-[460px] w-auto max-w-[230px] object-contain drop-shadow-[0_20px_40px_rgba(13,11,12,0.18)] opacity-95 transition-all duration-300 hover:opacity-100 xl:max-h-[500px] xl:max-w-[250px]"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* ========================================== */}
            {/* CENTER COLUMN: Headline, Description & CTA */}
            {/* ========================================== */}
            <div className="text-center lg:col-span-6">
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl font-extrabold leading-[0.96] tracking-[-0.04em] text-[#0d0b0c] sm:text-6xl lg:text-[4.6rem]"
              >
                Get dressed.
                <br />
                Feel <span className="text-gradient">like you.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="mx-auto mt-4 max-w-lg text-base font-medium leading-relaxed text-stone-600 sm:text-lg"
              >
                Turn what you already own into daily confidence. Styly learns your
                taste, pairs your pieces, and unlocks fresh looks every morning.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="mt-6 flex flex-wrap items-center justify-center gap-3.5"
              >
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/create-account"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff4f76] to-[#ff8438] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-xl shadow-[#ff4f76]/25 transition hover:shadow-2xl hover:shadow-[#ff4f76]/40"
                  >
                    Start your style profile <span aria-hidden="true">→</span>
                  </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/how-it-work"
                    className="inline-flex items-center rounded-full border border-stone-300 bg-white/90 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0d0b0c] shadow-sm backdrop-blur transition hover:border-[#0d0b0c]"
                  >
                    See how it works
                  </Link>
                </motion.div>
              </motion.div>

              {/* Social Proof Rating */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="mt-5 flex items-center justify-center gap-2.5 text-xs font-bold text-stone-600"
              >
                <div className="flex -space-x-2">
                  {['#ff4f76', '#ff8438', '#0d0b0c', '#38bdf8'].map((c, i) => (
                    <span
                      key={i}
                      style={{ backgroundColor: c }}
                      className="grid size-6 place-items-center rounded-full border-2 border-white text-white shadow-sm"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="size-3.5"
                        aria-hidden="true"
                      >
                        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-3.87 0-7 2.02-7 4.5V20h14v-1.5c0-2.48-3.13-4.5-7-4.5z" />
                      </svg>
                    </span>
                  ))}
                </div>
                <span>
                  <strong className="text-[#0d0b0c]">4.9 / 5.0</strong> from 2,400+ style lovers
                </span>
              </motion.div>

              {/* Mobile Phone Mockup Showcase (visible on mobile/tablet) */}
              <div className="mt-8 flex items-center justify-center gap-3 lg:hidden">
                <img
                  src="/assets/styly-phone.png"
                  alt="Styly profile"
                  className="h-auto max-h-[220px] w-auto max-w-[120px] -rotate-6 object-contain drop-shadow-md opacity-85"
                />
                <img
                  src="/assets/phone-styly.png"
                  alt="Styly main"
                  className="h-auto max-h-[260px] w-auto max-w-[140px] object-contain drop-shadow-xl"
                />
                <img
                  src="/assets/how-it-work/search-page.png"
                  alt="Styly search"
                  className="h-auto max-h-[220px] w-auto max-w-[120px] rotate-6 object-contain drop-shadow-md opacity-85"
                />
              </div>
            </div>

            {/* ========================================== */}
            {/* RIGHT PHONE MOCKUP (Tilted inward to center) */}
            {/* ========================================== */}
            <div className="hidden lg:col-span-3 lg:flex lg:justify-start">
              <motion.div
                initial={{ opacity: 0, x: 40, rotate: 8 }}
                animate={{ opacity: 1, x: 0, rotate: 8 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ rotate: 2, scale: 1.03 }}
                className="relative"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                >
                  <img
                    src="/assets/how-it-work/search-page.png"
                    alt="Styly search & explore view"
                    className="h-auto max-h-[460px] w-auto max-w-[230px] object-contain drop-shadow-[0_20px_40px_rgba(13,11,12,0.18)] opacity-95 transition-all duration-300 hover:opacity-100 xl:max-h-[500px] xl:max-w-[250px]"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Marquee Banner */}
      <section className="overflow-hidden border-y border-stone-900/10 bg-[#0d0b0c] py-4 text-white">
        <div className="flex w-max">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            className="flex shrink-0 items-center gap-12 pr-12"
          >
            {[...marqueeItems, ...marqueeItems].map((label, i) => (
              <span
                key={`${label}-${i}`}
                className="inline-flex items-center gap-4 whitespace-nowrap text-xs font-bold uppercase tracking-[0.24em] text-white/85"
              >
                <span className="font-display text-[#ff4f76]">✦</span>
                {label}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Modern Bento Grid Experience */}
      <section className="bg-[#fafafa] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff4f76]">
                One Platform · Real Style
              </p>
              <h2 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.04em] text-[#0d0b0c] sm:text-5xl">
                Built for how you{' '}
                <span className="text-gradient">actually dress.</span>
              </h2>
            </div>

            {/* Segmented Switcher */}
            <div className="inline-flex rounded-full border border-stone-200 bg-white p-1.5 shadow-sm">
              {bentoModes.map((m, idx) => {
                const active = activeBentoIndex === idx;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveBentoIndex(idx)}
                    className={`relative rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                      active
                        ? 'text-white'
                        : 'text-stone-600 hover:text-[#0d0b0c]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="bento-mode-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 -z-0 rounded-full bg-[#0d0b0c]"
                      />
                    )}
                    <span className="relative z-10">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-[2.5rem] border border-stone-200 bg-white p-8 sm:p-12 shadow-sm">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentBento.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ff4f76]">
                      {currentBento.label} Mode
                    </p>
                    <h3 className="font-display mt-5 text-3xl font-extrabold tracking-[-0.03em] text-[#0d0b0c] sm:text-4xl">
                      {currentBento.headline}
                    </h3>
                    <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-stone-600 sm:text-lg">
                      {currentBento.desc}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6">
                  <span className="rounded-full bg-stone-100 px-4 py-2 text-xs font-bold text-stone-800 ring-1 ring-stone-200">
                    {currentBento.highlight}
                  </span>
                  <Link
                    href="/service"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0d0b0c] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition hover:bg-[#ff4f76]"
                  >
                    Explore plans <span>→</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="rounded-[2.5rem] border border-stone-900/10 bg-[#0d0b0c] p-8 text-white sm:p-10 shadow-lg">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff8438]">
                  Local Discovery
                </p>
                <h3 className="font-display mt-3 text-2xl font-extrabold sm:text-3xl">
                  Tunisian labels, front &amp; center.
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-white/70">
                  Spot emerging designers and independent boutiques styled by
                  real people in your area.
                </p>
              </div>

              <div className="rounded-[2.5rem] border border-rose-200/80 bg-gradient-to-br from-[#fff5f7] to-[#fff8f3] p-8 sm:p-10 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff4f76]">
                  Zero Waste Styling
                </p>
                <h3 className="font-display mt-3 text-2xl font-extrabold text-[#0d0b0c] sm:text-3xl">
                  Remix what’s already in your closet.
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-stone-600">
                  Stop buying duplicate outfits. Unlock fresh pairings from the
                  pieces you already love.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Improved Stacking Sticky Cards Section */}
      <StickySteps />

      {/* 3-Row Infinite Animated Reviews Marquee */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff4f76]">
              Real Community Feedback
            </p>
            <h2 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.04em] text-[#0d0b0c] sm:text-5xl">
              Good style feels even better{' '}
              <span className="text-gradient">together.</span>
            </h2>
            <p className="mt-4 text-base font-medium text-stone-600">
              Thousands of daily outfit pairings and verified reviews from
              stylish people.
            </p>
          </div>
        </div>

        {/* 3 Lines of Comments Scrolling with Loop Animation from Left to Right */}
        <ReviewsMarquee />
      </section>

      {/* Final Action CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#ff4f76] to-[#ff8438] px-5 py-24 text-center text-white sm:py-28">
        <Reveal className="relative mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/85">
            Make room for inspiration
          </p>
          <h2 className="font-display mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl">
            Your style era starts right now.
          </h2>
          <AppStoreButtons className="mt-9" />
        </Reveal>
      </section>
    </>
  );
}
