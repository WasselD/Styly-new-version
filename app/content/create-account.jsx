'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CreateAccountPage() {
  return (
    <div className="bg-dot-light -mt-[82px] min-h-screen bg-[#fafafa] px-5 pb-16 pt-32 sm:pb-24 sm:pt-40">
      <section className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-dot-dark relative isolate overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0d0b0c] p-8 text-white shadow-2xl sm:p-12"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-[#ff4f76]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 -z-10 size-72 rounded-full bg-[#ff8438]/20 blur-3xl" />

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8438]">
            Your style starts here
          </p>
          <h1 className="font-display mt-5 text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] sm:text-6xl">
            More you.
            <br />
            <span className="text-gradient">Less what to wear?</span>
          </h1>
          <p className="mt-6 max-w-lg text-base font-medium leading-8 text-white/70">
            Create your Styly profile and get outfit ideas shaped around your
            taste, your wardrobe, and your life.
          </p>

          <div className="mt-8 space-y-3.5 text-sm font-bold text-white/90">
            {[
              'Personalized daily outfit pairings',
              'Smart digital closet categorization',
              'Community inspiration & local brand tags',
              'Zero subscription required to get started',
            ].map((item) => (
              <p key={item} className="flex items-center gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#ff4f76]/20 text-xs text-[#ff8392]">
                  ✓
                </span>
                {item}
              </p>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-white/60">
              Community Loved
            </p>
            <p className="font-display mt-1 text-lg font-extrabold text-white">
              Join thousands discovering their personal look
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-full max-w-lg rounded-[2.25rem] border border-stone-200 bg-white p-8 shadow-[0_30px_90px_-20px_rgba(13,11,12,0.14)] sm:p-11"
        >
          <Link
            className="font-display text-2xl font-extrabold tracking-[-0.04em] text-[#0d0b0c]"
            href="/"
          >
            Styly<span className="text-[#ff4f76]">.</span>
          </Link>

          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#ff4f76]">
            Join the community
          </p>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.03em] text-[#0d0b0c]">
            Create your account
          </h2>
          <p className="mt-2 text-sm font-medium leading-6 text-stone-500">
            A few details and you’re on your way.
          </p>

          <form className="mt-7 grid gap-4">
            <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-stone-700">
              Your name
              <input
                name="name"
                autoComplete="name"
                placeholder="Your name"
                className="rounded-xl border border-stone-200 px-4 py-3.5 text-sm font-medium text-[#0d0b0c] outline-none transition focus:border-[#ff4f76] focus:ring-4 focus:ring-rose-100"
                required
              />
            </label>
            <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-stone-700">
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="rounded-xl border border-stone-200 px-4 py-3.5 text-sm font-medium text-[#0d0b0c] outline-none transition focus:border-[#ff4f76] focus:ring-4 focus:ring-rose-100"
                required
              />
            </label>
            <label className="grid gap-2 text-xs font-bold uppercase tracking-wider text-stone-700">
              Password
              <input
                name="password"
                type="password"
                autoComplete="new-password"
                minLength="8"
                placeholder="At least 8 characters"
                className="rounded-xl border border-stone-200 px-4 py-3.5 text-sm font-medium text-[#0d0b0c] outline-none transition focus:border-[#ff4f76] focus:ring-4 focus:ring-rose-100"
                required
              />
            </label>
            <button
              type="button"
              className="mt-3 rounded-full bg-gradient-to-r from-[#ff4f76] to-[#ff8438] px-6 py-4 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-lg shadow-[#ff4f76]/25 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Create my profile <span className="ml-2">→</span>
            </button>
          </form>

          <p className="mt-6 text-center text-sm font-medium text-stone-500">
            Already with us?{' '}
            <Link
              href="/contact"
              className="font-bold text-[#ff4f76] hover:underline"
            >
              Get in touch
            </Link>
          </p>
          <p className="mt-4 text-center text-xs font-medium leading-5 text-stone-400">
            By joining, you agree to Styly’s terms and privacy policy.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
