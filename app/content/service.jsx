'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal, { StaggerGroup, StaggerItem } from '../components/reveal';

const plans = [
  {
    label: 'For fashion brands',
    title: 'Meet people who love your style.',
    copy: 'Show your collections to a community that is already looking for what to wear next.',
    points: [
      'Featured product placements',
      'Brand profile and digital showroom',
      'Community creator partnerships',
      'Campaign insights and analytics',
    ],
    dark: false,
  },
  {
    label: 'For creators',
    title: 'Turn your style into opportunity.',
    copy: 'Build an audience around your looks, work with brands, and make your fashion sense count.',
    points: [
      'A profile built around your looks',
      'Unlimited outfit posts',
      'Virtual try-on and digital model',
      'Brand and affiliate opportunities',
    ],
    dark: true,
  },
];

const questions = [
  [
    'Is Styly free to use?',
    'Styly is free for people who want to explore personal style and discover outfit ideas. Some creator and brand tools may have paid plans.',
  ],
  [
    'How do outfit recommendations work?',
    'Styly learns from the style and wardrobe details you share, then helps you explore combinations and ideas that fit your taste.',
  ],
  [
    'Can I use Styly as a brand or creator?',
    'Yes. Styly helps brands meet creators and gives fashion creators a place to share looks and connect with brands.',
  ],
  [
    'Where is Styly available?',
    'Styly is being built in Tunisia for people who love discovering and sharing personal style.',
  ],
];

export default function ServicePage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <section className="bg-dot-light relative isolate -mt-[82px] overflow-hidden bg-[#fafafa] px-5 pb-24 pt-36 text-center sm:pb-28 sm:pt-44">
        <div className="pointer-events-none absolute -right-20 top-0 -z-10 size-[30rem] rounded-full bg-[#ff8438]/15 blur-3xl" />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex rounded-full border border-stone-900/10 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#ff4f76] shadow-sm"
        >
          For the whole style community
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.7 }}
          className="font-display mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] text-[#0d0b0c] sm:text-7xl"
        >
          One place. More ways to{' '}
          <span className="text-gradient">show your style.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.7 }}
          className="mx-auto mt-7 max-w-2xl text-lg font-medium leading-8 text-stone-600"
        >
          Tools for fashion brands and creators to find each other, tell better
          stories, and grow together.
        </motion.p>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff4f76]">
              Choose your path
            </p>
            <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.04em] text-[#0d0b0c] sm:text-5xl">
              Style moves <span className="text-gradient">together.</span>
            </h2>
          </div>

          <StaggerGroup className="grid gap-8 lg:grid-cols-2">
            {plans.map((plan) => (
              <StaggerItem key={plan.label}>
                <article
                  className={`flex h-full flex-col rounded-[2.25rem] border p-8 transition duration-300 hover:-translate-y-1.5 sm:p-10 ${
                    plan.dark
                      ? 'border-white/10 bg-[#0d0b0c] text-white shadow-2xl'
                      : 'border-stone-200 bg-[#fafafa] text-[#0d0b0c] hover:border-[#ff4f76]/40 hover:bg-white hover:shadow-xl'
                  }`}
                >
                  <span
                    className={`inline-flex w-fit rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider ${
                      plan.dark
                        ? 'bg-white/10 text-[#ff8438]'
                        : 'bg-[#ff4f76]/10 text-[#ff4f76]'
                    }`}
                  >
                    {plan.label}
                  </span>
                  <h3 className="font-display mt-6 text-3xl font-extrabold tracking-[-0.03em]">
                    {plan.title}
                  </h3>
                  <p
                    className={`mt-4 font-medium leading-7 ${
                      plan.dark ? 'text-white/70' : 'text-stone-600'
                    }`}
                  >
                    {plan.copy}
                  </p>
                  <ul className="mt-8 flex-1 space-y-3.5">
                    {plan.points.map((point) => (
                      <li
                        key={point}
                        className={`flex items-start gap-3 text-sm font-semibold ${
                          plan.dark ? 'text-white/90' : 'text-stone-800'
                        }`}
                      >
                        <span
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                            plan.dark
                              ? 'bg-[#ff4f76]/25 text-[#ff8392]'
                              : 'bg-rose-100 text-[#ff4f76]'
                          }`}
                        >
                          ✓
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="mt-9 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#ff4f76] to-[#ff8438] px-6 py-4 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-lg transition hover:-translate-y-0.5"
                  >
                    Let’s talk <span className="ml-2">→</span>
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Sticky FAQ Section */}
      <section className="bg-[#fafafa] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 lg:grid-cols-12 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff4f76]">
              Good to know
            </p>
            <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.04em] text-[#0d0b0c]">
              A few quick <span className="text-gradient">answers.</span>
            </h2>
            <p className="mt-5 font-medium leading-7 text-stone-600">
              Still curious? We’re always happy to talk style, partnerships, and
              what’s next.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center text-sm font-bold text-[#0d0b0c] transition hover:text-[#ff4f76]"
            >
              Talk to our team <span className="ml-2">→</span>
            </Link>
          </div>

          <div className="space-y-3.5 lg:col-span-8">
            {questions.map(([question, answer], index) => {
              const isOpen = openIndex === index;
              return (
                <Reveal key={question} delay={index * 0.04}>
                  <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:border-[#ff4f76]/40">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      className="flex w-full items-center justify-between gap-4 p-6 text-left font-display text-lg font-extrabold text-[#0d0b0c]"
                    >
                      <span>{question}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="grid size-8 shrink-0 place-items-center rounded-full bg-stone-100 text-[#ff4f76]"
                      >
                        +
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 font-medium leading-7 text-stone-600">
                            {answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-dot-dark bg-[#0d0b0c] px-5 py-24 text-center text-white sm:py-28">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8438]">
            Let’s build something together
          </p>
          <h2 className="font-display mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            Your people are already finding their style.
          </h2>
          <Link
            href="/contact"
            className="mt-9 inline-flex rounded-full bg-white px-7 py-4 text-xs font-bold uppercase tracking-[0.08em] text-[#0d0b0c] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ff4f76] hover:text-white"
          >
            Start a conversation <span className="ml-2">→</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
