import { WHY_CHOOSE_ITEMS } from '../data/beautyData';

export default function WhyChooseSection() {
  return (
    <section className="py-16 sm:py-24 lg:py-28 bg-[#302522] text-[#F8F3EE]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10 sm:mb-14" data-gsap="reveal">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A46D] mb-3">
            The AVERO Distinction
          </p>
          <h2
            className="font-serif font-medium text-[#F8F3EE] leading-[1.06] tracking-tight"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.4rem)',
              textWrap: 'balance',
            }}
          >
            Why Choose AVERO?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 sm:gap-y-10">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.index}
              data-gsap="reveal"
              className="pt-5 sm:pt-6 border-t border-[#E8D8C8]/20"
            >
              <span className="text-xs font-semibold tracking-[0.16em] text-[#C5A46D] tabular-nums block mb-2.5 sm:mb-3">
                {item.index}
              </span>
              <h3 className="font-serif text-2xl font-medium text-[#F8F3EE] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#E8D8C8]/80 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
