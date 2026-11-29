'use client';

import { motion } from 'framer-motion';

export const APP_STORE_URL =
  'https://apps.apple.com/us/app/styly-app/id6760997988';
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.stylistanetwork.styly&pli=1';

export function AppleIcon({ className = 'size-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.12.64-2.81 1.45-.61.71-1.15 1.86-1 2.97 1.07.08 2.15-.54 2.81-1.35" />
    </svg>
  );
}

export function PlayStoreIcon({ className = 'size-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <mask id="playStoreCutMask">
          <rect width="24" height="24" fill="white" />
          <line
            x1="3.4"
            y1="2"
            x2="17.5"
            y2="16.1"
            stroke="black"
            strokeWidth="1.25"
          />
          <line
            x1="3.4"
            y1="22"
            x2="17.5"
            y2="7.9"
            stroke="black"
            strokeWidth="1.25"
          />
        </mask>
      </defs>
      <path
        mask="url(#playStoreCutMask)"
        d="M4.1 2.25C3.65 2.5 3.4 2.98 3.4 3.55v16.9c0 .57.25 1.05.7 1.3.42.24.95.24 1.44-.04l14.75-8.45c.5-.28.76-.75.76-1.26s-.26-.98-.76-1.26L5.54 2.29c-.49-.28-1.02-.28-1.44-.04z"
      />
    </svg>
  );
}

export default function AppStoreButtons({
  className = '',
  variant = 'dark',
}) {
  const baseClass =
    variant === 'light'
      ? 'bg-white text-[#0d0b0c] hover:bg-stone-100 border border-stone-200 shadow-lg'
      : 'bg-[#0d0b0c] text-white hover:bg-black border border-white/15 shadow-2xl';

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-3.5 ${className}`}
    >
      <motion.a
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-3 rounded-full px-6 py-3.5 transition ${baseClass}`}
      >
        <AppleIcon className="size-5 shrink-0" />
        <span className="text-left leading-tight">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] opacity-70">
            Download on the
          </span>
          <span className="font-display block text-sm font-extrabold tracking-tight">
            App Store
          </span>
        </span>
      </motion.a>

      <motion.a
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-3 rounded-full px-6 py-3.5 transition ${baseClass}`}
      >
        <PlayStoreIcon className="size-5 shrink-0" />
        <span className="text-left leading-tight">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] opacity-70">
            Get it on
          </span>
          <span className="font-display block text-sm font-extrabold tracking-tight">
            Google Play
          </span>
        </span>
      </motion.a>
    </div>
  );
}
