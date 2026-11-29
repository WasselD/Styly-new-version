'use client';

import { motion } from 'framer-motion';
import Reveal from '../components/reveal';
import StickySteps from '../components/sticky-steps';
import AppStoreButtons from '../components/app-store-buttons';

export default function HowItWorkPage() {
  return (
    <>
      <section className="bg-dot-light relative isolate -mt-[82px] overflow-hidden bg-[#fafafa] px-5 pb-20 pt-36 text-center sm:pb-24 sm:pt-44">
        <div className="pointer-events-none absolute -left-24 top-0 -z-10 size-[30rem] rounded-full bg-[#ff4f76]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 size-[26rem] rounded-full bg-[#ff8438]/15 blur-3xl" />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex rounded-full border border-stone-900/10 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#ff4f76] shadow-sm"
        >
          The Complete Workflow
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.7 }}
          className="font-display mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] text-[#0d0b0c] sm:text-7xl"
        >
          From “what should I wear?” to{' '}
          <span className="text-gradient">out the door.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.7 }}
          className="mx-auto mt-7 max-w-2xl text-lg font-medium leading-8 text-stone-600 sm:text-xl"
        >
          A more personal way to organize your wardrobe, discover fresh
          combinations, and make getting dressed fun again.
        </motion.p>
      </section>

      {/* Interactive Stacking Sticky Steps Section */}
      <StickySteps />

      {/* Bottom CTA */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 rounded-[2.5rem] bg-[#0d0b0c] p-8 text-white sm:p-14 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff8438]">
                  Ready to upgrade your morning?
                </p>
                <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                  Let’s find your next favourite outfit.
                </h2>
              </div>
              <AppStoreButtons
                variant="light"
                className="shrink-0 lg:justify-end"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
