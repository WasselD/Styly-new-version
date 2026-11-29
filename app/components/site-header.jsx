'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  APP_STORE_URL,
  PLAY_STORE_URL,
  AppleIcon,
  PlayStoreIcon,
} from './app-store-buttons';

const links = [
  ['Home', '/'],
  ['Our story', '/about'],
  ['How it works', '/how-it-work'],
  ['For brands', '/service'],
  ['Contact', '/contact'],
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [downloadOpen, setDownloadOpen] = useState(false);
  const downloadMenuRef = useRef(null);
  const { scrollY, scrollYProgress } = useScroll();

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        downloadMenuRef.current &&
        !downloadMenuRef.current.contains(event.target)
      ) {
        setDownloadOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  const navBg = useTransform(scrollY, [0, 60], [
    'rgba(13, 11, 12, 0.84)',
    'rgba(13, 11, 12, 0.95)',
  ]);
  const navScale = useTransform(scrollY, [0, 80], [1, 0.985]);

  return (
    <>
      <header
        ref={downloadMenuRef}
        className="sticky top-4 z-50 mx-auto max-w-6xl px-4"
      >
        <motion.div
          style={{ background: navBg, scale: navScale }}
          className="relative flex h-[66px] items-center justify-between overflow-hidden rounded-full border border-white/15 px-3.5 text-white shadow-[0_20px_50px_-15px_rgba(13,11,12,0.45)] backdrop-blur-2xl sm:px-5"
        >
          <Link
            href="/"
            aria-label="Styly home"
            className="group flex items-center gap-2.5 pl-1"
          >
            <motion.img
              whileHover={{ rotate: -10, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              src="/assets/logo.png"
              alt=""
              className="size-9 rounded-full ring-1 ring-white/25"
            />
            <span className="font-display text-xl font-extrabold tracking-[-0.04em] text-white">
              Styly<span className="text-[#ff4f76]">.</span>
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {links.map(([label, href]) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                    active ? 'text-[#0d0b0c]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="header-active-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm"
                    />
                  )}
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <button
                type="button"
                aria-expanded={downloadOpen}
                aria-haspopup="menu"
                onClick={() => setDownloadOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff4f76] to-[#ff8438] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-lg shadow-[#ff4f76]/25"
              >
                Download the app
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className={`size-4 transition-transform ${
                    downloadOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </motion.div>
          </div>

          <button
            type="button"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="size-5"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>

          <motion.div
            aria-hidden="true"
            style={{ scaleX: progress }}
            className="absolute inset-x-0 bottom-0 h-[2.5px] origin-left bg-gradient-to-r from-[#ff4f76] via-[#ff6a5b] to-[#ff8438]"
          />
        </motion.div>

        <AnimatePresence>
          {downloadOpen && (
            <motion.div
              role="menu"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-4 top-[76px] z-50 hidden w-64 rounded-3xl border border-white/15 bg-[#0d0b0c]/95 p-2.5 text-white shadow-2xl backdrop-blur-2xl lg:block"
            >
              <a
                role="menuitem"
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setDownloadOpen(false)}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-white/10"
              >
                <AppleIcon className="size-5 shrink-0 text-white" />
                <span className="leading-tight">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60">
                    Download on the
                  </span>
                  <span className="font-display block text-sm font-extrabold">
                    App Store
                  </span>
                </span>
              </a>
              <a
                role="menuitem"
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setDownloadOpen(false)}
                className="mt-1 flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-white/10"
              >
                <PlayStoreIcon className="size-5 shrink-0 text-white" />
                <span className="leading-tight">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60">
                    Get it on
                  </span>
                  <span className="font-display block text-sm font-extrabold">
                    Google Play
                  </span>
                </span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="fixed inset-x-4 top-[90px] z-40 grid gap-1.5 rounded-3xl border border-white/15 bg-[#0d0b0c]/95 p-4 text-white shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            {links.map(([label, href], index) => {
              const active = pathname === href;
              return (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-3 text-sm font-bold uppercase tracking-[0.06em] transition ${
                      active
                        ? 'bg-white text-[#0d0b0c]'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {label}
                  </Link>
                </motion.div>
              );
            })}
            <div className="mt-2 grid gap-2 border-t border-white/10 pt-3">
              <p className="px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">
                Download the app
              </p>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#ff4f76] to-[#ff8438] px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white"
              >
                <AppleIcon className="size-4" />
                App Store
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white"
              >
                <PlayStoreIcon className="size-4" />
                Google Play
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
