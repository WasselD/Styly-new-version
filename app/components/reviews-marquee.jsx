'use client';

import { motion } from 'framer-motion';

const reviewsRow1 = [
  {
    name: 'Sonia Jlassi',
    handle: '@sonia.style',
    city: 'Tunis',
    avatar: 'SJ',
    rating: 5,
    tag: 'Daily Casual',
    comment: 'Finally, outfit ideas that actually make sense for the clothes already hanging in my closet.',
  },
  {
    name: 'Yassine Ben Amor',
    handle: '@yassine_ba',
    city: 'La Marsa',
    avatar: 'YB',
    rating: 5,
    tag: 'Smart Casual',
    comment: 'Game changer for busy mornings. No more staring blankly at my wardrobe for 20 minutes.',
  },
  {
    name: 'Meriem Ayari',
    handle: '@meriem.looks',
    city: 'Sousse',
    avatar: 'MA',
    rating: 5,
    tag: 'Streetwear',
    comment: 'I spend way less time scrolling fast-fashion and feel 10x more confident in my personal taste.',
  },
  {
    name: 'Kenzo Trabelsi',
    handle: '@kenzootd',
    city: 'Carthage',
    avatar: 'KT',
    rating: 5,
    tag: 'Minimalist',
    comment: 'Styly re-assembled old jackets with shirts I forgot I had. Felt like getting a new wardrobe for free.',
  },
  {
    name: 'Lina Achour',
    handle: '@lina_ach',
    city: 'Gammarth',
    avatar: 'LA',
    rating: 5,
    tag: 'Indie Fashion',
    comment: 'Helped me discover independent Tunisian brands and thrift gems I would never have found.',
  },
];

const reviewsRow2 = [
  {
    name: 'Houssem Ghrabi',
    handle: '@houssem.g',
    city: 'Tunis',
    avatar: 'HG',
    rating: 5,
    tag: 'Workwear',
    comment: 'The outfit pairing engine is genuinely smart. It understands color theory and proportions perfectly.',
  },
  {
    name: 'Amina Mansouri',
    handle: '@amina.m',
    city: 'Monastir',
    avatar: 'AM',
    rating: 5,
    tag: 'Evening Wear',
    comment: 'Used Styly for 3 wedding weekends in a row without buying a single new dress. My friends were shocked!',
  },
  {
    name: 'Fares Khemir',
    handle: '@fareskhemir',
    city: 'Sidi Bou Said',
    avatar: 'FK',
    rating: 5,
    tag: 'Elevated Basic',
    comment: 'Cleanest design and smoothest animations. The app feels premium, responsive, and addictive.',
  },
  {
    name: 'Salma Bouzid',
    handle: '@salmabou',
    city: 'Bizerte',
    avatar: 'SB',
    rating: 5,
    tag: 'Vintage Mix',
    comment: 'Building my digital wardrobe took 10 minutes and now getting dressed feels completely effortless.',
  },
  {
    name: 'Tarek Mezghani',
    handle: '@tarek.m',
    city: 'Sfax',
    avatar: 'TM',
    rating: 5,
    tag: 'Clean Fit',
    comment: 'Every recommendation actually fits my aesthetic. Highly recommended for anyone tired of closet chaos.',
  },
];

const reviewsRow3 = [
  {
    name: 'Ines Chahed',
    handle: '@ines.ch',
    city: 'Ariana',
    avatar: 'IC',
    rating: 5,
    tag: 'Chic Daily',
    comment: 'The community outfit shares inspire me every day. Real outfits on real people without fake filters.',
  },
  {
    name: 'Malek Zouari',
    handle: '@malek_z',
    city: 'Ennasr',
    avatar: 'MZ',
    rating: 5,
    tag: 'Layered Looks',
    comment: 'I wear 90% of what I own now instead of repeating the same two sweaters all winter.',
  },
  {
    name: 'Nour El Houda',
    handle: '@nour.fashion',
    city: 'Hammamet',
    avatar: 'NH',
    rating: 5,
    tag: 'Boho Luxe',
    comment: 'Love the creator features! Connecting with local brands and styling their pieces has been amazing.',
  },
  {
    name: 'Ziad Baccouche',
    handle: '@ziad.bac',
    city: 'Tunis',
    avatar: 'ZB',
    rating: 5,
    tag: 'Tailored',
    comment: 'Hands down the best fashion tech platform in the region. Super modern, fast, and inspiring.',
  },
  {
    name: 'Cyrine Meddeb',
    handle: '@cyrine.m',
    city: 'Nabeul',
    avatar: 'CM',
    rating: 5,
    tag: 'Casual Pop',
    comment: 'Saved me so much money. It shows you five distinct ways to style a single piece.',
  },
];

function ReviewCard({ review }) {
  return (
    <div className="flex w-[340px] shrink-0 flex-col justify-between rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#ff4f76]/40 hover:shadow-lg sm:w-[380px]">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-[#ff4f76] to-[#ff8438] text-xs font-bold text-white shadow-sm">
              {review.avatar}
            </span>
            <div>
              <p className="font-display text-sm font-extrabold text-[#0d0b0c]">
                {review.name}
              </p>
              <p className="text-xs font-medium text-stone-400">
                {review.handle} · {review.city}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-[#ff4f76]">
            {review.tag}
          </span>
        </div>
        <p className="mt-4 text-sm font-medium leading-relaxed text-stone-700">
          “{review.comment}”
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
        <div className="flex gap-0.5 text-xs text-[#ff8438]" aria-label="5 stars">
          ★★★★★
        </div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
          Verified User
        </span>
      </div>
    </div>
  );
}

function MarqueeRow({ items, direction = 'normal', duration = 32 }) {
  const isLeftToRight = direction === 'reverse';
  const initialX = isLeftToRight ? '-50%' : '0%';
  const targetX = isLeftToRight ? '0%' : '-50%';

  const duplicated = [...items, ...items, ...items];

  return (
    <div className="flex w-max select-none">
      <motion.div
        animate={{ x: [initialX, targetX] }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="flex shrink-0 items-center gap-5 pr-5"
      >
        {duplicated.map((item, idx) => (
          <ReviewCard key={`${item.handle}-${idx}`} review={item} />
        ))}
      </motion.div>
    </div>
  );
}

export default function ReviewsMarquee() {
  return (
    <div className="relative overflow-hidden py-6">
      {/* Soft gradient edge masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#fafafa] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#fafafa] to-transparent" />

      <div className="space-y-5">
        {/* Line 1 - Left to right */}
        <MarqueeRow items={reviewsRow1} direction="reverse" duration={38} />

        {/* Line 2 - Left to right (slightly faster pace) */}
        <MarqueeRow items={reviewsRow2} direction="reverse" duration={32} />

        {/* Line 3 - Left to right */}
        <MarqueeRow items={reviewsRow3} direction="reverse" duration={42} />
      </div>
    </div>
  );
}
