import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/beautyData';
import SafeImage from '../components/SafeImage';

export default function ServicesSection({ onConnect, compact = false }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="services"
      className={`${
        compact ? 'py-14 sm:py-20 lg:py-24' : 'py-16 sm:py-24 lg:py-32'
      } bg-[#F3EAE2] border-t border-[#302522]/10`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-12"
          data-gsap="reveal"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#B77C80] mb-3">
              Curated Menu · 12 Signature Beauty Services
            </p>
            <h2
              className="font-serif font-medium text-[#302522] leading-[1.06] tracking-tight"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.4rem)',
                textWrap: 'balance',
              }}
            >
              Our Beauty Services
            </h2>
          </div>

          {/* Mobile Swipeable / Tablet+ Wrapped Category Filter Tabs */}
          <div className="w-full lg:w-auto max-w-full overflow-x-auto no-scrollbar">
            <div
              role="tablist"
              aria-label="Filter AVERO beauty services"
              className="inline-flex sm:flex sm:flex-wrap items-center gap-1.5 p-1 bg-[#E8D8C8]/70 border border-[#302522]/10 rounded-sm"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#302522] text-[#F8F3EE]'
                        : 'text-[#302522]/75 hover:text-[#302522]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Responsive 1-col Mobile -> 2-col Tablet -> 3-col Desktop Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              data-gsap="reveal"
              className="group avero-card-3d flex flex-col bg-[#F8F3EE] border border-[#302522]/10 hover:border-[#C5A46D]/70 rounded-sm overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#E8D8C8]">
                <SafeImage
                  src={service.image}
                  alt={`${service.title} at AVERO Ladies Beauty Parlour`}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover object-top avero-img-zoom"
                />
              </div>

              <div className="flex flex-col flex-1 justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#B77C80] mb-2">
                    <span>{service.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#302522]/65 tabular-nums">{service.duration}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#302522] mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#302522]/75 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#302522]/10 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] text-[#302522]/55 block">Starting from</span>
                    <span className="font-sans text-base font-semibold text-[#302522] tabular-nums">
                      {service.price}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onConnect && onConnect()}
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#302522] hover:text-[#F8F3EE] bg-[#E8D8C8]/75 hover:bg-[#302522] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Connect With Us</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
