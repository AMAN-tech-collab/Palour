import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND, INSTAGRAM_POSTS } from '../data/beautyData';
import SafeImage from '../components/SafeImage';

export default function InstagramSection() {
  return (
    <section className="py-16 sm:py-24 lg:py-28 bg-[#F8F3EE] text-[#302522] border-t border-[#302522]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10"
          data-gsap="reveal"
        >
          <div>
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#B77C80] mb-2">
              Instagram Beauty Showcase · {BRAND.instagramHandle}
            </p>
            <h2
              className="font-serif font-medium text-[#302522] leading-[1.06]"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
            >
              Daily Moments From Our Beauty Suites
            </h2>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#302522] hover:text-[#B77C80] transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
            <span>Follow {BRAND.instagramHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              data-gsap="reveal"
              className="group relative aspect-square overflow-hidden rounded-sm border border-[#302522]/10 bg-[#E8D8C8]"
            >
              <SafeImage
                src={post.image}
                alt={`${post.label} — ${BRAND.instagramHandle}`}
                fallbackTitle={post.label}
                className="w-full h-full object-cover object-top avero-img-zoom"
              />
              <div className="absolute inset-0 bg-[#302522]/0 group-hover:bg-[#302522]/65 transition-colors duration-200 flex flex-col items-center justify-center p-3 sm:p-4 text-center opacity-0 group-hover:opacity-100">
                <Instagram className="w-5 h-5 text-[#C5A46D] mb-2" aria-hidden="true" />
                <span className="font-serif text-sm sm:text-base text-[#F8F3EE] leading-snug">
                  {post.label}
                </span>
                <span className="text-[11px] text-[#E8D8C8]/80 mt-1">{post.category}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
