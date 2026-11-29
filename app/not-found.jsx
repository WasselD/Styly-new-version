import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-6 py-28 text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#ff4f76]">
        404 · Off the runway
      </p>
      <h1 className="font-display text-5xl font-extrabold tracking-[-0.04em] text-[#0d0b0c] sm:text-6xl">
        This page <span className="text-gradient">wandered off.</span>
      </h1>
      <p className="my-6 max-w-md text-base font-medium leading-7 text-stone-600">
        Let’s get you back to discovering your style.
      </p>
      <Link
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff4f76] to-[#ff8438] px-7 py-4 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-lg shadow-[#ff4f76]/25 transition hover:-translate-y-0.5"
        href="/"
      >
        Back to home <span aria-hidden="true">→</span>
      </Link>
    </main>
  );
}
