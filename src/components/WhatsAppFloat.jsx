import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/beautyData';

export default function WhatsAppFloat() {
  const message = encodeURIComponent(
    'Hello AVERO Beauty Studio, I would like to connect with your salon team.'
  );
  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Connect with AVERO Beauty Studio on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-2.5 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 bg-[#302522] hover:bg-[#463632] text-[#F8F3EE] border border-[#C5A46D]/55 rounded-full shadow-lg transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
    >
      <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 text-[#C5A46D] shrink-0" aria-hidden="true" />
      <span className="text-xs font-medium tracking-wide hidden sm:inline">Connect With Us</span>
    </a>
  );
}
