'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Reveal, { StaggerGroup, StaggerItem } from '../components/reveal';

const values = [
  {
    num: '01',
    title: 'Real Self-Expression',
    tag: 'Authenticity',
    body: 'Your personal style is yours. Styly helps you find it, refine it, and make it your own without copying trend cycles.',
  },
  {
    num: '02',
    title: 'Technology With Taste',
    tag: 'Smart Tools',
    body: 'We make intelligent styling tools feel simple, thoughtful, and genuinely useful every morning before you head out.',
  },
  {
    num: '03',
    title: 'Style for Everyone',
    tag: 'Community',
    body: 'Fashion should open doors. We are building a welcoming community where every silhouette, body, and point of view belongs.',
  },
];

const team = [
  ['ceo-pic.png', 'Soumaya Sebai', 'Founder & CEO'],
  ['cto.png', 'Wassel Dridi', 'Technology & Architecture'],
  ['Scto.png', 'Mohamed Amine Rzeigui', 'Product & Engineering'],
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-dot-light relative isolate -mt-[82px] overflow-hidden bg-[#fafafa] px-5 pb-24 pt-36 text-center sm:pb-28 sm:pt-44">
        <div className="pointer-events-none absolute -right-24 top-0 -z-10 size-[32rem] rounded-full bg-[#ff8438]/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 -z-10 size-[28rem] rounded-full bg-[#ff4f76]/15 blur-3xl" />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex rounded-full border border-stone-900/10 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#ff4f76] shadow-sm"
        >
          The Story Behind Styly
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.7 }}
          className="font-display mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] text-[#0d0b0c] sm:text-7xl"
        >
          Getting dressed should feel{' '}
          <span className="text-gradient">like you.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.7 }}
          className="mx-auto mt-7 max-w-2xl text-lg font-medium leading-8 text-stone-600 sm:text-xl"
        >
          Styly brings personal styling, smart algorithms, and a community of
          real people together into one seamless daily ritual.
        </motion.p>
      </section>

      {/* Story & Philosophy Section (NO PHONE CARDS) */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 lg:grid-cols-12 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-stone-900/10 bg-[#0d0b0c] p-8 text-white shadow-2xl sm:p-10">
              <span className="inline-flex rounded-full bg-gradient-to-r from-[#ff4f76] to-[#ff8438] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">
                Our Manifesto
              </span>
              <h3 className="font-display mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Wear what feels authentic.
              </h3>
              <p className="mt-4 text-base font-medium leading-relaxed text-white/70">
                Getting dressed shouldn’t be a source of stress or endless
                consumption. It’s an everyday creative act.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                {[
                  ['Creativity First', 'Discover unexpected outfit combinations'],
                  ['Sustainable Habits', 'Wear 100% of the pieces you already own'],
                  ['Independent Support', 'Elevate local creators & studios'],
                ].map(([label, sub]) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-bold text-[#ff4f76]">
                      ✓
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">{label}</p>
                      <p className="text-xs text-white/50">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:py-4">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff4f76]">
                Why We Started
              </p>
              <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.04em] text-[#0d0b0c] sm:text-5xl">
                Good style isn’t about having more.{' '}
                <span className="text-gradient">It’s about seeing more.</span>
              </h2>
              <div className="mt-6 space-y-5 text-base font-medium leading-8 text-stone-600 sm:text-lg">
                <p>
                  Styly began with a familiar dilemma: a wardrobe packed with
                  clothes, yet feeling like there is nothing exciting to wear.
                  We wanted to make it effortless to discover fresh, personal
                  combinations without buying into endless micro-trends.
                </p>
                <p>
                  By merging color harmony analysis, silhouette pairing, and
                  community discovery, Styly helps you celebrate what you
                  already own while connecting with the best local designers.
                </p>
              </div>

              <Link
                href="/how-it-work"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#0d0b0c] px-8 py-4 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#ff4f76]"
              >
                See how Styly works <span aria-hidden="true">→</span>
              </Link>
            </Reveal>

            <div className="mt-14 space-y-4 border-t border-stone-200 pt-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff4f76]">
                Core Principles
              </p>
              {values.map((val) => (
                <Reveal key={val.num} delay={0.05}>
                  <article className="rounded-[2rem] border border-stone-200 bg-[#fafafa] p-7 transition hover:-translate-y-1 hover:border-[#ff4f76]/40 hover:bg-white hover:shadow-lg sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display text-2xl font-extrabold text-[#ff4f76]">
                        {val.num}
                      </span>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-stone-500 shadow-sm ring-1 ring-stone-200">
                        {val.tag}
                      </span>
                    </div>
                    <h3 className="font-display mt-4 text-xl font-extrabold text-[#0d0b0c] sm:text-2xl">
                      {val.title}
                    </h3>
                    <p className="mt-2 font-medium leading-relaxed text-stone-600">
                      {val.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-dot-dark bg-[#0d0b0c] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8438]">
                The Builders
              </p>
              <h2 className="font-display mt-4 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                Meet the <span className="text-gradient">team.</span>
              </h2>
            </div>
            <p className="max-w-md font-medium text-white/65">
              A dedicated team combining fashion sensibility with cutting-edge
              engineering to make personal style effortless.
            </p>
          </div>

          <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map(([photo, name, role]) => (
              <StaggerItem key={name}>
                <article className="group overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#161214] transition duration-300 hover:-translate-y-1.5 hover:border-[#ff4f76]/40">
                  <div className="overflow-hidden bg-stone-900">
                    <img
                      src={`/assets/workers/${photo}`}
                      alt={name}
                      className="aspect-[4/4.5] w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff8438]">
                      {role}
                    </p>
                    <h3 className="font-display mt-2 text-xl font-extrabold text-white">
                      {name}
                    </h3>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
