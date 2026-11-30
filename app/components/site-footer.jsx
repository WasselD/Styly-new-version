import Link from 'next/link';
import SocialIcon from './social-icon';

const navigation = [
  ['Home', '/'],
  ['Our story', '/about'],
  ['How it works', '/how-it-work'],
  ['For brands', '/service'],
  ['Contact', '/contact'],
];

const socials = [
  ['Instagram', 'https://www.instagram.com/styly.tn/'],
  ['TikTok', 'https://www.tiktok.com/@stylyapp'],
  ['Facebook', 'https://www.facebook.com/profile.php?id=61577133732622'],
];

export default function SiteFooter() {
  return (
    <footer className="bg-dot-dark relative overflow-hidden border-t border-white/10 bg-[#0d0b0c] text-white">
      <div className="pointer-events-none absolute -left-32 top-0 size-96 rounded-full bg-[#ff4f76]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 size-96 rounded-full bg-[#ff8438]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 font-display text-2xl font-extrabold tracking-[-0.04em] text-white"
            >
              <img
                src="/assets/logo.png"
                alt=""
                className="size-10 rounded-full ring-1 ring-white/20"
              />
              <span>
                Styly<span className="text-[#ff4f76]">.</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-base font-medium leading-7 text-white/65">
              A little more inspiration. A lot more you. Find your look with
              Styly.
            </p>

            <div className="mt-7 flex gap-3">
              {socials.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/[0.05] text-xs font-bold tracking-wider text-white/85 transition hover:-translate-y-0.5 hover:border-[#ff4f76] hover:bg-[#ff4f76]/20 hover:text-white"
                >
                  <SocialIcon name={label} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8438]">
                Explore Styly
              </p>
              <ul className="mt-5 space-y-3.5">
                {navigation.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm font-semibold text-white/70 transition hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8438]">
                Say hello
              </p>
              <ul className="mt-5 space-y-3.5 text-sm font-medium leading-6 text-white/70">
                <li>
                  Technopole route campus universitaire Manouba, 2010, Tunisie
                </li>
                <li>
                  <a
                    href="mailto:support@styly.tn"
                    className="transition hover:text-white"
                  >
                    support@styly.tn
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+21657166068"
                    className="transition hover:text-white"
                  >
                    +216 57 166 068
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Credits & Links */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/60">
            <span>© 2026 Styly.</span>
            <span>·</span>
            <span className="text-white/85">
              Redesigned by{' '}
              <strong className="font-bold text-white">Wassel Dridi</strong>
            </span>
            <span className="inline-flex items-center gap-2 pl-1">
              <a
                href="https://www.linkedin.com/in/wasseldridi/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-white transition hover:bg-[#ff4f76]"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/WasselD"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-white transition hover:bg-[#ff4f76]"
              >
                GitHub ↗
              </a>
            </span>
          </div>

          <span className="text-xs uppercase tracking-[0.16em] text-white/50">
            Wear what feels like you.
          </span>
        </div>
      </div>
    </footer>
  );
}
