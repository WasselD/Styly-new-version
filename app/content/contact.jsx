'use client';

import { motion } from 'framer-motion';
import Reveal from '../components/reveal';
import SocialIcon from '../components/social-icon';

const socials = [
  ['Instagram', 'https://www.instagram.com/styly.tn/'],
  ['TikTok', 'https://www.tiktok.com/@stylyapp'],
  ['LinkedIn', 'https://www.linkedin.com/company/styly'],
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-dot-light relative isolate -mt-[82px] overflow-hidden bg-[#fafafa] px-5 pb-24 pt-36 sm:pb-28 sm:pt-44">
        <div className="pointer-events-none absolute -right-24 top-0 -z-10 size-[30rem] rounded-full bg-[#ff4f76]/15 blur-3xl" />
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex rounded-full border border-stone-900/10 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#ff4f76] shadow-sm"
          >
            We’d love to hear from you
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="font-display mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] text-[#0d0b0c] sm:text-7xl"
          >
            Let’s make <span className="text-gradient">something good.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.7 }}
            className="mx-auto mt-7 max-w-xl text-lg font-medium leading-8 text-stone-600"
          >
            Questions, partnerships, or a little style talk — our team is all
            ears.
          </motion.p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="h-full rounded-[2.25rem] border border-stone-200 bg-[#fafafa] p-7 shadow-sm sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff4f76]">
                  Send us a note
                </p>
                <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#0d0b0c]">
                  What’s on your mind?
                </h2>

                <form
                  className="contact-form mt-8 space-y-5"
                  id="contactForm"
                  autoComplete="off"
                  noValidate
                >
                  <input type="hidden" name="sent_at" id="sentAt" value="" />
                  <input
                    type="hidden"
                    name="form_loaded_at"
                    id="formLoadedAt"
                    value=""
                  />
                  <input
                    type="text"
                    name="_honey"
                    className="hidden"
                    tabIndex="-1"
                    aria-hidden="true"
                    autoComplete="off"
                  />

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cf-name"
                        className="mb-2 block text-xs font-bold uppercase tracking-wider text-stone-700"
                      >
                        First name
                      </label>
                      <input
                        id="cf-name"
                        name="first_name"
                        type="text"
                        autoComplete="off"
                        placeholder="Your first name"
                        maxLength="50"
                        className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3.5 font-medium text-[#0d0b0c] outline-none transition focus:border-[#ff4f76] focus:ring-4 focus:ring-rose-100"
                      />
                      <span
                        className="field-error mt-1.5 block text-xs font-bold text-rose-600"
                        id="err-name"
                        role="alert"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cf-surname"
                        className="mb-2 block text-xs font-bold uppercase tracking-wider text-stone-700"
                      >
                        Last name
                      </label>
                      <input
                        id="cf-surname"
                        name="last_name"
                        type="text"
                        autoComplete="off"
                        placeholder="Your last name"
                        maxLength="50"
                        className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3.5 font-medium text-[#0d0b0c] outline-none transition focus:border-[#ff4f76] focus:ring-4 focus:ring-rose-100"
                      />
                      <span
                        className="field-error mt-1.5 block text-xs font-bold text-rose-600"
                        id="err-surname"
                        role="alert"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cf-email"
                      className="mb-2 block text-xs font-bold uppercase tracking-wider text-stone-700"
                    >
                      Email address
                    </label>
                    <input
                      id="cf-email"
                      name="email"
                      type="email"
                      autoComplete="off"
                      placeholder="you@example.com"
                      maxLength="100"
                      className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3.5 font-medium text-[#0d0b0c] outline-none transition focus:border-[#ff4f76] focus:ring-4 focus:ring-rose-100"
                    />
                    <span
                      className="field-error mt-1.5 block text-xs font-bold text-rose-600"
                      id="err-email"
                      role="alert"
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <label
                        htmlFor="cf-message"
                        className="text-xs font-bold uppercase tracking-wider text-stone-700"
                      >
                        Your message
                      </label>
                      <span className="text-xs font-bold text-stone-400">
                        <span id="charCount">0</span> / 2000
                      </span>
                    </div>
                    <textarea
                      id="cf-message"
                      name="message"
                      rows="5"
                      autoComplete="off"
                      placeholder="Tell us a little about it..."
                      maxLength="2000"
                      className="h-36 w-full resize-none rounded-xl border border-stone-200 bg-white px-4 py-3.5 font-medium text-[#0d0b0c] outline-none transition focus:border-[#ff4f76] focus:ring-4 focus:ring-rose-100"
                    />
                    <span
                      className="field-error mt-1.5 block text-xs font-bold text-rose-600"
                      id="err-message"
                      role="alert"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      id="submitBtn"
                      className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#ff4f76] to-[#ff8438] px-7 py-4 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-lg shadow-[#ff4f76]/25 transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        className="size-4"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
                        />
                      </svg>
                      <span id="submitText">Send message</span>
                    </button>
                    <span className="text-sm font-medium text-stone-500">
                      We’ll reply as soon as we can.
                    </span>
                  </div>
                </form>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <aside className="bg-dot-dark flex h-full flex-col rounded-[2.25rem] border border-white/10 bg-[#0d0b0c] p-8 text-white sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8438]">
                  Find us
                </p>
                <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em]">
                  Good things start with a hello.
                </h2>

                <div className="mt-9 space-y-7">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-white/45">
                      Visit
                    </p>
                    <p className="mt-2 font-medium leading-7 text-white/85">
                      Technopole route campus universitaire Manouba, 2010,
                      Tunisie
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-white/45">
                      Email
                    </p>
                    <a
                      className="mt-2 inline-block font-bold text-white transition hover:text-[#ff4f76]"
                      href="mailto:support@styly.tn"
                    >
                      support@styly.tn
                    </a>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-white/45">
                      Call
                    </p>
                    <a
                      className="mt-2 inline-block font-bold text-white transition hover:text-[#ff4f76]"
                      href="tel:+21657166068"
                    >
                      +216 57 166 068
                    </a>
                  </div>
                </div>

                <div className="mt-auto flex gap-3 pt-10">
                  {socials.map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="grid size-11 place-items-center rounded-xl border border-white/15 bg-white/[0.05] text-xs font-bold tracking-wider transition hover:-translate-y-0.5 hover:border-[#ff4f76] hover:bg-[#ff4f76]/20"
                    >
                      <SocialIcon name={label} />
                    </a>
                  ))}
                </div>
              </aside>
            </Reveal>
          </div>

          <Reveal
            delay={0.14}
            className="mt-10 overflow-hidden rounded-[2.25rem] border border-stone-200 shadow-sm"
          >
            <iframe
              title="Styly location in Manouba, Tunisia"
              src="https://www.openstreetmap.org/export/embed.html?bbox=10.0617%2C36.7964%2C10.0817%2C36.8164&amp;layer=mapnik&amp;marker=36.806389,10.071667"
              width="100%"
              height="380"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
