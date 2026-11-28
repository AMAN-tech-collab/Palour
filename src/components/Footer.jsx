import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, DEVELOPER, NAV_PAGES, SERVICES } from '../data/beautyData';

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();
  const featuredServices = SERVICES.slice(0, 6);

  return (
    <footer className="bg-[#302522] text-[#F8F3EE]">
      {/* Main Salon Footer */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10 pt-14 sm:pt-16 lg:pt-20 pb-12 sm:pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 sm:pb-14 border-b border-[#E8D8C8]/15">
          {/* Brand Introduction */}
          <div className="sm:col-span-2 lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-serif text-3xl font-semibold tracking-[0.22em] text-[#F8F3EE] hover:text-[#C5A46D] transition-colors cursor-pointer"
            >
              {BRAND.name}
            </button>
            <p className="text-xs tracking-[0.18em] text-[#C5A46D] mt-2 mb-4">
              {BRAND.tagline}
            </p>
            <p className="text-sm text-[#E8D8C8]/80 leading-relaxed max-w-sm mb-6">
              {BRAND.description}
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow AVERO on Instagram"
                className="inline-flex items-center gap-2 py-2 text-xs text-[#E8D8C8] hover:text-[#C5A46D] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Services List */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-xl font-medium text-[#F8F3EE] mb-4">Our Services</h3>
            <ul className="space-y-1.5 text-sm text-[#E8D8C8]/80">
              {featuredServices.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="py-1.5 hover:text-[#C5A46D] transition-colors text-left cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-xl font-medium text-[#F8F3EE] mb-4">Quick Links</h3>
            <ul className="space-y-1.5 text-sm text-[#E8D8C8]/80">
              {NAV_PAGES.map((page) => (
                <li key={page.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(page.id)}
                    className="py-1.5 hover:text-[#C5A46D] transition-colors cursor-pointer"
                  >
                    {page.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="font-serif text-xl font-medium text-[#F8F3EE] mb-4">Visit AVERO</h3>
            <div className="space-y-3.5 text-sm text-[#E8D8C8]/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  {BRAND.address}
                  <br />
                  {BRAND.city}
                </span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#C5A46D] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${BRAND.phoneDisplay}`}
                  className="py-1 hover:text-[#C5A46D] transition-colors"
                >
                  {BRAND.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A46D] shrink-0" aria-hidden="true" />
                <a
                  href={DEVELOPER.mailtoHref}
                  className="py-1 hover:text-[#C5A46D] transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </p>
              <p className="text-xs text-[#E8D8C8]/65 pt-1 leading-relaxed">
                {BRAND.hours}
                <br />
                {BRAND.hoursMonday}
              </p>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-[#E8D8C8]/70">
          <p>© {currentYear} AVERO — Premium Ladies Beauty Parlour. All rights reserved.</p>
          <p>Beauty Beyond Ordinary · Crafted for Timeless Feminine Luxury</p>
        </div>
      </div>

      {/* Dedicated Developer Contact Band */}
      <div className="bg-[#251C19] border-t border-[#C5A46D]/25">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10 pt-10 pb-20 sm:py-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-8">
            <div className="space-y-1.5">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C5A46D] font-medium">
                {DEVELOPER.creditLine}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F8F3EE] leading-snug">
                {DEVELOPER.question}
              </h3>
              <p className="text-sm text-[#E8D8C8]/80">{DEVELOPER.closing}</p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 shrink-0">
              <a
                href={DEVELOPER.mailtoHref}
                className="inline-flex items-center gap-2 py-2 text-sm text-[#E8D8C8] hover:text-[#C5A46D] underline underline-offset-4 transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#C5A46D] shrink-0" aria-hidden="true" />
                <span>{DEVELOPER.email}</span>
              </a>

              <a
                href={DEVELOPER.mailtoHref}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase bg-[#C5A46D] hover:bg-[#d3b37d] text-[#302522] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Contact Developer</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
