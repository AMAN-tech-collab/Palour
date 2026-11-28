import { useRef } from 'react';
import {
  ArrowRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BEAUTY_MEDIA, BRAND, DEVELOPER } from '../data/beautyData';
import { useGsapReveal } from '../hooks/useGsapReveal';
import PageHeader from '../components/PageHeader';
import SafeImage from '../components/SafeImage';

const SALON_AMENITIES = [
  {
    index: '01.',
    title: 'Private Ladies-Only Suites',
    detail: 'Dedicated sunlit bridal rooms and tranquil skincare suites designed for total privacy.',
  },
  {
    index: '02.',
    title: 'Complimentary Concierge Lounge',
    detail: 'Organic rose-chamomile tea, valet arrival assistance, and unhurried styling guidance.',
  },
  {
    index: '03.',
    title: 'Direct Artist Guidance',
    detail: 'Speak directly with our salon desk via phone, WhatsApp, or email for service inquiries.',
  },
];

export default function ContactPage({ onNavigate }) {
  const pageRef = useRef(null);
  useGsapReveal(pageRef, []);

  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    'Hello AVERO Beauty Parlour, I would like to connect with your salon team.'
  )}`;

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="Contact AVERO · Visit Our Bandra West Flagship"
        title="Connect With Our Salon Concierge."
        subtitle="Visit our sunlit ladies-only sanctuary, call our reception desk directly, or reach out via WhatsApp and email for service inquiries and bridal studio consultations."
      />

      <section className="py-16 sm:py-20 lg:py-28 bg-[#F8F3EE] text-[#302522]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            {/* Left Salon Contact Details & Direct Channels */}
            <div className="lg:col-span-6 flex flex-col justify-between" data-gsap="reveal">
              <div>
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#B77C80] mb-3">
                  Flagship Ladies Sanctuary
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522] leading-tight mb-5">
                  Direct Salon Information &amp; Hospitality Desk.
                </h2>
                <p className="text-sm sm:text-base text-[#302522]/75 leading-relaxed mb-8">
                  Our reception concierge is happy to answer questions about our twelve beauty
                  disciplines, Indian bridal collections, skincare rituals, and curated INR
                  packages.
                </p>

                <div className="divide-y divide-[#302522]/12 border-t border-b border-[#302522]/12 mb-8">
                  <div className="py-5 flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#302522] mb-1">Salon Address</h3>
                      <p className="text-sm text-[#302522]/75">
                        {BRAND.address}
                        <br />
                        {BRAND.city}
                      </p>
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-4">
                    <Clock className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#302522] mb-1">Opening Hours</h3>
                      <p className="text-sm text-[#302522]/75 leading-relaxed">
                        {BRAND.hours}
                        <br />
                        {BRAND.hoursMonday}
                      </p>
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#302522] mb-1">
                        Direct Phone &amp; Email
                      </h3>
                      <p className="text-sm text-[#302522]/80 tabular-nums">
                        <a
                          href={`tel:${BRAND.phoneDisplay}`}
                          className="py-1 inline-block hover:text-[#B77C80] transition-colors"
                        >
                          {BRAND.phoneDisplay}
                        </a>
                      </p>
                      <a
                        href={DEVELOPER.mailtoHref}
                        className="inline-flex items-center gap-1.5 py-1 text-sm text-[#B77C80] hover:text-[#302522] transition-colors break-all"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{BRAND.email}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#302522] hover:bg-[#463632] text-[#F8F3EE] rounded-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>Connect on WhatsApp</span>
                </a>

                <a
                  href={`tel:${BRAND.phoneDisplay}`}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase border border-[#302522]/25 hover:border-[#302522] text-[#302522] rounded-sm transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>Call Reception</span>
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase border border-[#302522]/20 hover:border-[#C5A46D] text-[#302522] rounded-sm transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-4 h-4 text-[#B77C80]" aria-hidden="true" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </div>
            </div>

            {/* Right Editorial Salon Experience Panel */}
            <div
              data-gsap="reveal"
              className="lg:col-span-6 flex flex-col justify-between bg-[#F3EAE2] border border-[#302522]/12 rounded-sm overflow-hidden"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8D8C8]">
                <SafeImage
                  src={BEAUTY_MEDIA.salonHero}
                  alt="AVERO Ladies Beauty Parlour sunlit interior in Bandra West"
                  fallbackTitle="AVERO Flagship Sanctuary"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                <div className="divide-y divide-[#302522]/10">
                  {SALON_AMENITIES.map((item) => (
                    <div key={item.index} className="py-4 first:pt-0">
                      <div className="flex items-baseline gap-2.5 mb-1">
                        <span className="text-xs font-semibold text-[#C5A46D] tabular-nums">
                          {item.index}
                        </span>
                        <h3 className="font-serif text-xl font-semibold text-[#302522]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[#302522]/75 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>

                {onNavigate && (
                  <div className="pt-6 mt-4 border-t border-[#302522]/10 flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="w-full sm:w-auto flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase bg-[#302522] hover:bg-[#463632] text-[#F8F3EE] rounded-sm transition-colors cursor-pointer"
                    >
                      <span>Explore Services</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('gallery')}
                      className="w-full sm:w-auto flex-1 min-h-[46px] inline-flex items-center justify-center px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase border border-[#302522]/25 hover:border-[#302522] text-[#302522] rounded-sm transition-colors cursor-pointer"
                    >
                      View Gallery
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
